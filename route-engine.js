export const DEFAULT_ROUTES = [
 {id:'bank',name:'Bank transfer',kind:'Bank',rate:.015,fixed:25,settlement:'Same day–1 business day'},
 {id:'card',name:'Card checkout',kind:'Card',rate:.029,fixed:100,settlement:'Instant–1 business day'},
 {id:'wallet',name:'Digital wallet',kind:'Wallet',rate:.02,fixed:50,settlement:'Usually instant'},
 {id:'stable',name:'Stablecoin rail',kind:'Digital asset',rate:.008,fixed:150,settlement:'Minutes after confirmations'}
];
export function compareRoutes({amount,fxRate=1,routes=DEFAULT_ROUTES}){
 const gross=Number(amount),fx=Number(fxRate);
 if(!Number.isFinite(gross)||gross<=0)throw new Error('Enter an amount greater than zero.');
 if(!Number.isFinite(fx)||fx<=0)throw new Error('Exchange rate must be greater than zero.');
 return routes.map(route=>{
  const rate=Number(route.rate),fixed=Number(route.fixed);
  if(!Number.isFinite(rate)||rate<0||rate>=1||!Number.isFinite(fixed)||fixed<0)throw new Error(`Invalid fee assumptions for ${route.name}.`);
  const fee=gross*rate+fixed,net=Math.max(0,gross-fee);
  return {...route,gross,processingFee:fee,netSource:net,netDestination:net*fx,effectiveFeePercent:fee/gross*100};
 }).sort((a,b)=>b.netDestination-a.netDestination);
}
export function formatMoney(value,currency='NGN',locale='en-NG'){
 return new Intl.NumberFormat(locale,{style:'currency',currency,maximumFractionDigits:2}).format(value);
}
