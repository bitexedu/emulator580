'use strict';
// Phiếu BITEX 18/11/2026; kỳ vọng CASIO đã bấm lại ngày 18/11.
// Chạy: node --test bugs-1811.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const files = [...fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)]
  .map(m => m[1]).filter(f => !['ui.js','feedback.js','keypad.js','keyboard.js','app.js','bridge.js'].includes(f));
function context() {
  const c = vm.createContext({ console });
  for (const file of files) vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), c, { filename: file });
  return c;
}
const c = context();
const engine = () => vm.runInContext('createEngine()', c);
const j = value => JSON.parse(JSON.stringify(value));
function enter(en, expression) { en.inputFunction(expression); }
function calculate(expression, setup) { const e = engine(); if (setup) setup(e); enter(e, expression); e.equals(); return e; }

for (const expr of ['(√(2))²-2','√(2)×√(2)-2','2-√(2)²','(√(5))²-5','e^(ln(3))-3','10^(log(7))-7']) {
  test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-094 triệt tiêu: '+expr, () => assert.equal(calculate(expr).getState().result, '0'));
}
test('BUG-094 đường phím thật và Ans/STO giữ dạng căn', () => {
  const e = engine(); e.inputOpenParen(); e.inputSqrt(); e.inputDigit('2'); e.moveCursor('right'); e.inputCloseParen();
  e.inputOperator('²'); e.inputOperator('-'); e.inputDigit('2'); e.equals(); assert.equal(e.exportData().value, 0);
  e.clear(); e.inputSqrt(); e.inputDigit('3'); e.inputSto(); e.inputVariable('A');
  e.clear(); e.inputAlpha(); e.inputVariable('A'); e.inputOperator('²'); e.inputOperator('-'); e.inputDigit('3'); e.equals(); assert.equal(e.getState().result, '0');
});
test('BUG-094 không xoá số nhỏ thật hoặc triệt tiêu nhầm hàm lượng giác', () => {
  assert.equal(calculate('√(2)²-2+10^(-30)').getState().result, '1×10⁻³⁰');
  const tiny = calculate('sin(10^(-14))+√(0)');
  assert.notEqual(tiny.exportData().value, 0);
  assert.notEqual(calculate('e^(ln(3)+10^(-5))-3').exportData().value, 0);
  assert.notEqual(calculate('10^(log(7)+10^(-5))-7').exportData().value, 0);
});
test('BUG-094 CALC và TABLE dùng cùng phép tính căn', () => {
  const e = engine(); enter(e, '√(x)²-x'); e.calc(); e.inputDigit('2'); e.equals(); e.equals(); assert.equal(e.getState().result, '0');
  const t = engine(); t.setCalcMode('table'); enter(t, '√(x)²-x'); for (let n=0;n<5;n++) t.equals();
  assert.ok(t.exportData().rows.length); assert.ok(t.exportData().rows.every(row => row.f === 0));
});
for (const expr of ['(√(3))²-3=0','(√(2))²=2','1×10^(-99)÷10=0']) {
  test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-095 Verify '+expr, () => assert.equal(calculate(expr, e => e.setCalcMode('verify')).getState().verifyResult, true));
}
for (const expr of ['0^0','0^(-1)']) test('BUG-096 miền xác định '+expr, () => assert.equal(calculate(expr).getState().message, 'Math ERROR'));
for (const expr of ['1×10^(-99)÷10','1×10^(-99)×0.5','(10^(-50))²×0.1']) {
  test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-097 dưới miền hiển thị thành 0: '+expr, () => assert.equal(calculate(expr).getState().result, '0'));
}
test('BUG-097 biên dưới và underflow trung gian không được phục hồi', () => {
  assert.equal(calculate('10^(-99)').exportData().value, 1e-99);
  assert.equal(calculate('10^(-99)÷10×10^10').exportData().value, 0);
});
for (const expr of ['1×10^(-99)÷10','1×10^(-99)×0.5','(10^(-50))²×0.1','1×10^(-99)÷10×10^10']) {
  test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-097 Complex giữ underflow ở từng phép tính: '+expr, () => {
    assert.equal(calculate(expr, e => e.setCalcMode('complex')).getState().result, '0');
  });
}
test('BUG-097 Complex giữ thành phần hợp lệ khi phần kia underflow, Ans và STO không phục hồi số nhỏ', () => {
  const e = calculate('1+(10^(-99)÷10)i', e => e.setCalcMode('complex'));
  assert.equal(e.getState().result, '1');
  e.clear(); enter(e, '10^(-99)÷10'); e.equals();
  e.inputSto(); e.inputVariable('A');
  e.clear(); e.inputAns(); e.inputOperator('×'); enter(e, '10^10'); e.equals(); assert.equal(e.getState().result, '0');
  e.clear(); e.inputAlpha(); e.inputVariable('A'); e.inputOperator('×'); enter(e, '10^10'); e.equals(); assert.equal(e.getState().result, '0');
});
test('BUG-097 Complex không xóa giá trị ở biên hoặc số nhỏ còn hợp lệ', () => {
  assert.equal(calculate('10^(-99)', e => e.setCalcMode('complex')).getState().result, '1×10⁻⁹⁹');
  assert.equal(calculate('10^(-98)i', e => e.setCalcMode('complex')).getState().result, '1×10⁻⁹⁸i');
  assert.equal(calculate('1+10^(-13)i', e => e.setCalcMode('complex')).getState().result, '1+1×10⁻¹³i');
});
test('BUG-097 Complex phép chia không thể sử dụng số đã underflow làm mẫu', () => {
  assert.equal(calculate('1÷(10^(-99)÷10)', e => e.setCalcMode('complex')).getState().message, 'Math ERROR');
});
test('[ĐÃ XÁC NHẬN 2026-11-18] Complex giới hạn trên ở bước trung gian và giữ giá trị biên', () => {
  assert.equal(calculate('10^99×10÷10', e => e.setCalcMode('complex')).getState().message, 'Math ERROR');
  assert.equal(calculate('9.999999999×10^99', e => e.setCalcMode('complex')).getState().result, '9.999999999×10⁹⁹');
});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-099 SHIFT = từ phân số', () => {
  const e = calculate('1÷3'); assert.ok(e.getState().exactFraction); e.approxEquals();
  assert.equal(e.getState().exactFraction, undefined); assert.equal(e.getState().result, '0.3333333333');
});
for (const [kind, digits, value, expected] of [
  ['fix',2,'1.005','1.01'], ['fix',2,'2.675','2.68'], ['fix',2,'-1.005','-1.01'],
  ['sci',3,'9.995','1.00×10¹'], ['sci',3,'-0.0001235','-1.24×10⁻⁴'],
  ['norm',1,'1.0000000015','1.000000002'], ['norm',1,'8.5742074285','8.574207429']
]) test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-100/101/102 '+kind+' '+value, () => {
  const e = engine(); e.setNumberFormat({kind,digits}); enter(e,value); e.approxEquals(); assert.equal(e.getState().result,expected);
});
function ratio(a,b,d,type='ABXD') {
  const e = engine(); e.setCalcMode('ratio'); e.setRatioType(type);
  for (const v of [a,b,d]) { enter(e,v); e.equals(); } e.equals(); return e;
}
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-103 Ratio căn rút gọn, không tạo phân số từ số đã làm tròn', () => {
  assert.equal(ratio('√(2)','1','√(2)').getState().result,'2');
  assert.equal(ratio('√(2)','1','√(2)').getState().exactFraction,undefined);
  const e = ratio('1','√(2)','2'); assert.equal(e.getState().exactSurd.radicand,'2');
  e.toggleExactDecimal(); assert.equal(e.getState().exactSurd,undefined); e.toggleExactDecimal(); assert.equal(e.getState().exactSurd.radicand,'2');
  assert.equal(ratio('π','1','2').getState().exactPi.num,'2');
  assert.equal(ratio('1','3','1').getState().exactFraction.den,'3');
  assert.equal(ratio('√(2)','1','√(2)','ABCX').getState().result,'1');
});
for (const [base, literal, expected] of [['hex','FFFFFFFF','-1'],['hex','80000000','-2147483648'],['bin','1'.repeat(32),'-1'],['oct','37777777777','-1']]) {
  test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-104 bù hai '+base+' '+literal, () => {
    const e=engine(); e.setCalcMode('base-n'); e.baseNConvert(base); e.inputBaseNToken(literal); e.equals();
    assert.notEqual(e.getState().mode,'error'); e.baseNConvert('dec'); assert.equal(e.getState().result,expected);
  });
}
test('BUG-104 số vượt 32 bit vẫn bị từ chối',()=>{const e=engine();e.setCalcMode('base-n');e.baseNConvert('hex');e.inputBaseNToken('100000000');e.equals();assert.equal(e.getState().message,'Math ERROR');});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-105 ma trận nghịch đảo: bảng gọn, ô chọn đủ 10 số/phân số', () => {
  const e=engine(); e.setCalcMode('matrix'); for(const key of ['1','2','2'])e.inputDigit(key);
  for(const v of ['1','2','3','3']){e.inputDigit(v);e.equals();} e.clear(); e.inputMatrixToken('MatA'); e.inputOperator('⁻¹'); e.equals();
  assert.equal(e.getState().mode,'matrix'); e.moveCursor('right'); const s=e.getState();
  assert.equal(s.selectedText,'0.6666666667'); assert.equal(s.selectedFraction.num,'2'); assert.equal(s.selectedFraction.den,'3');
  assert.equal(s.displayValues[0][1],'0.6666');
  assert.equal(s.displayValues[1][1],'-0.333');
  assert.ok(Math.abs(s.values[0][1]-2/3)<1e-15);
});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-106 UnitV: dòng dưới đủ 10 chữ số', () => {
  const e=engine(); e.setCalcMode('vector'); for(const key of ['1','2'])e.inputDigit(key);
  for(const key of ['3','2']){e.inputDigit(key);e.equals();} e.clear(); e.inputVectorFunction('UnitV'); e.inputVectorToken('VctA'); e.equals();
  assert.equal(e.getState().selectedText,'0.8320502943'); assert.equal(e.getState().selectedFraction,undefined);
  assert.equal(e.getState().displayValues.join('/'),'0.832/0.5547');
});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-107 phân số phức và chuyển sang thập phân', () => {
  const e=calculate('1÷(1+i)',e=>e.setCalcMode('complex')); assert.equal(e.getState().result,'1/2−1/2i');
  e.toggleExactDecimal(); assert.equal(e.getState().result,'0.5−0.5i'); e.toggleExactDecimal(); assert.equal(e.getState().result,'1/2−1/2i');
  e.approxEquals(); assert.equal(e.getState().result,'0.5−0.5i');
});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-108 căn âm chỉ hợp lệ trong Complex',()=>{
  assert.equal(calculate('√(-4)',e=>e.setCalcMode('complex')).getState().result,'2i');
  assert.equal(calculate('√(-4)').getState().message,'Math ERROR');
  assert.equal(calculate('0^0',e=>e.setCalcMode('complex')).getState().message,'Math ERROR');
});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-109 từng phép tính : và Ans phụ thuộc bước trước',()=>{
  const e=calculate('1+1:2×3'); assert.equal(e.getState().result,'2'); assert.equal(e.getState().moreStatements,true);
  e.equals(); assert.equal(e.getState().result,'6'); assert.equal(e.getState().moreStatements,false);
  e.equals(); assert.equal(e.getState().result,'2'); assert.equal(e.getState().moreStatements,true);
  const a=calculate('1+1:Ans×3:Ans+1'); assert.equal(a.getState().result,'2'); a.equals(); assert.equal(a.getState().result,'6'); a.equals(); assert.equal(a.getState().result,'7');
  for(const s of [':1','1:','1::2'])assert.equal(calculate(s).getState().message,'Syntax ERROR');
});
test('BUG-110 lưu/khôi phục A, Ans, căn, phân số, π và SETUP',()=>{
  const e=engine(); enter(e,'√(2)'); e.inputSto(); e.inputVariable('A'); e.clear(); enter(e,'1÷3');e.equals();
  e.setAngleUnit('rad');e.setNumberFormat({kind:'fix',digits:2});e.setDecimalMark('comma');
  const restored=engine(); assert.equal(restored.restorePersistentState(e.exportPersistentState()),true);
  assert.equal(restored.getVariables().A,Math.SQRT2); assert.equal(restored.getAngleUnit(),'rad'); assert.equal(restored.getNumberFormat().digits,2);
  restored.inputAns();restored.inputOperator('×');restored.inputDigit('3');restored.equals(); assert.equal(restored.exportData().value,1);
  restored.clear();restored.inputAlpha();restored.inputVariable('A');restored.inputOperator('²');restored.inputOperator('-');restored.inputDigit('2');restored.equals();assert.equal(restored.getState().result,'0,00');
  restored.resetCalculator('memory'); const cleared=engine();assert.equal(cleared.restorePersistentState(restored.exportPersistentState()),true);assert.equal(cleared.getVariables().A,0);
  const p=calculate('π');p.inputSto();p.inputVariable('B');const p2=engine();assert.equal(p2.restorePersistentState(p.exportPersistentState()),true);
  p2.inputAlpha();p2.inputVariable('B');p2.inputOperator('×');p2.inputDigit('2');p2.equals();assert.equal(p2.getState().exactPi.num,'2');
});
test('BUG-110 dữ liệu hỏng/phiên bản lạ: không thay đổi bộ nhớ đang dùng',()=>{
  const e=calculate('7');const original=e.exportPersistentState();
  for(const bad of ['{','null','{}',JSON.stringify({...JSON.parse(original),v:2}),original.replace('"den":"1n"','"den":"0n"')]){
    assert.equal(e.restorePersistentState(bad),false);assert.equal(e.exportPersistentState(),original);
  }
});
test('[ĐÃ XÁC NHẬN 2026-11-18] BUG-111 ngăn xếp số 10, không đếm tổng số phép cộng',()=>{
  assert.equal(calculate('1+('.repeat(10)+'1').getState().result,'11');
  assert.equal(calculate('1+('.repeat(11)+'1').getState().message,'Stack ERROR');
  assert.equal(calculate(Array(40).fill('1').join('+')).getState().result,'40');
});
