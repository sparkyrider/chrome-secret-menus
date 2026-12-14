import {spawn} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {platform, tmpdir} from 'node:os';
import {join} from 'node:path';

export async function withChrome(executable, capture, {extraLaunchArguments = [], readVersionPage = true} = {}) {
  const profile = await mkdtemp(join(tmpdir(), 'chrome-menu-capture-'));
  const launchArguments = [
    '--user-data-dir=<temporary-profile>',
    '--remote-debugging-pipe',
    '--no-first-run',
    '--no-default-browser-check',
    ...(platform() === 'darwin' ? ['--use-mock-keychain'] : []),
    '--disable-background-networking',
    '--proxy-server=127.0.0.1:9',
    '--proxy-bypass-list=<-loopback>',
    '--host-resolver-rules=MAP * ~NOTFOUND',
    '--lang=en-US',
    ...extraLaunchArguments,
    'about:blank',
  ];
  const chrome = spawn(executable, launchArguments.map(argument =>
    argument.replace('<temporary-profile>', profile)), {
    env: {...process.env, LANG: 'en_US.UTF-8'},
    stdio: ['ignore', 'ignore', 'inherit', 'pipe', 'pipe'],
  });
  const pending = new Map();
  let id = 0;
  let failure;

  function failPending(error) {
    for (const request of pending.values()) request.reject(error);
    pending.clear();
  }

  function endConnection(error) {
    failure ??= error;
    failPending(failure);
  }

  const exited = new Promise(resolve => {
    chrome.once('error', error => {
      endConnection(error);
      resolve();
    });
    chrome.once('exit', (code, signal) => {
      endConnection(new Error(`Chrome exited (${signal ?? code})`));
      resolve();
    });
  });
  chrome.stdio[3].on('error', endConnection);
  chrome.stdio[4].on('error', endConnection);
  chrome.stdio[4].setEncoding('utf8');
  let buffer = '';
  chrome.stdio[4].on('data', chunk => {
    buffer += chunk;
    let delimiter;
    while ((delimiter = buffer.indexOf('\0')) !== -1) {
      const message = JSON.parse(buffer.slice(0, delimiter));
      buffer = buffer.slice(delimiter + 1);
      const request = pending.get(message.id);
      if (!request) continue;
      pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    }
  });

  function send(method, params = {}, sessionId) {
    if (failure) return Promise.reject(failure);
    const requestId = ++id;
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        pending.delete(requestId);
        reject(new Error(`Timed out waiting for ${method}`));
      }, 12_000);
      pending.set(requestId, {
        resolve: result => {
          clearTimeout(timeout);
          resolve(result);
        },
        reject: error => {
          clearTimeout(timeout);
          reject(error);
        },
      });
      chrome.stdio[3].write(JSON.stringify({id: requestId, method, params, sessionId}) + '\0');
    });
  }

  async function readPage(sessionId, url, reader) {
    const navigation = await send('Page.navigate', {url}, sessionId);
    if (navigation.errorText) throw new Error(`${url} returned ${navigation.errorText}`);
    for (let attempt = 0; attempt < 60; attempt++) {
      const result = await send('Runtime.evaluate', {
        expression: `location.href.startsWith(${JSON.stringify(url)}) && (${reader})()`,
        returnByValue: true,
      }, sessionId);
      if (result.exceptionDetails) {
        const description = result.exceptionDetails.exception?.description;
        throw new Error(`${url} could not be read: ${description ?? result.exceptionDetails.text}`);
      }
      if (result.result.value) return result.result.value;
      await new Promise(resolve => setTimeout(resolve, 125));
    }
    throw new Error(`Timed out reading ${url}`);
  }

  const readVersion = () => {
    const version = document.querySelector('#version')?.textContent.trim() ??
      document.querySelector('#version-number')?.textContent.trim();
    return version?.match(/\d+\.\d+\.\d+\.\d+/) ? version : null;
  };

  try {
    const browser = await send('Browser.getVersion');
    const revision = browser.revision?.match(/[a-f0-9]{40}/)?.[0];
    const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
    const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
    const identity = readVersionPage
      ? await readPage(sessionId, 'chrome://version/', readVersion)
      : browser.product;
    const version = identity.match(/\d+\.\d+\.\d+\.\d+/)?.[0];

    return await capture({
      identity, version, revision, launchArguments,
      running: () => !failure && chrome.exitCode === null && chrome.signalCode === null,
      send: (method, params) => send(method, params, sessionId),
      readPage: (url, reader) => readPage(sessionId, url, reader),
    });
  } finally {
    // Close the local debugging pipe and give Chrome time to reap its helpers.
    if (chrome.exitCode === null && chrome.signalCode === null) {
      try {
        await send('Browser.close');
      } catch {
        // The browser can close the pipe before acknowledging this command.
      }
    }
    chrome.stdio[3].end();
    const killTimer = setTimeout(() => chrome.kill('SIGKILL'), 3_000);
    await exited;
    clearTimeout(killTimer);
    await rm(profile, {recursive: true, force: true, maxRetries: 3});
  }
}
