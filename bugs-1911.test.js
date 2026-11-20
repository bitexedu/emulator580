'use strict';
// Phiếu 19/11; tự bấm CASIO fx-580VN X chính thức ngày 20/11/2026.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const c = vm.createContext({ console });
for (const [, file] of fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)) {
  if (!['ui.js','feedback.js','keypad.js','keyboard.js','app.js','bridge.js'].includes(file))
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), c, { filename: file });
}
const engine = () => vm.runInContext('createEngine()', c);
const calculate = (text, setup) => { const e = engine(); if(setup)setup(e); e.inputFunction(text); e.equals(); return e; };
const display = e => vm.runInContext('serializeForDisplay', c)(e.getState().expressionNodes);
const json = x => JSON.parse(JSON.stringify(x));
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-113 bảng phím ALPHA ×10ˣ nhập e', () => {
  const keypad = vm.createContext({document:{getElementById:()=>null}}); vm.runInContext(fs.readFileSync(path.join(__dirname,'keypad.js'),'utf8'),keypad);
  assert.equal(vm.runInContext('KEYPAD_ROWS.flatMap(r=>r.keys).find(k=>k.action==="times10").alphaAction',keypad),'euler');
  const e=calculate('ln(e)'); assert.equal(e.getState().result,'1');
  assert.equal(calculate('e').getState().result,'2.718281828');
});
test('BUG-113 hằng số e dùng chung trong phép tính, Verify, Complex và tích phân',()=>{
  for(const [source,expected] of [['2e',2*Math.E],['e²',Math.E*Math.E],['ln(e)',1]])
    assert.ok(Math.abs(calculate(source).exportData().value-expected)<1e-12);
  assert.equal(calculate('e=e',e=>e.setCalcMode('verify')).getState().verifyResult,true);
  const complex=calculate('e+i',e=>e.setCalcMode('complex')).getState();assert.equal(complex.complexResult.re,Math.E);assert.equal(complex.complexResult.im,1);
  const e=engine();e.inputIntegral();e.inputFunction('ln(');e.inputXVariable();e.inputCloseParen();e.moveCursor('right');e.inputDigit('1');e.moveCursor('right');e.inputFunction('e');e.equals();
  assert.ok(Math.abs(e.exportData().value-1)<1e-8);
});
for (const [source, shown, value] of [
  ['6÷2(1+2)','6÷(2(1+2))',1], ['4π÷2π','4π÷(2π)',2],
  ['12÷2(1+2)+4÷2(1+1)','12÷(2(1+2))+4÷(2(1+1))',3],
  ['6÷(2(1+2))','6÷(2(1+2))',1], ['6÷2×(1+2)','6÷2×(1+2)',9],
  ['8÷2√(4)','8÷(2√(4))',2], ['12÷2sin(30)','12÷(2sin(30))',12]
]) test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-114 '+source,()=>{
  const e=calculate(source); const state=e.getState();
  assert.equal(display(e),shown); assert.equal(state.expression,shown);
  assert.ok(Math.abs(e.exportData().value-value)<1e-12);
  assert.equal(display(e),shown,'không chồng ngoặc khi đọc trạng thái nhiều lần');
  e.equals(); assert.ok(Math.abs(e.exportData().value-value)<1e-12,'tính lại giữ đúng giá trị');
});
for (const [source, shown] of [['123','0.123×10³'],['12345','0.012345×10⁶'],['0.000123','0.123×10⁻³']]) {
  test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-115 SHIFT ENG lần đầu '+source,()=>{
    const e=calculate(source); const before=e.exportData().value; e.pressEngineering('up');
    assert.equal(e.getState().result,shown); assert.equal(e.exportData().value,before);
    e.pressEngineering('down'); e.pressEngineering('up'); assert.equal(e.getState().result,shown);
  });
}
test('BUG-115 ENG thường, âm, số 0 và chế độ ký hiệu giữ giá trị',()=>{
  const e=calculate('123');e.pressEngineering('down');assert.equal(e.getState().result,'123×10⁰');
  const a=calculate('-123');a.pressEngineering('up');assert.equal(a.getState().result,'−0.123×10³');
  const zero=calculate('0');zero.pressEngineering('up');assert.equal(zero.exportData().value,0);
});
for (const [text, decimal] of [['1÷5','0.2'],['1÷3','0.3333333333']])test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-116 LineI phép chia '+text,()=>{
  const e=calculate(text,e=>e.setInputOutput('lineio'));assert.equal(e.getState().result,decimal);
  assert.equal(e.getState().exactFraction,undefined); e.toggleExactDecimal();
  assert.ok(e.getState().exactFraction); assert.equal(e.getState().exactFraction.num,'1');
});
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-116 phân số nhập trực tiếp vẫn ra phân số; Ans giữ chính xác',()=>{
  const e=calculate('1┘5',e=>e.setInputOutput('lineio'));assert.equal(e.getState().exactFraction.den,'5');
  const a=calculate('1÷3',e=>e.setInputOutput('lineio'));a.clear();a.inputAns();a.inputOperator('×');a.inputDigit('3');a.equals();assert.equal(a.exportData().value,1);
  assert.ok(calculate('1÷5').getState().exactFraction);assert.equal(calculate('1┘5',e=>e.setInputOutput('lineido')).getState().exactFraction,undefined);
});
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-116 nguồn phân số của Ans không lẫn với nguồn phép chia',()=>{
  for(const [text,exact] of [['1┘5',true],['1÷5',false],['0.1+0.2',false]]){
    const e=calculate(text,e=>e.setInputOutput('lineio'));
    e.clear();e.inputAns();e.equals();assert.equal(!!e.getState().exactFraction,exact);
    const restored=engine();assert.equal(restored.restorePersistentState(e.exportPersistentState()),true);
    restored.inputAns();restored.equals();assert.equal(!!restored.getState().exactFraction,exact);
    e.clear();e.moveCursor('up');assert.equal(!!e.getState().exactFraction,exact);
  }
});
test('BUG-116 STO, RESET và dữ liệu phiên bản trước vẫn hợp lệ',()=>{
  const e=calculate('1┘5',e=>e.setInputOutput('lineio'));e.inputSto();e.inputVariable('A');
  e.clear();e.inputAlpha();e.inputVariable('A');e.equals();assert.ok(e.getState().exactFraction);
  const data=JSON.parse(e.exportPersistentState());delete data.memory.fractionInputs;
  assert.equal(engine().restorePersistentState(JSON.stringify(data)),true);
  data.memory.fractionInputs={Ans:'wrong'};assert.equal(engine().restorePersistentState(JSON.stringify(data)),false);
  e.resetCalculator('memory');e.inputAns();e.equals();assert.equal(e.getState().result,'0');
});
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-117 S⇔D số phức ra số thập phân và quay lại căn',()=>{
  const e=calculate('2×(√(3)+i)',e=>e.setCalcMode('complex'));
  assert.equal(e.getState().result,'2√3+2i');e.toggleExactDecimal();assert.equal(e.getState().result,'3.464101615+2i');
  e.toggleExactDecimal();assert.equal(e.getState().result,'2√3+2i');e.approxEquals();assert.equal(e.getState().result,'3.464101615+2i');
});
test('BUG-117 chuyển cả hai thành phần và không đổi giá trị/Ans',()=>{
  const e=calculate('√(2)+√(3)i',e=>e.setCalcMode('complex'));const value=json(e.getState().complexResult);
  e.toggleExactDecimal();assert.equal(e.getState().result,'1.414213562+1.732050808i');assert.deepEqual(json(e.getState().complexResult),value);
  e.clear();e.inputAns();e.equals();assert.deepEqual(json(e.getState().complexResult),value);
});
const solve=values=>vm.runInContext('solveEquation',c)('poly3',values).roots.filter(r=>r.header==='ax³+bx²+cx+d=0');
const value=r=>r.form==='fraction'?Number(r.fraction.num)/Number(r.fraction.den):r.form==='surd'?vm.runInContext('surdToNumber',c)(r.surd):r.value;
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-118 cubic đối xứng sau tịnh tiến giữ dạng căn',()=>{
  const roots=solve([1,3,0,-2]); assert.equal(roots.length,3);
  assert.equal(roots[0].form,'surd');assert.equal(roots[1].form,'surd');
  assert.equal(roots[0].surd.rational.num,-1n);assert.equal(roots[0].surd.coeff.num,-1n);assert.equal(roots[0].surd.radicand,3n);
  assert.equal(roots[1].surd.coeff.num,1n);assert.equal(value(roots[2]),-1);
});
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-119 cubic d=0: √2, −√2, 0',()=>{
  const roots=solve([1,0,-2,0]);assert.equal(roots.length,3);assert.equal(roots[0].form,'surd');
  assert.equal(roots[0].surd.coeff.num,1n);assert.equal(roots[1].surd.coeff.num,-1n);assert.equal(value(roots[2]),0);
});
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-119 đối chứng 1, −2, 0 và cubic tổng quát vẫn xuất thập phân',()=>{
  assert.deepEqual(json(solve([1,1,-2,0]).map(value)),[1,-2,0]);
  const general=solve([1,-1,-2,2]);assert.equal(general[0].form,'decimal');
});
test('[ĐÃ XÁC NHẬN 2026-11-20] BUG-118/119 nhánh phức: i, −i, 0 và −1, −1±√3i',()=>{
  const a=solve([1,0,1,0]);assert.equal(a.length,3);assert.equal(a[0].form,'complex');assert.equal(vm.runInContext('surdToNumber',c)(a[0].im),1);assert.equal(vm.runInContext('surdToNumber',c)(a[1].im),-1);assert.equal(value(a[2]),0);
  const b=solve([1,3,6,4]);assert.equal(value(b[0]),-1);assert.equal(b[1].form,'complex');assert.equal(b[1].im.radicand,3n);
});
test('BUG-118/119 không gán đáp số theo hệ số: nhân, tịnh tiến, nghiệm kép và kiểm phần dư',()=>{
  for(const coefficients of [[2,6,0,-4],[1,6,6,-4],[1,0,-3,0],[2,1,-3,0],[1,0,0,0],[1,-2,0,0]]){
    const roots=solve(coefficients);assert.ok(roots.length);
    for(const root of roots){const x=value(root);assert.ok(Number.isFinite(x));assert.ok(Math.abs(coefficients.reduce((v,a)=>v*x+a,0))<1e-9);}
  }
});
