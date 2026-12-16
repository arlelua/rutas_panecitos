(()=>{const book=document.querySelector('#book');if(!book)return;
const baguette=document.body.dataset.orderType==='baguette';
const products=baguette?[
['Baguette natural (grande)','Plain baguette (large)'],['Baguette de ajo (grande)','Garlic baguette (large)'],['Baguette de hierbas finas (grande)','Fine herbs baguette (large)'],['Baguette de parmesano (grande)','Parmesan baguette (large)']
]:[['Rosca de Reyes tradicional mini','Traditional mini Rosca de Reyes'],['Rosca de Reyes tradicional chica','Traditional small Rosca de Reyes'],['Rosca de Reyes tradicional mediana','Traditional medium Rosca de Reyes'],['Rosca de Reyes tradicional grande','Traditional large Rosca de Reyes'],['Rosca de Reyes rellena mediana','Filled medium Rosca de Reyes']];
const qty=products.map(()=>0);let branch='527551715452';
const english=()=>document.body.dataset.lang==='en';
const count=()=>qty.reduce((x,y)=>x+y,0);
const clamp=x=>Math.min(99,Math.max(0,Math.floor(Number(x)||0)));
const money=n=>'$'+n.toLocaleString('es-MX')+' MXN';
function message(phone){const en=english(),loc=phone==='527551303928'?'Mercado':'Plaza Los Portales',total=count();
if(!total)return en?'Hello Panecitos Don Fer! I would like information about '+(baguette?'artisan baguettes':'Roscas de Reyes')+' at your '+loc+' location.':'¡Hola, Panecitos Don Fer! Quisiera información sobre '+(baguette?'sus baguettes artesanales':'sus roscas de Reyes')+' en la sucursal '+loc+'.';
const lines=products.map((p,i)=>qty[i]?'- '+qty[i]+' × '+p[en?1:0]:'').filter(Boolean);
return [en?'Hello, Panecitos Don Fer! I would like to request this order:':'¡Hola, Panecitos Don Fer! Quisiera solicitar el siguiente pedido:', '',...lines,'', (en?'Total pieces: ':'Total de piezas: ')+total,...(baguette?[(en?'Estimated total: ':'Importe estimado: ')+money(total*35)+' ('+(en?'$35 MXN each':'$35 MXN por pieza')+')']:[]),(en?'Pickup location: ':'Sucursal para recoger: ')+loc,'',en?'Could you please confirm availability, final price'+(!baguette?', filling (if applicable)':'')+' and pickup date/time? Thank you!':'¿Me confirman disponibilidad, precio final'+(!baguette?', relleno (si aplica)':'')+' y fecha/hora de entrega? ¡Gracias!'].join('\n')}
const url=phone=>'https://wa.me/'+phone+'?text='+encodeURIComponent(message(phone));
function refresh(){const page=book.querySelector('.cart-page');if(page){page.querySelectorAll('[data-qty]').forEach(el=>{const i=+el.dataset.qty;if(document.activeElement!==el)el.value=qty[i]});page.querySelectorAll('[data-step]').forEach(el=>{const n=qty[+el.dataset.index];el.disabled=+el.dataset.step<0?n===0:n>=99});const total=count(),en=english();const summary=page.querySelector('.cart-total');let text=(en?'Pieces: ':'Piezas: ')+total+(document.body.dataset.lang==='both'?' / Pieces: '+total:'')+(baguette?' · '+money(total*35):'');if(summary.textContent!==text)summary.textContent=text;page.querySelector('.cart-branch').value=branch;page.querySelector('[data-send]').disabled=total===0;}
document.querySelectorAll('a[href*="wa.me/"]').forEach(a=>{const phone=a.href.match(/wa\.me\/(527551(?:715452|303928))/)?.[1];if(phone)a.href=url(phone)})}
book.addEventListener('click',e=>{const step=e.target.closest('[data-step]');if(step){const i=+step.dataset.index;qty[i]=clamp(qty[i]+Number(step.dataset.step));const input=book.querySelector('[data-qty="'+i+'"]');if(input)input.value=qty[i];refresh();return}if(e.target.closest('[data-send]')&&count())location.href=url(branch)});
book.addEventListener('input',e=>{if(e.target.matches('[data-qty]')){const i=+e.target.dataset.qty;qty[i]=clamp(e.target.value);if(Number(e.target.value)>99||Number(e.target.value)<0)e.target.value=qty[i];refresh()}});
book.addEventListener('change',e=>{if(e.target.matches('[data-qty]')){const i=+e.target.dataset.qty;e.target.value=qty[i];refresh()}else if(e.target.matches('.cart-branch')){branch=e.target.value;refresh()}});
document.querySelectorAll('[data-language],#prev,#next,#dots button,#quick').forEach(el=>el.addEventListener('click',refresh));new MutationObserver(refresh).observe(book,{childList:true});refresh();
})();