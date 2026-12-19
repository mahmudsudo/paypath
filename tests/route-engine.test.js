import test from'node:test';import assert from'node:assert/strict';import{compareRoutes,formatMoney}from'../route-engine.js';
test('ranks by net destination amount',()=>{const r=compareRoutes({amount:100000});assert.equal(r.length,4);assert.ok(r[0].netDestination>=r[1].netDestination);assert.equal(r[0].name,'Stablecoin rail')});
test('applies FX after source fees',()=>{const[r]=compareRoutes({amount:1000,fxRate:1500,routes:[{name:'x',rate:.01,fixed:10}]});assert.equal(r.processingFee,20);assert.equal(r.netSource,980);assert.equal(r.netDestination,1470000)});
test('rejects zero amounts and invalid FX',()=>{assert.throws(()=>compareRoutes({amount:0}),/greater than zero/);assert.throws(()=>compareRoutes({amount:10,fxRate:-1}),/Exchange rate/)});
test('rejects invalid fee assumptions',()=>assert.throws(()=>compareRoutes({amount:100,routes:[{name:'bad',rate:1.2,fixed:0}]}),/Invalid fee/));
test('formats NGN',()=>assert.match(formatMoney(1234,'NGN'),/1,234/));
