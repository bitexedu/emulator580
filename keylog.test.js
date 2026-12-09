'use strict';
// Presentation contracts from the supplied ES03 keymap, not LCD observations.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), {createHash} = require('node:crypto');
const api = require('./keylog.js'), glyphs = require('./assets/keylog-glyphs-580.js');
const golden = require('./docs/keymaps/casio-es03/580-keymap.json');
const model = vm.runInNewContext(fs.readFileSync(require.resolve('./keypad.js'), 'utf8') + '\nkeypadAllKeys()',
  {document:{getElementById(){return null;}}});
const keys = Array.from(model, k => k.digit ?? k.action);
const labels = new Map(model.map(k => [k.digit ?? k.action, k.face || k.label]));
const entries = names => names.map((key, i) => ({key, step:i + 1, label:labels.get(key) || key}));

test('all 50 physical 580 keys are independently accounted for: 47 ES03 codes and 3 explicit gaps', () => {
  assert.equal(keys.length, 50); assert.equal(golden.mapping.length, 47);
  assert.deepEqual(keys.filter(k => !Object.hasOwn(api.KEYLOG_WORD_CODES_580, k)), ['menu', 'optn', 'sto']);
  for (const {key, character, unicode} of golden.mapping) {
    assert(keys.includes(key)); assert.equal(api.KEYLOG_WORD_CODES_580[key], character);
    assert.equal(unicode, 'U+' + character.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0'));
  }
  assert.deepEqual(Object.keys(api.KEYLOG_UNMAPPED_580), golden.unmapped.map(k => k.key));
  const mapped = keys.filter(k => Object.hasOwn(api.KEYLOG_WORD_CODES_580, k));
  // Transcribed in physical keypad order from the ES03 blue cells, not CW01.
  assert.equal(api.keylogWordText580(entries(mapped)), 'qQE!$RWry[asd^ihzxujklb()nm789oC456OP123+p0.KM=');
  assert.equal(new Set(Object.values(api.KEYLOG_WORD_CODES_580)).size, 47);
});

test('font and keymap source hashes remain exactly the supplied files', () => {
  const hash = path => createHash('sha256').update(fs.readFileSync(require.resolve(path))).digest('hex');
  assert.equal(hash('./assets/ES03.TTF'), golden.source.fontSha256);
  assert.equal(hash('./docs/keymaps/casio-es03/KeyboardMap_580VN X.pdf'), golden.source.pdfSha256);
  assert.equal(Object.keys(glyphs).length, 47);
  for (const {key, character} of golden.mapping) {
    assert.equal(api.keylogGlyph580(key), glyphs[character]);
    const g = glyphs[character]; assert.match(g.path, /^M/);
    assert(g.bounds[2] > g.bounds[0] && g.bounds[3] > g.bounds[1]);
  }
});

test('Word preserves exact case, punctuation, physical modifiers and press order without separators', () => {
  const e = entries(['shift', 'sin', 'alpha', 'negative', 'delete', 'multiply', 'subtract', 'divide', 'power', 'fraction', 'sqrt', 'integral', 'logn', 'input-x', 'equals']);
  e.forEach(k => {k.label = 'misleading display text'; k.modifier = 'shift';});
  assert.equal(api.keylogWordText580(e), 'qjQzoOpP^asyi[=');
  assert.equal(api.keylogWordText580([]), '');
});

test('unmapped keys cannot silently become MODE/RCL, lose presses or use prototype names', () => {
  for (const key of ['menu', 'optn', 'sto', 'future-key', 'toString', '__proto__']) {
    assert.throws(() => api.keylogWordText580(entries(['1', key, 'equals'])), error => {
      assert(error instanceof RangeError); assert.equal(error.missing[0].key, key);
      assert.equal(error.missing[0].step, 2); return true;
    });
    assert.equal(api.keylogGlyph580(key), undefined);
  }
});

class TestPath { constructor(path) {this.path = path;} }
function canvas(available = true) {
  const paths = [], text = [];
  const c = {scale(){},save(){},restore(){},translate(){},fillRect(){},strokeRect(){},
    fill(path){paths.push(path.path);},fillText(...args){text.push(args);}};
  return {paths,text,getContext:() => available ? c : null,
    toBlob(fn){fn(new Blob(['PNG'], {type:'image/png'}));}};
}
test('PNG uses the exact font paths in press order, including the full 500-key log', () => {
  const e = entries(Array.from({length:500}, (_, i) => i % 2 ? 'power' : 'fraction'));
  e.forEach(k => k.step += 20);
  const c = canvas(); assert.equal(api.paintKeylog580(c, {keys:e, omitted:20}, TestPath), true);
  assert.equal(c.paths.length, 500);
  assert.deepEqual(c.paths, e.map(k => api.keylogGlyph580(k.key).path));
  assert.equal(c.text[1][0], '500 phím · Bước 21–520');
  assert.equal(api.paintKeylog580(canvas(false), {keys:e}, TestPath), false);
  assert.equal(api.paintKeylog580(canvas(), {keys:e}, null), false, 'no fake system-font symbols');
});

test('PNG marks unavailable font keys explicitly and still draws the other native keys', () => {
  const c = canvas(); const e = entries(['sqrt', 'menu', 'power', 'optn', 'sto']);
  assert.equal(api.paintKeylog580(c, {keys:e}, TestPath), true);
  assert.deepEqual(c.paths, [glyphs.s.path, glyphs['^'].path]);
  for(const label of ['MENU','OPTN','STO']) assert(c.text.some(x => x[0] === label));
  assert(c.text.every(x => !x[0].includes('?'))); assert(c.text.some(x => /MENU, OPTN, STO/.test(x[0])));
});

function shell(options = {}) {
  const nodes = new Map(), downloads = [], clipboard = [], blobs = new Map();
  const el = () => ({children:[], hidden:false, disabled:false, textContent:'', attrs:{}, handlers:{},
    scrollHeight:100, scrollTop:0, clientHeight:100,
    addEventListener(k, fn){this.handlers[k] = fn;}, setAttribute(k, v){this.attrs[k] = v;},
    append(child){this.children.push(child); child.remove = () => this.children.splice(this.children.indexOf(child), 1);},
    replaceChildren(...children){this.children = []; children.forEach(c => this.append(c));},
    get firstElementChild(){return this.children[0];}, focus(){this.focused = true;}, close(v){this.closedWith = v;},
    async click(){if (!this.disabled) await this.handlers.click?.();}});
  const get = id => {if (!nodes.has(id)) nodes.set(id, el()); return nodes.get(id);};
  const doc = {getElementById:get, querySelector:() => get('device'), dispatchEvent(){}, body:{appendChild(){}},
    createElementNS:() => el(), createElement(tag){
      if (tag === 'canvas') return canvas(!options.noCanvas);
      const a = el(); a.click = () => downloads.push({name:a.download, blob:blobs.get(a.href)}); a.remove = () => {}; return a;
    }};
  get('keylog-panel').hidden = true;
  const context = {document:doc, KEYLOG_GLYPHS_580:glyphs, Event, Blob,
    Path2D:options.noPath ? undefined : TestPath,
    navigator:{clipboard:{async writeText(text){if (options.noClipboard) throw Error('denied'); clipboard.push(text);}}},
    URL:{createObjectURL(b){const id = 'blob:' + blobs.size; blobs.set(id, b); return id;}, revokeObjectURL(){}}, setTimeout(){}};
  vm.runInNewContext(fs.readFileSync(require.resolve('./keylog.js'), 'utf8') + '\nthis.init = initializeKeylog580;', context);
  const state = {mode:'calculate', modifier:null, answer:42};
  const controller = context.init({getMode:() => state.mode, getModifier:() => state.modifier});
  return {get, state, controller, downloads, clipboard,
    press(key){controller.record({dataset:/^\d$/.test(key) ? {digit:key} : {action:key},
      querySelector:() => ({textContent:labels.get(key) || key})});}};
}

test('the live panel uses the same native outlines as PNG; missing keys have a readable warning', async () => {
  const s = shell(); await s.get('keylog-button').click();
  assert.equal(s.get('utility-dialog').closedWith, 'keylog');
  for (const key of ['fraction', 'sqrt', 'power', 'square', 'logn', 'menu', 'optn', 'sto']) s.press(key);
  const items = s.get('keylog-keys').children;
  ['a', 's', '^', 'd', 'i'].forEach((code, i) => {
    assert.equal(items[i].attrs.class, 'keylog-native-key');
    assert.equal(items[i].children[0].children[0].attrs.d, glyphs[code].path);
    assert.match(items[i].attrs['aria-label'], /^Bước \d+: /);
  });
  ['MENU','OPTN','STO'].forEach((label,i)=>{
    assert.equal(items[5+i].textContent,label);assert.match(items[5+i].title,/Chưa có hình\/mã/);
  });
});

test('Word and symbol copy are separate; JSON retains labels and records SHIFT as its own step', async () => {
  const s = shell(); await s.get('keylog-button').click();
  for (const key of ['shift', 'sin', 'fraction', 'power', '2', 'equals']) s.press(key);
  await s.get('keylog-copy-word').click(); assert.deepEqual(s.clipboard, ['qja^2=']);
  await s.get('keylog-copy').click(); assert.equal(s.clipboard[1], '[SHIFT] [sin] [□/□] [x□] [2] [=]');
  await s.get('keylog-download').click(); const r = JSON.parse(await s.downloads[0].blob.text());
  assert.equal(r.calculator, 'fx-580VN X'); assert.equal(r.schema, 1);
  assert.equal(r.keys[0].key, 'shift'); assert.equal(r.keys[1].key, 'sin');
  assert.equal(s.state.answer, 42);
});

test('missing keys block the whole Word copy and list exact steps; symbols/JSON/PNG remain usable', async () => {
  const s = shell(); await s.get('keylog-button').click();
  for (const key of ['1', 'menu', 'optn', 'sto', 'equals']) s.press(key);
  await s.get('keylog-copy-word').click(); assert.equal(s.clipboard.length, 0);
  assert.match(s.get('keylog-status').textContent, /MENU \(bước 2\).*OPTN \(bước 3\).*STO \(bước 4\)/);
  await s.get('keylog-copy').click(); assert.match(s.clipboard[0], /\[MENU\] \[OPTN\] \[STO\]/);
  await s.get('keylog-image').click(); assert.equal(s.downloads[0].blob.type, 'image/png');
  assert.match(s.get('keylog-status').textContent, /chưa có hình ES03/);
});

test('history remains bounded; hide/reopen and copy preserve the 500 retained steps and current mode', async () => {
  const s = shell(); await s.get('keylog-button').click();
  for (let i = 0; i < 520; i++) s.press(i % 2 ? 'multiply' : 'delete');
  s.state.mode = 'complex'; s.state.modifier = 'alpha'; s.press('sin');
  const r = s.controller.report(); assert.equal(r.omitted, 21); assert.equal(r.keys.length, 500);
  assert.equal(r.keys[0].step, 22); assert.equal(r.keys.at(-1).step, 521);
  assert.equal(r.keys.at(-1).mode, 'complex'); assert.equal(r.keys.at(-1).modifier, 'alpha');
  await s.get('keylog-copy-word').click(); assert.equal(s.clipboard[0], 'O' + 'oO'.repeat(249) + 'j');
  await s.get('keylog-close').click(); s.press('equals'); await s.get('keylog-button').click();
  assert.equal(s.get('keylog-keys').children.length, 500);
  assert.equal(s.get('keylog-keys').children[0].title, 'Bước 23: DEL');
  r.keys[0].key = 'modified'; assert.notEqual(s.controller.report().keys[0].key, 'modified');
});

test('clear resets only history, disables exports, and preserves calculator state; scrolling back stays put', async () => {
  const s = shell(); await s.get('keylog-button').click(); s.press('1');
  const p = s.get('keylog-preview'); p.scrollHeight = 1000; p.clientHeight = 100; p.scrollTop = 40;
  s.press('equals'); assert.equal(p.scrollTop, 40);
  await s.get('keylog-clear').click();
  for (const id of ['keylog-copy', 'keylog-copy-word', 'keylog-image', 'keylog-download']) assert.equal(s.get(id).disabled, true);
  assert.equal(s.controller.report().keys.length, 0); assert.equal(s.state.answer, 42);
  s.press('2'); assert.equal(s.controller.report().keys[0].step, 1);
});

test('clipboard denial and unavailable vector/canvas drawing do not lose the log or freeze exports', async () => {
  for (const opts of [{noClipboard:true}, {noPath:true}, {noCanvas:true}]) {
    const s = shell(opts); await s.get('keylog-button').click(); s.press('sqrt');
    await s.get('keylog-copy-word').click();
    if (opts.noClipboard) assert.match(s.get('keylog-status').textContent, /không cho sao chép/);
    else assert.deepEqual(s.clipboard, ['s']);
    await s.get('keylog-image').click();
    if (opts.noPath || opts.noCanvas) assert.equal(s.downloads.length, 0);
    await s.get('keylog-download').click(); assert.equal(JSON.parse(await s.downloads.at(-1).blob.text()).keys[0].key, 'sqrt');
  }
});

test('offline package includes the original downloadable font, outline asset and controller before UI', () => {
  const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');
  const sw = fs.readFileSync(require.resolve('./sw.js'), 'utf8');
  for (const file of ['keylog.js', 'assets/keylog-glyphs-580.js', 'assets/ES03.TTF']) assert(sw.includes('"' + file + '"'));
  assert(html.indexOf('src="assets/keylog-glyphs-580.js"') < html.indexOf('src="keylog.js"'));
  assert(html.indexOf('src="keylog.js"') < html.indexOf('src="ui.js"'));
  assert.match(html, /Sao chép Word/); assert.match(html, /Sao chép ký hiệu/);
});
