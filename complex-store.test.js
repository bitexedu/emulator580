'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const context=vm.createContext({console});
for(const [,file] of fs.readFileSync(path.join(__dirname,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g))
 if(!['ui.js','feedback.js','keypad.js','keyboard.js','app.js','bridge.js'].includes(file))
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context,{filename:file});
const engine=options=>vm.runInContext('createEngine',context)(options);
const plain=value=>JSON.parse(JSON.stringify(value));
function solve(type,coefficients,options){
 const e=engine(options);e.inputDigit('9');e.equals();e.setCalcMode('equation');e.setEquationType(type);
 for(const value of coefficients){e.inputFunction(String(value));e.equals();}e.equals();return e;
}
const store=(e,name)=>{e.inputSto();name==='x'?e.inputXVariable():e.inputVariable(name);};
const calculate=(e,text)=>{e.clear();e.inputFunction(text);e.equals();return e.getState();};
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<=1e-12*Math.max(1,Math.abs(expected)),`${actual} ≠ ${expected}`);
function read(e,name){const s=calculate(e,name);assert.notEqual(s.mode,'error');return s.complexResult;}

test('[ĐÃ XÁC NHẬN 2026-12-09] Equation STO lưu cả hai nghiệm x²+3x+5, giữ màn nghiệm và Ans',()=>{
 const notices=[],e=solve('poly2',[1,3,5],{onEquationStored:name=>notices.push(name)});
 const first=plain(e.getState().result);store(e,'A');assert.deepEqual(plain(e.getState().result),first);
 e.moveCursor('down');const second=plain(e.getState().result);store(e,'B');assert.deepEqual(plain(e.getState().result),second);
 assert.deepEqual(notices,['A','B']);e.setCalcMode('complex');
 close(read(e,'A').re,-1.5);close(read(e,'A').im,Math.sqrt(11)/2);
 close(read(e,'B').re,-1.5);close(read(e,'B').im,-Math.sqrt(11)/2);
});
test('[ĐÃ XÁC NHẬN 2026-12-09] Tổng và tích hai nghiệm đã lưu là −3 và 5',()=>{
 const e=solve('poly2',[1,3,5]);store(e,'A');e.moveCursor('down');store(e,'B');e.setCalcMode('complex');
 assert.equal(calculate(e,'A+B').result,'−3');assert.equal(calculate(e,'A×B').result,'5');
});
test('Equation STO không ghi đè Ans trước đó, kể cả nghiệm phức',()=>{
 const e=solve('poly2',[1,3,5]);store(e,'A');e.setCalcMode('complex');assert.equal(calculate(e,'Ans').result,'9');
});
test('S⇔D và Sci không làm tròn giá trị nghiệm được lưu',()=>{
 const e=solve('poly2',[1,3,5]);e.setNumberFormat({kind:'sci',digits:3});e.toggleExactDecimal();store(e,'A');
 e.setCalcMode('complex');const a=read(e,'A');close(a.re,-1.5);close(a.im,Math.sqrt(11)/2);
});
test('Nghiệm thuần ảo lưu được vào x và M, chỉ báo M tính cả phần ảo',()=>{
 const e=solve('poly2',[1,0,4]);store(e,'x');e.moveCursor('down');store(e,'M');assert.equal(e.isMemoryActive(),true);
 e.setCalcMode('complex');assert.deepEqual(plain(read(e,'x')),{re:0,im:2});assert.deepEqual(plain(read(e,'M')),{re:0,im:-2});
});
test('Dạng nghiệm phức bậc 3/4, gồm nghiệm thập phân, được lưu theo nghiệm đang chọn',()=>{
 for(const [type,coefficients] of [['poly3',[1,3,6,4]],['poly4',[1,0,0,0,1]],['poly3',[1,0,0,-2]]]){
  const e=solve(type,coefficients);let r=e.getState().result;
  for(let i=0;i<4&&!['complex','complexDecimal'].includes(r.form);i++){e.moveCursor('down');r=e.getState().result;}
  assert.ok(['complex','complexDecimal'].includes(r.form),'polynomial must expose a complex root');
  const exported=e.exportData().solutions[r.index];
  store(e,'C');e.setCalcMode('complex');const actual=read(e,'C');close(actual.re,exported.re);close(actual.im,exported.im);
  // Independent mathematical check: the stored value still satisfies the polynomial.
  let re=coefficients[0],im=0;for(const c of coefficients.slice(1)){[re,im]=[re*actual.re-im*actual.im+c,re*actual.im+im*actual.re];}
  assert.ok(Math.hypot(re,im)<1e-10);
 }
});
test('Tải lại giữ đủ hai phần nghiệm và dạng chính xác phần thực; giá trị thực mới xóa phần ảo cũ',()=>{
 const e=solve('poly2',[1,3,5]);store(e,'A');const restored=engine();assert.equal(restored.restorePersistentState(e.exportPersistentState()),true);
 restored.setCalcMode('complex');const a=read(restored,'A');close(a.re,-1.5);close(a.im,Math.sqrt(11)/2);
 // Overwrite inside Equation itself, before any mode switch can clear the imaginary part.
 e.setEquationType('poly2');for(const v of [1,-3,2]){e.inputFunction(String(v));e.equals();}e.equals();
 store(e,'A');e.setCalcMode('complex');assert.deepEqual(plain(read(e,'A')),{re:2,im:0});
});
test('[ĐÃ XÁC NHẬN 2026-12-09] Rời Complex xóa phần ảo, giữ phần thực theo CASIO',()=>{
 const e=solve('poly2',[1,3,5]);store(e,'A');e.setCalcMode('complex');close(read(e,'A').im,Math.sqrt(11)/2);
 e.setCalcMode('calculate');assert.equal(calculate(e,'A').result,'-1.5');
 e.setCalcMode('complex');assert.deepEqual(plain(read(e,'A')),{re:-1.5,im:0});
});
test('Màn chữ/không có nghiệm không được ghi đè biến hoặc báo lưu thành công',()=>{
 const notices=[],e=engine({onEquationStored:n=>notices.push(n)});calculate(e,'7');store(e,'A');
 e.setCalcMode('equation');e.setEquationType('poly2');e.equals();store(e,'A');
 assert.equal(e.getVariables().A,7);assert.deepEqual(notices,[]);
});
