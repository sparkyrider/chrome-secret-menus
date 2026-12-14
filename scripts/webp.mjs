import assert from 'node:assert/strict';

// Both the originals and the reviewed crops are lossless WebP (VP8L).
export function dimensions(file, asset) {
  assert(file.length >= 350 && file.toString('ascii', 0, 4) === 'RIFF' &&
    file.toString('ascii', 8, 16) === 'WEBPVP8L' && file[20] === 0x2f,
  `Expected lossless WebP for ${asset}`);
  const packed = file.readUInt32LE(21);
  return [(packed & 0x3fff) + 1, ((packed >>> 14) & 0x3fff) + 1];
}
