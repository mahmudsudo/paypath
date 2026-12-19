import test from'node:test';import assert from'node:assert/strict';import{compareRoutes,formatMoney,NGN_ROUTES,GENERIC_ROUTES}from'../route-engine.js';
test('ranks routes by recipient net proceeds',()=>{const r=compareRoutes({amount:100000,routes:NGN_ROUTES});assert.equal(r.length,4);assert.ok(r[0].netDestination>=r[1].netDestination);assert.equal(r[0].name,'Direct bank transfer')});
test('applies FX after source-currency fees',()=>{const[r]=compareRoutes({amount:1000,fxRate:1500,routes:[{name:'x',rate:.01,fixed:10}]});assert.equal(r.processingFee,20);assert.equal(r.netSource,980);assert.equal(r.netDestination,1470000)});
test('applies Paystack local fee waiver and cap',()=>{const paystack=NGN_ROUTES.find(r=>r.id==='paystack');const small=compareRoutes({amount:2000,routes:[paystack]})[0];const large=compareRoutes({amount:250000,routes:[paystack]})[0];assert.equal(small.processingFee,30);assert.equal(large.processingFee,2000)});
test('applies Flutterwave VAT to the published collection fee',()=>{const flutterwave=NGN_ROUTES.find(r=>r.id==='flutterwave');const row=compareRoutes({amount:10000,routes:[flutterwave]})[0];assert.equal(row.baseFee,200);assert.equal(row.vat,15);assert.equal(row.processingFee,215)});
test('rejects zero amounts and invalid FX',()=>{assert.throws(()=>compareRoutes({amount:0}),/greater than zero/);assert.throws(()=>compareRoutes({amount:10,fxRate:-1}),/Exchange rate/)});
test('rejects impossible fee assumptions',()=>assert.throws(()=>compareRoutes({amount:100,routes:[{name:'bad',rate:1.2,fixed:0}]}),/Invalid fee/));
test('uses generic scenarios outside NGN',()=>assert.equal(GENERIC_ROUTES.length,4));
test('formats NGN',()=>assert.match(formatMoney(1234,'NGN'),/1,234/));
