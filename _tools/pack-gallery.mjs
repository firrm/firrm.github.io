import { createHash, randomBytes, subtle } from 'node:crypto';
import { readFile, realpath, writeFile } from 'node:fs/promises';
import { dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const [gallery, passwordFile] = process.argv.slice(2);
if (!gallery || !passwordFile) {
  throw Error('Usage: node _tools/pack-gallery.mjs gallery.html new-password-file');
}
const root = fileURLToPath(new URL('../', import.meta.url));
for (const path of [gallery, dirname(passwordFile)]) {
  if (((await realpath(path)) + sep).startsWith(root)) {
    throw Error('Keep both files outside this checkout.');
  }
}
const html = await readFile(gallery);
const script = html.toString().split('<script>')[1]?.split('</script>')[0];
if (!script) throw Error('Missing gallery script.');
const hash = createHash('sha256').update(script).digest('base64');
const page = await readFile(new URL('../selffin-design/index.html', import.meta.url), 'utf8');
if (!page.includes('sha256-' + hash)) {
  throw Error('Review gallery script before updating CSP.');
}
const password = randomBytes(18).toString('base64url');
const salt = randomBytes(16);
const iv = randomBytes(12);
const material = await subtle.importKey('raw', Buffer.from(password), 'PBKDF2', false, ['deriveKey']);
const key = await subtle.deriveKey(
  { name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt },
  material, { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
);
const ciphertext = await subtle.encrypt({ name: 'AES-GCM', iv }, key, html);
await writeFile(passwordFile, password + '\n', { flag: 'wx', mode: 0o600 });
await writeFile(new URL('../selffin-design/galerie.bin', import.meta.url),
  Buffer.concat([salt, iv, Buffer.from(ciphertext)]));
