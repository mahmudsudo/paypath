import{NGN_ROUTES,GENERIC_ROUTES,compareRoutes,formatMoney}from'./route-engine.js';
const $=id=>document.getElementById(id),amount=$('amount'),source=$('source-currency'),destination=$('destination'),fx=$('fx-rate');
let routes=(source.value==='NGN'?NGN_ROUTES:GENERIC_ROUTES).map(r=>({...r}));
const symbols={NGN:'₦',USD:'$',GBP:'£',EUR:'€'},locales={NGN:'en-NG',USD:'en-US',GBP:'en-GB',EUR:'de-DE'};
function assumptions(){
 $('assumption-list').innerHTML=routes.map(r=>`<div class="assumption"><strong>${r.name}</strong><div class="assumption-note">${r.feeNote||'Editable fee assumption'}</div>${r.sourceUrl?'<a class="source-link" href="'+r.sourceUrl+'" target="_blank" rel="noreferrer">Official pricing ↗</a>':''}<label for="fee-rate-${r.id}">Variable fee (%)</label><input id="fee-rate-${r.id}" type="number" min="0" max="99.9" step=".1" value="${(r.rate*100).toFixed(1)}" data-id="${r.id}" data-field="rate"><label for="fee-fixed-${r.id}">Fixed fee (${source.value})</label><input id="fee-fixed-${r.id}" type="number" min="0" step="1" value="${r.fixed}" data-id="${r.id}" data-field="fixed"></div>`).join('');
 $('assumption-list').querySelectorAll('input').forEach(el=>el.addEventListener('change',e=>{const t=e.target,r=routes.find(x=>x.id===t.dataset.id),v=Number(t.value);if(!Number.isFinite(v)||v<0||(t.dataset.field==='rate'&&v>=100)){t.value=t.dataset.field==='rate'?r.rate*100:r.fixed;return}r[t.dataset.field]=t.dataset.field==='rate'?v/100:v;render()}));
}
function render(){
 try{const rows=compareRoutes({amount:amount.value,fxRate:fx.value,routes}),best=rows[0],cur=destination.value;
 $('best-name').textContent=best.name;$('best-detail').textContent=`Estimated ${best.effectiveFeePercent.toFixed(2)}% total fee · ${best.settlement}`;$('best-net').textContent=formatMoney(best.netDestination,cur,locales[cur]);
 $('route-list').innerHTML=rows.map((r,i)=>`<article class="route ${i===0?'best':''}"><div class="route-top"><span class="route-name">${r.name}</span><span class="route-badge">${i===0?'BEST NET':r.kind}</span></div><div class="route-net">${formatMoney(r.netDestination,cur,locales[cur])}</div><div class="route-meta"><span>Fee <b>${formatMoney(r.processingFee,source.value,locales[source.value])}</b></span><span>Effective <b>${r.effectiveFeePercent.toFixed(2)}%</b></span><span>${r.settlement}</span></div></article>`).join('');
 }catch(e){$('best-name').textContent='Check your inputs';$('best-detail').textContent=e.message;$('best-net').textContent='—';$('route-list').innerHTML=''}
}
$('compare-form').addEventListener('submit',e=>{e.preventDefault();render()});
source.addEventListener('change',()=>{$('source-symbol').textContent=symbols[source.value];routes=(source.value==='NGN'?NGN_ROUTES:GENERIC_ROUTES).map(r=>({...r}));assumptions();render()});
[destination,amount,fx].forEach(el=>el.addEventListener('change',render));
assumptions();render();
