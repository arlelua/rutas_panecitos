(()=>{'use strict';
const id='G-X2K7VQR7MR', key='donfer-analytics-consent-v1', disable='ga-disable-'+id;
const cat={rosca:'roscas',baguette:'baguettes'}[document.body.dataset.cat];
if(!cat)return;
const section=document.getElementById('df-analytics-choice'), preference=document.getElementById('df-analytics-preferences');
const accept=document.getElementById('df-analytics-accept'), decline=document.getElementById('df-analytics-decline');
let choice=null, started=false;
try{choice=localStorage.getItem(key)}catch{}
window[disable]=true;
function start(){
 if(started||choice!=='yes')return;
 started=true;window[disable]=false;
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
 window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 window.gtag('js',new Date());
 let ref='';try{if(document.referrer)ref=new URL(document.referrer).origin}catch{}
 window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'donfer',cookie_path:'/rutas_panecitos/',cookie_domain:'none',page_location:location.origin+location.pathname,page_referrer:ref,catalogo:cat});
 document.head.appendChild(tag);
}
function update(value){
 choice=value;try{localStorage.setItem(key,value)}catch{}
 if(value==='yes'){window[disable]=false;if(started&&typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'granted'});else start()}
 else {window[disable]=true;if(started&&typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'denied'});try{for(const cookie of document.cookie.split(';')){const name=cookie.split('=')[0].trim();if(/^donfer(?:_ga|_gid|_gat)/i.test(name))document.cookie=name+'=; Max-Age=0; Path=/rutas_panecitos/; SameSite=Lax; Secure'}}catch{}}
 section.hidden=true;
}
accept.addEventListener('click',()=>update('yes'));decline.addEventListener('click',()=>update('no'));
preference.addEventListener('click',()=>{section.hidden=false;section.scrollIntoView({block:'nearest'});accept.focus()});
window.addEventListener('storage',e=>{if(e.key===key&&['yes','no'].includes(e.newValue)){choice=e.newValue;window[disable]=choice!=='yes';section.hidden=true;if(choice==='yes'&&!started)start();else if(started&&typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:choice==='yes'?'granted':'denied'})}});
section.hidden=choice==='yes'||choice==='no';
if(choice==='yes')start();
window.DONFER_ANALYTICS={recordOrder:pickup=>{if(choice!=='yes'||!started||window[disable]||typeof window.gtag!=='function')return;const branch={'527551715452':'portales','527551303928':'mercado'}[pickup];if(!branch)return;window.gtag('event','whatsapp_pedido_click',{catalogo:cat,sucursal:branch,transport_type:'beacon'});}};
})();