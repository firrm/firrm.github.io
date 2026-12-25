const form = document.querySelector('form');
const input = document.querySelector('#password');
const submit = form.querySelector('button');
const message = document.querySelector('#status');
const intro = document.querySelector('#intro');
const frame = document.querySelector('iframe');
const lock = document.querySelector('#lock');

async function unlock(password) {
  const response = await fetch('galerie.bin', { cache: 'no-store' });
  if (!response.ok) throw Error('Download failed');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const material = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']
  );
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: bytes.slice(0, 16) },
    material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
  );
  const html = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: bytes.slice(16, 28) }, key, bytes.subarray(28)
  );
  return new TextDecoder().decode(html);
}

function resetGallery() {
  frame.removeAttribute('srcdoc');
  frame.hidden = lock.hidden = true;
  intro.hidden = false;
  input.value = '';
  message.textContent = '';
}

lock.addEventListener('click', () => {
  resetGallery();
  input.focus();
});
window.addEventListener('pagehide', resetGallery);
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  submit.textContent = 'Öffne Vorschau …';
  message.textContent = '';
  try {
    frame.srcdoc = await unlock(input.value);
    intro.hidden = true;
    frame.hidden = lock.hidden = false;
    lock.focus();
  } catch (error) {
    message.textContent = error.name === 'OperationError'
      ? 'Bitte prüfe dein Passwort.'
      : 'Laden fehlgeschlagen. Bitte versuche es erneut.';
    input.focus();
  } finally {
    input.value = '';
    submit.textContent = 'Vorschau öffnen';
    submit.disabled = false;
  }
});

if (window.crypto?.subtle) submit.disabled = false;
else message.textContent = 'Bitte öffne die Vorschau über HTTPS.';
