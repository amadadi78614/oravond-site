// Counts a page visit. No cookies, no names, no IP addresses stored.
(function(){
  if(!/(^|\.)oravond\.com$/.test(location.hostname)||navigator.webdriver||navigator.doNotTrack==='1')return;
  var ref='',src='';
  try{if(document.referrer){var h=new URL(document.referrer).hostname.replace(/^www\./,'');if(!/oravond\.com$/.test(h))ref=h}}catch(e){}
  try{src=new URLSearchParams(location.search).get('utm_source')||''}catch(e){}
  fetch('https://sbujzjjvhfuywbjziycy.supabase.co/rest/v1/rpc/oravond_hit',{method:'POST',keepalive:true,
    headers:{'Content-Type':'application/json',apikey:'sb_publishable_MD2G_bL93sG8lLEMWzzbhw_5U7GHFmx'},
    body:JSON.stringify({p_path:location.pathname,p_ref:ref,p_src:src,p_phone:innerWidth<821})}).catch(function(){});
})();
