'use strict';
// Phiếu 21/11/2026; tự bấm CASIO fx-580VN X ngày 23/11/2026.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const c=vm.createContext({console});
for(const [,file] of fs.readFileSync(path.join(__dirname,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g))
 if(!['ui.js','feedback.js','keypad.js','keyboard.js','app.js','bridge.js'].includes(file))
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),c,{filename:file});
const engine=()=>vm.runInContext('createEngine()',c);
const json=v=>JSON.parse(JSON.stringify(v));
const calculate=(text,setup)=>{const e=engine();if(setup)setup(e);e.inputFunction(text);e.equals();return e;};
function scientific(mantissa,exponent,setup){
 const e=engine();if(setup)setup(e);e.inputFunction(mantissa);e.inputTimesTenPower();
 for(const ch of exponent){if(ch==='-')e.inputNegative();else e.inputDigit(ch);}e.equals();return e;
}
for(const [mode,kind,values,expected] of [
 ['matrix','MatA',['1','-2','3','-4'],[[1,2],[3,4]]],
 ['vector','VctA',['3','-4'],5]
])test('[ĐÃ XÁC NHẬN 2026-11-23] BUG-120 Abs('+kind+') nhập bằng ngoặc',()=>{
 const e=engine();e.setCalcMode(mode);
 for(const key of mode==='matrix'?['1','2','2']:['1','2'])e.inputDigit(key);
 for(const v of values){e.inputFunction(v);e.equals();}e.clear();e.inputFunction('Abs(');
 assert.equal(e.getDisplay(),'Abs(');assert.ok(e.getState().nodes.every(n=>n.type!=='abs'));
 if(mode==='matrix')e.inputMatrixToken(kind);else e.inputVectorToken(kind);
 assert.equal(e.getDisplay(),'Abs('+kind);e.inputCloseParen();e.equals();
 const s=e.getState();assert.notEqual(s.mode,'error');
 if(mode==='matrix')assert.deepEqual(json(s.values),expected);else assert.equal(Number(s.result),expected);
});
test('BUG-120 Calculate và Complex giữ mẫu |x| và thao tác thoát mẫu',()=>{
 for(const mode of ['calculate','complex']){const e=engine();e.setCalcMode(mode);e.inputFunction('Abs(');assert.equal(e.getState().nodes[0].type,'abs');e.inputFunction('-2');e.moveCursor('right');e.inputOperator('+');e.inputDigit('1');e.equals();assert.equal(e.getState().result,'3');}
});
for(const sign of ['','-'])test('[ĐÃ XÁC NHẬN 2026-11-23] BUG-121 số hợp lệ sát 10^100 '+sign,()=>{
 const e=scientific(sign+'9.9999999999','99');assert.notEqual(e.getState().mode,'error');
 assert.equal(e.getState().result,sign+'9.999999999×10⁹⁹');
 assert.ok(Math.abs(e.exportData().value)>9.999999999e99);assert.ok(Math.abs(e.exportData().value)<1e100);
});
test('[ĐÃ XÁC NHẬN 2026-11-23] BUG-121 Sci 3 không tăng số mũ thành 100',()=>{
 assert.equal(scientific('9.9999999999','99',e=>e.setNumberFormat({kind:'sci',digits:3})).getState().result,'9.99×10⁹⁹');
});
test('BUG-121 Norm 2 và Fix giữ giá trị, Sci không ảnh hưởng số học',()=>{
 for(const format of [{kind:'norm',digits:2},{kind:'fix',digits:2},{kind:'sci',digits:1},{kind:'sci',digits:0}]){
  const e=scientific('9.9999999999','99',e=>e.setNumberFormat(format));assert.notEqual(e.getState().mode,'error');
  assert.ok(e.exportData().value>9.999999999e99);assert.ok(!e.getState().result.includes('¹⁰⁰'));
 }
 assert.equal(calculate('9.995',e=>e.setNumberFormat({kind:'sci',digits:3})).getState().result,'1.00×10¹');
});
test('BUG-121 Ans/STO và tải lại không bị cắt xuống 10 chữ số',()=>{
 const e=scientific('9.9999999999','99');const value=e.exportData().value;
 e.inputSto();e.inputVariable('A');assert.equal(e.getVariables().A,value);
 const restored=engine();assert.equal(restored.restorePersistentState(e.exportPersistentState()),true);assert.equal(restored.getVariables().A,value);
 restored.inputAns();restored.inputOperator('÷');restored.inputFunction('10^99');restored.equals();assert.ok(restored.exportData().value>9.999999999);
});
test('BUG-121 mở biên hợp lệ cho Complex nhưng không nhận 10^100 hoặc tràn trung gian',()=>{
 const e=scientific('9.9999999999','99',e=>e.setCalcMode('complex'));assert.equal(e.getState().result,'9.999999999×10⁹⁹');
 for(const mode of ['calculate','complex'])for(const expression of ['10^100','-10^100','10^99×10÷10'])
  assert.equal(calculate(expression,e=>e.setCalcMode(mode)).getState().message,'Math ERROR');
});
for(const exp of ['100','-100','099'])test('[ĐÃ XÁC NHẬN 2026-11-23] BUG-122 ×10ˣ số mũ '+exp,()=>{
 assert.equal(scientific('1',exp).getState().message,'Syntax ERROR');
});
test('[ĐÃ XÁC NHẬN 2026-11-23] BUG-122 phân biệt cú pháp ×10ˣ và tràn giá trị 10^100',()=>{
 assert.equal(calculate('10^100').getState().message,'Math ERROR');
 for(const exponent of ['99','-99','01','00'])assert.notEqual(scientific('1',exponent).getState().mode,'error');
});
test('BUG-122 quy tắc áp dụng cả trong mẫu lồng nhau, Verify và Complex',()=>{
 for(const mode of ['calculate','complex','verify'])assert.equal(scientific('1','100',e=>e.setCalcMode(mode)).getState().message,'Syntax ERROR');
 const e=engine();e.inputFraction();e.inputDigit('1');e.moveCursor('right');e.inputDigit('2');e.inputTimesTenPower();for(const d of '100')e.inputDigit(d);e.equals();assert.equal(e.getState().message,'Syntax ERROR');
});
