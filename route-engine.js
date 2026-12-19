export const NGN_ROUTES = [
 {id:'paystack',name:'Paystack local collection',kind:'Provider',rate:.015,fixed:100,cap:2000,waiveFixedBelow:2500,settlement:'Next business day',feeNote:'₦100 waived below ₦2,500 · fee cap ₦2,000',sourceUrl:'https://paystack.com/pricing'},
 {id:'flutterwave',name:'Flutterwave local collection',kind:'Provider',rate:.02,fixed:0,vatRate:.075,settlement:'Next day for local payments',feeNote:'2% collection fee + 7.5% VAT on the fee',sourceUrl:'https://www.flutterwave.com/ng/pricing'},
 {id:'bank',name:'Direct bank transfer',kind:'Bank',rate:0,fixed:0,settlement:'Depends on sending bank',feeNote:'No recipient-side fee assumed; verify sender-bank charges'},
 {id:'custom',name:'Other provider (custom quote)',kind:'Custom',rate:.02,fixed:50,settlement:'Provider dependent',feeNote:'Illustrative starting point — edit to match your quote'}
];
export const GENERIC_ROUTES = [
 {id:'bank',name:'Bank transfer (custom quote)',kind:'Bank',rate:.015,fixed:25,settlement:'Same day–1 business day',feeNote:'Illustrative; replace with provider quote'},
 {id:'card',name:'Card checkout (custom quote)',kind:'Card',rate:.029,fixed:100,settlement:'Instant–1 business day',feeNote:'Illustrative; replace with provider quote'},
 {id:'wallet',name:'Digital wallet (custom quote)',kind:'Wallet',rate:.02,fixed:50,settlement:'Usually instant',feeNote:'Illustrative; replace with provider quote'},
 {id:'stable',name:'Stablecoin rail (custom quote)',kind:'Digital asset',rate:.008,fixed:150,settlement:'Minutes after confirmations',feeNote:'Illustrative; include network and conversion costs'}
];
export const DEFAULT_ROUTES = NGN_ROUTES;

export function compareRoutes({amount,fxRate=1,routes=DEFAULT_ROUTES}){
 const gross=Number(amount),fx=Number(fxRate);
 if(!Number.isFinite(gross)||gross<=0)throw new Error('Enter an amount greater than zero.');
 if(!Number.isFinite(fx)||fx<=0)throw new Error('Exchange rate must be greater than zero.');
 return routes.map(route=>{
  const rate=Number(route.rate),fixed=Number(route.fixed),vatRate=Number(route.vatRate||0);
  if(!Number.isFinite(rate)||rate<0||rate>=1||!Number.isFinite(fixed)||fixed<0||!Number.isFinite(vatRate)||vatRate<0||vatRate>1)throw new Error(`Invalid fee assumptions for ${route.name}.`);
  const appliedFixed=gross<(route.waiveFixedBelow??-1)?0:fixed;
  const uncappedFee=gross*rate+appliedFixed;
  const cap=route.cap==null?Infinity:Number(route.cap);
  if(cap<0)throw new Error(`Invalid fee cap for ${route.name}.`);
  const baseFee=Math.min(uncappedFee,cap);
  const vat=baseFee*vatRate;
  const fee=baseFee+vat,net=Math.max(0,gross-fee);
  return {...route,gross,percentageFee:gross*rate,fixedFee:appliedFixed,baseFee,vat,processingFee:fee,netSource:net,netDestination:net*fx,effectiveFeePercent:fee/gross*100};
 }).sort((a,b)=>b.netDestination-a.netDestination);
}
export function formatMoney(value,currency='NGN',locale='en-NG'){
 return new Intl.NumberFormat(locale,{style:'currency',currency,maximumFractionDigits:2}).format(value);
}
