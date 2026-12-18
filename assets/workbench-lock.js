// The workbench is stored encrypted (assets/workbench.bin). The password turns into a key here, in the visitor's browser; nothing is sent anywhere.
// File layout: 4 bytes "SFC1", 16 bytes salt, 12 bytes nonce, then AES-GCM data holding the gzipped page.
(() => {
  const $ = i => document.getElementById(i), KEY = 'sfc-workbench-key', ITER = 600000;
  const say = (t, ok) => { $('msg').textContent = t; $('msg').className = ok ? 'ok' : ''; };
  const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
  const unhex = s => Uint8Array.from(s.match(/../g) || [], x => parseInt(x, 16));
  const saved = { get() { try { return localStorage.getItem(KEY) } catch { return null } }, set(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY) } catch {} } };
  let file = null;
  const get = () => file ??= fetch('assets/workbench.bin', { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error('load'); return r.arrayBuffer() }).catch(e => { file = null; throw Error('load') });
  async function open(bits) {
    const b = await get(), key = await crypto.subtle.importKey('raw', bits, 'AES-GCM', false, ['decrypt']);
    const gz = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(20, 32) }, key, b.slice(32));
    const html = await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    // The page borrows this page's own header and footer, so the menu always matches the rest of the site
    const part = s => document.querySelector(s).outerHTML, head = part('.site-head'), foot = part('.site-foot');
    const page = html.replace('<!--SITEHEAD-->', () => head).replace('<!--SITEFOOT-->', () => foot);
    document.open(); document.write(page); document.close();
  }
  async function unlock(pw) {
    const b = await get(), base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.trim().toLowerCase().replace(/[\s-]+/g, '-')), 'PBKDF2', false, ['deriveBits']);
    return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b.slice(4, 20), iterations: ITER }, base, 256);
  }
  if (!window.crypto?.subtle || !window.DecompressionStream) { say('This browser is too old to unlock the page. Please use a current version of Firefox, Chrome or Edge.'); $('go').disabled = true; return; }
  $('show').onchange = e => { $('pw').type = e.target.checked ? 'text' : 'password' };
  $('f').onsubmit = async e => {
    e.preventDefault(); $('go').disabled = true; say('Unlocking…', 1);
    try { const bits = await unlock($('pw').value); if ($('keep').checked) saved.set(hex(bits)); else saved.set(null); try { await open(bits) } catch (x) { saved.set(null); throw x } }
    catch (x) { say(x.message === 'load' ? 'The page could not be downloaded. Check your connection and try again.' : 'That password didn’t work. Check it and try again.'); $('go').disabled = false; $('pw').select() }
  };
  const k = saved.get();
  if (k) { say('Unlocking…', 1); $('go').disabled = true; open(unhex(k)).catch(x => { $('go').disabled = false; if (x.message === 'load') say('The page could not be downloaded. Check your connection and reload.'); else { saved.set(null); say('The password has changed. Ask Brian for the new one.') } }); }
})();
