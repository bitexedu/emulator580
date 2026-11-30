'use strict';

// Physical keys, transcribed independently from the blue ES03 cells in the
// supplied CASIO keymap. Do not substitute the 880/CW01 codes or ES04 cells.
const KEYLOG_WORD_CODES_580 = Object.freeze({
  shift:'q', alpha:'Q', 'cursor-up':'E', 'cursor-left':'!', 'cursor-right':'$',
  'cursor-down':'R', on:'W', calc:'r', integral:'y', 'input-x':'[',
  fraction:'a', sqrt:'s', square:'d', power:'^', logn:'i', ln:'h',
  negative:'z', dms:'x', reciprocal:'u', sin:'j', cos:'k', tan:'l', eng:'b',
  'open-paren':'(', 'close-paren':')', 'toggle-exact':'n', 'memory-add':'m',
  '7':'7', '8':'8', '9':'9', delete:'o', clear:'C',
  '4':'4', '5':'5', '6':'6', multiply:'O', divide:'P',
  '1':'1', '2':'2', '3':'3', add:'+', subtract:'p',
  '0':'0', dot:'.', times10:'K', ans:'M', equals:'='
});
// The supplied ES03 font predates these 580 keys. MODE/RCL are not MENU/STO.
const KEYLOG_UNMAPPED_580 = Object.freeze({menu:'MENU', optn:'OPTN', sto:'STO'});
const KEYLOG_NATIVE_GLYPHS_580 = typeof KEYLOG_GLYPHS_580 === 'object' ? KEYLOG_GLYPHS_580 :
  typeof module === 'object' && module.exports ? require('./assets/keylog-glyphs-580.js') : {};

function keylogGlyph580(key) {
  return Object.hasOwn(KEYLOG_WORD_CODES_580, key) ?
    KEYLOG_NATIVE_GLYPHS_580[KEYLOG_WORD_CODES_580[key]] : undefined;
}

function keylogMissing580(keys) {
  return keys.flatMap((entry, index) => !Object.hasOwn(KEYLOG_WORD_CODES_580, entry.key) ?
    [{key:entry.key, label:entry.label || entry.key, step:entry.step ?? index + 1}] : []);
}

function keylogWordText580(keys) {
  const missing = keylogMissing580(keys);
  if (missing.length) {
    const error = new RangeError('Chưa có mã ES03: ' + missing.map(k => `${k.label} (bước ${k.step})`).join(', '));
    error.missing = missing;
    throw error;
  }
  // No spaces, brackets, newlines or expansion of SHIFT/ALPHA into functions.
  return keys.map(({key}) => KEYLOG_WORD_CODES_580[key]).join('');
}

function paintKeylog580(canvas, report, PathConstructor = typeof Path2D === 'function' ? Path2D : null) {
  const keys = report.keys, columns = 12, padding = 16, cellWidth = 64, cellHeight = 38, top = 76;
  const missing = keylogMissing580(keys);
  const width = Math.max(340, Math.min(columns, keys.length) * cellWidth + padding * 2);
  const gridBottom = top + Math.ceil(keys.length / columns) * cellHeight;
  const height = gridBottom + padding + (missing.length ? 40 : 0);
  canvas.width = width * 2; canvas.height = height * 2;
  const c = canvas.getContext('2d');
  if (!c || !PathConstructor && keys.some(({key}) => keylogGlyph580(key))) return false;
  c.scale(2, 2); c.fillStyle = '#e6eee4'; c.fillRect(0, 0, width, height);
  c.fillStyle = '#142820'; c.font = '700 20px system-ui, sans-serif';
  c.fillText('Nhật ký phím · fx-580VN X', padding, 32);
  c.font = '14px system-ui, sans-serif';
  const range = report.omitted ? ` · Bước ${keys[0].step}–${keys.at(-1).step}` : '';
  c.fillText(`${keys.length} phím${range}`, padding, 56);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  keys.forEach(({key, label}, index) => {
    const x = padding + index % columns * cellWidth, y = top + Math.floor(index / columns) * cellHeight;
    const cx = x + (cellWidth - 6) / 2, cy = y + (cellHeight - 6) / 2;
    const glyph = keylogGlyph580(key);
    if (glyph) {
      const [xmin, ymin, xmax, ymax] = glyph.bounds;
      const scale = Math.min((cellWidth - 8) / (xmax - xmin), (cellHeight - 10) / (ymax - ymin));
      c.save(); c.translate(cx - (xmin + xmax) * scale / 2, cy + (ymin + ymax) * scale / 2);
      c.scale(scale, -scale); c.fill(new PathConstructor(glyph.path)); c.restore();
    } else {
      c.strokeStyle = '#976324'; c.strokeRect(x, y, cellWidth - 6, cellHeight - 6);
      c.font = '650 12px system-ui, sans-serif'; c.fillText(label + ' ?', cx, cy, cellWidth - 10);
    }
  });
  if (missing.length) {
    c.textAlign = 'left'; c.font = '12px system-ui, sans-serif';
    c.fillText('? Chưa có hình/mã ES03:', padding, gridBottom + 12);
    c.fillText([...new Set(missing.map(k => k.label))].join(', '), padding, gridBottom + 29, width - padding * 2);
  }
  return true;
}

function initializeKeylog580({getMode, getModifier}) {
  const get = id => document.getElementById(id);
  const panel = get('keylog-panel'), preview = get('keylog-preview'), list = get('keylog-keys');
  const status = get('keylog-status'), count = get('keylog-count'), empty = get('keylog-empty');
  const button = get('keylog-button'), copy = get('keylog-copy'), word = get('keylog-copy-word');
  const image = get('keylog-image'), download = get('keylog-download'), clear = get('keylog-clear');
  const history = [], limit = 500;
  let total = 0;
  const atLatest = () => preview.scrollHeight - preview.clientHeight - preview.scrollTop < 8;
  const report = () => ({schema:1, calculator:'fx-580VN X', version:get('release-version')?.textContent,
    exportedAt:new Date().toISOString(), omitted:total - history.length, keys:history.map(k => ({...k}))});
  const focus = () => document.querySelector('#device-stage .calculator').focus({preventScroll:true});
  function controls() {
    list.hidden = !history.length; empty.hidden = !!history.length;
    copy.disabled = word.disabled = image.disabled = download.disabled = clear.disabled = !history.length;
    count.textContent = `${history.length} phím` + (total > history.length ? ' gần nhất' : '');
  }
  function showStatus(message) {
    const follow = atLatest(); status.textContent = message;
    if (follow) preview.scrollTop = preview.scrollHeight;
  }
  function item(entry) {
    const li = document.createElement('li'), glyph = keylogGlyph580(entry.key);
    li.title = `Bước ${entry.step}: ${entry.label}`;
    li.setAttribute('aria-label', li.title);
    if (glyph) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
      const [xmin, ymin, xmax, ymax] = glyph.bounds;
      li.setAttribute('class', 'keylog-native-key');
      svg.setAttribute('viewBox', [xmin, -ymax, xmax - xmin, ymax - ymin].join(' '));
      svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
      path.setAttribute('d', glyph.path); path.setAttribute('transform', 'scale(1,-1)');
      svg.append(path); li.append(svg);
    } else {
      li.setAttribute('class', 'keylog-unmapped-key'); li.textContent = entry.label + ' ?';
      li.title += ' — Chưa có hình/mã trong ES03'; li.setAttribute('aria-label', li.title);
    }
    return li;
  }
  function toggle() {
    document.dispatchEvent(new Event('calculator-interaction-reset'));
    panel.hidden = !panel.hidden; button.setAttribute('aria-expanded', String(!panel.hidden));
    if (panel.hidden) return;
    status.textContent = ''; list.replaceChildren(...history.map(item)); controls();
    preview.scrollTop = preview.scrollHeight;
  }
  button?.addEventListener('click', () => { toggle(); get('utility-dialog').close('keylog'); });
  get('keylog-close')?.addEventListener('click', () => { toggle(); focus(); });
  clear?.addEventListener('click', () => {
    history.length = 0; total = 0; list.replaceChildren(); controls();
    showStatus('Đã xóa nhật ký phím.'); focus();
  });
  word?.addEventListener('click', async () => {
    if (!history.length) return;
    let sequence;
    try { sequence = keylogWordText580(report().keys); }
    catch (error) {
      showStatus(error.message + '. Chưa sao chép; hãy dùng Sao chép ký hiệu hoặc PNG.'); return;
    }
    try {
      await navigator.clipboard.writeText(sequence);
      showStatus('Đã sao chép mã Word. Dán vào Word, bôi đen và chọn font ES03.');
    } catch (_) { showStatus('Trình duyệt không cho sao chép. Bạn có thể tải ảnh PNG hoặc tệp JSON.'); }
  });
  copy?.addEventListener('click', async () => {
    if (!history.length) return;
    const sequence = history.map(({label}) => `[${label}]`).join(' ');
    try {
      await navigator.clipboard.writeText(sequence);
      showStatus('Đã sao chép ký hiệu. Có thể dán vào tài liệu hoặc phiếu góp ý.');
    } catch (_) { showStatus('Trình duyệt không cho sao chép. Bạn có thể tải ảnh PNG hoặc tệp JSON.'); }
  });
  function save(blob, timestamp, extension) {
    const url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url; link.download = '580vnx-keylog-' + timestamp.slice(0, 19).replace(/:/g, '-') + '.' + extension;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  image?.addEventListener('click', () => {
    if (!history.length) return;
    const snapshot = report(), canvas = document.createElement('canvas');
    const failure = 'Không tạo được ảnh. Bạn có thể tải tệp JSON hoặc thử lại.';
    try {
      if (!paintKeylog580(canvas, snapshot)) { showStatus(failure); return; }
      canvas.toBlob(blob => {
        if (!blob) { showStatus(failure); return; }
        save(blob, snapshot.exportedAt, 'png');
        const missing = keylogMissing580(snapshot.keys);
        showStatus('Đã tạo ảnh PNG.' + (missing.length ? ' Phím có dấu ? chưa có hình ES03.' : ''));
      }, 'image/png');
    } catch (_) { showStatus(failure); }
  });
  download?.addEventListener('click', () => {
    if (!history.length) return;
    const snapshot = report();
    save(new Blob([JSON.stringify(snapshot, null, 2) + '\n'], {type:'application/json'}), snapshot.exportedAt, 'json');
    showStatus('Đã tạo tệp JSON để gửi kèm phiếu góp ý.');
  });
  return {record(button) {
    const key = button.dataset.digit ?? button.dataset.action;
    if (!key) return;
    const entry = {step:++total, key, label:button.querySelector('.key-face')?.textContent || key,
      mode:getMode(), modifier:getModifier()};
    history.push(entry); const overLimit = history.length > limit;
    if (overLimit) history.shift();
    if (!panel || panel.hidden) return;
    const follow = atLatest(); if (overLimit) list.firstElementChild?.remove();
    list.append(item(entry)); controls(); status.textContent = '';
    if (follow) preview.scrollTop = preview.scrollHeight;
  }, report};
}

if (typeof module === 'object' && module.exports) {
  module.exports = {KEYLOG_WORD_CODES_580, KEYLOG_UNMAPPED_580, keylogGlyph580,
    keylogMissing580, keylogWordText580, paintKeylog580, initializeKeylog580};
}
