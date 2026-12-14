# How to check site permissions and stored data in Chrome

[All guides](README.md) · [Site settings timeline](../screenshots/pages/settings-content.md) · [All sites timeline](../screenshots/pages/settings-content-all.md)

Open `chrome://settings/content` to review controls for categories such as camera, microphone, and notifications. Use `chrome://settings/content/all` to find an individual site and inspect the permissions or stored data Chrome associates with it.

![Site settings from a fresh Chrome 159 profile.](../screenshots/views/page-settings-content.webp)

*Chrome 159. Site settings shows the default permissions for Location, Camera, Microphone, and Notifications in a fresh profile.* · [Original capture](../screenshots/images/32/3222b5b780c751627c5bee85de0da2b87047e1230dde9f0a65ec1c3c0d5ed065.webp)

- For a sign-in or embedded widget problem in Incognito, check the [third-party cookie explanation in Chrome 159](../screenshots/visual-changes.md#cookie-settings-explain-incognito-blocking). A site can behave differently in a regular window.
- For a permission prompt, check the site-specific setting and the default for the category. Both can affect whether the browser prompts.
- For an unexpected camera or microphone result, also check the OS-level permission and selected device.
- For a managed browser, inspect `chrome://policy` for relevant policies before attributing the behavior to a user preference.

`chrome://content-settings` is the internal rules diagnostic in builds that provide it. Its screenshot timeline shows that diagnostic alongside the consumer-facing settings pages. [Content Settings rules timeline](../screenshots/pages/content-settings.md) · [Google Chrome site permissions help](https://support.google.com/chrome/answer/114662)
