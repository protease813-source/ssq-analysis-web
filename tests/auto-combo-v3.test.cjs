const test=require('node:test'),assert=require('node:assert/strict'),A=require('../scripts/auto-combo-v3.js');
test('双色球预算自动适配与计算',()=>{const p=A.best('ssq',50);assert.ok(p.cost<=50);assert.equal(A.estimate('ssq',7,2).count,14);assert.equal(A.estimate('ssq',7,2).cost,28)});
test('大乐透追加费用及预算',()=>{assert.equal(A.estimate('dlt',6,3).count,18);assert.equal(A.estimate('dlt',6,3,true).cost,54);assert.ok(A.best('dlt',50,true).cost<=50)});
test('拒绝非法预算与选号尺寸',()=>{for(const x of ['','-1','2.123','abc'])assert.throws(()=>A.budget(x));assert.throws(()=>A.best('dlt',1));assert.throws(()=>A.estimate('ssq',5,2));});
test('随机复式不重复且长度正确',()=>{const t=A.generate('ssq',{a:7,b:2},'random',[],30,()=>0.23);assert.equal(t.aNumbers.length,7);assert.equal(t.bNumbers.length,2);assert.equal(new Set(t.aNumbers).size,7);assert.equal(new Set(t.bNumbers).size,2)});
test('多周期策略与数据格式',()=>{const rows=[{issue:'2026001',date:'2026-01-01',red:[1,2,3,4,5,6],blue:1},{issue:'2026002',date:'2026-01-03',red:[1,2,3,4,5,7],blue:2}];const t=A.generate('ssq',{a:7,b:2},'combined',rows,1,()=>0.15);assert.equal(t.periods,1);assert.equal(t.aNumbers.length,7);assert.throws(()=>A.generate('ssq',{a:7,b:2},'hot',[],30));});
