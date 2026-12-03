/* Banner de cookies y analítica con consentimiento (RGPD / LSSI) */
(function(){
  var KEY='fs_consent_v1', D=window.FS_DATOS||{};
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
  function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
  function loadGA(){
    if(!D.ga4||window.__gaLoaded)return; window.__gaLoaded=true;
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(D.ga4);document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',D.ga4,{anonymize_ip:true});
  }
  var css='.ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:150;max-width:520px;background:#F7F1E6;color:#16201A;border-radius:22px;padding:22px 22px 18px;box-shadow:0 30px 80px -20px rgba(0,0,0,.55);font:14.5px/1.55 Manrope,system-ui,sans-serif}'+
  '.ck h2{font:500 24px/1.1 "Cormorant Garamond",Georgia,serif;margin:0 0 8px}.ck p{margin:0 0 14px;color:#4f564d}.ck a{color:#16201A}'+
  '.ck .b{display:flex;flex-wrap:wrap;gap:8px}.ck button{min-height:44px;padding:0 18px;border-radius:99px;border:1px solid rgba(22,32,26,.3);background:transparent;color:#16201A;font:600 14px Manrope,system-ui,sans-serif;cursor:pointer}'+
  '.ck button.p{background:#0F1D15;border-color:#0F1D15;color:#F7F1E6}.ck label{display:flex;gap:10px;align-items:flex-start;margin:6px 0;font-size:13.5px}.ck input{width:18px;height:18px;margin-top:2px;accent-color:#0F1D15}.ck .cfg{display:none;margin:0 0 14px;padding:12px 14px;border-radius:14px;background:rgba(22,32,26,.05)}.ck.open .cfg{display:block}'+
  '@media(min-width:700px){.ck{left:auto;right:24px;bottom:24px}}';
  function ui(force){
    var cur=read(); if(cur&&!force)return;
    var old=document.querySelector('.ck');if(old)old.remove();
    if(!document.getElementById('ckcss')){var st=document.createElement('style');st.id='ckcss';st.textContent=css;document.head.appendChild(st)}
    var base=(location.pathname.indexOf('/legal/')>-1)?'':'legal/';
    var d=document.createElement('div');d.className='ck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Preferencias de cookies');
    d.innerHTML='<h2>Tu privacidad</h2><p>Usamos cookies técnicas necesarias y, solo si aceptas, cookies de analítica para saber cómo se usa la web. Más información en la <a href="'+base+'cookies.html">política de cookies</a>.</p>'+
     '<div class="cfg"><label><input type="checkbox" checked disabled> Necesarias (siempre activas)</label><label><input type="checkbox" id="ckA"'+(cur&&cur.analytics?' checked':'')+'> Analítica (Google Analytics)</label></div>'+
     '<div class="b"><button class="p" data-a="all">Aceptar</button><button data-a="none">Rechazar</button><button data-a="cfg">Configurar</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;
      if(a==='cfg'){if(d.classList.contains('open')){a='save'}else{d.classList.add('open');b.textContent='Guardar';return}}
      var an=a==='all'?true:a==='none'?false:!!d.querySelector('#ckA').checked;
      save({analytics:an,fecha:new Date().toISOString()});d.remove();if(an)loadGA();});
    setTimeout(function(){var f=d.querySelector('button');if(f&&force)f.focus()},50);
  }
  window.FSCookies={open:function(){ui(true)}};
  function start(){var c=read();if(c&&c.analytics)loadGA();ui(false);
    document.addEventListener('click',function(e){var a=e.target.closest('[data-cookies]');if(a){e.preventDefault();ui(true)}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
