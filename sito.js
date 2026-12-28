
  (function(){
    var KEY='cookie_consent_v2', SIX_MONTHS=182*24*60*60*1000;
    var banner=document.getElementById('cookie-banner');
    var mapEl=document.getElementById('mappa'), box=document.getElementById('map-box');
    function read(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&Date.now()-v.t<SIX_MONTHS)return v;}catch(e){}return null;}
    function save(c){try{localStorage.setItem(KEY,JSON.stringify({maps:c,t:Date.now()}));}catch(e){}}
    function showMap(){
      if(!mapEl||box.classList.contains('loaded'))return;
      box.innerHTML='<iframe title="Mappa dello studio: Via Ludovico di Savoia 12, Roma" referrerpolicy="no-referrer-when-downgrade" src="'+mapEl.getAttribute('data-src')+'"></iframe>';
      box.className='map-box loaded';
    }
    function hideMap(){
      if(!mapEl)return;
      box.className='map-box';
      box.innerHTML='<p>La mappa è un contenuto di Google e viene mostrata solo con il tuo consenso ai cookie di terze parti.</p><button type="button" class="btn" id="map-consent">Consenti e mostra la mappa</button>';
      document.getElementById('map-consent').addEventListener('click',function(){save(true);showMap();if(window.cookieTracking)window.cookieTracking.grant();banner.classList.remove('show');});
    }
    // Widget prenotazioni MioDottore: caricato solo su richiesta o con consenso ai contenuti di terze parti
    var bBox=document.getElementById('booking-box');
    function showBooking(){
      if(!bBox||bBox.classList.contains('loaded'))return;
      bBox.className='booking-box loaded';
      bBox.innerHTML='<a id="zl-url" class="zl-url" href="https://www.miodottore.it/profilo/valentina-coletta2" rel="nofollow" data-zlw-doctor="valentina-coletta2" data-zlw-type="big_with_calendar" data-zlw-opinion="false" data-zlw-hide-branding="true" data-zlw-saas-only="true" data-zlw-a11y-title="Widget di prenotazione visite mediche">Prenota una visita</a>';
      if(!document.getElementById('zl-widget-s')){var js=document.createElement('script');js.id='zl-widget-s';js.src='https://platform.docplanner.com/js/widget.js';document.body.appendChild(js);}
    }
    // Segnale per Google Ads: una sola volta per visita, solo su interazione reale con la prenotazione
    var bSent=false;
    function bookingSignal(src){if(bSent)return;bSent=true;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'booking_interaction',booking_source:src});}
    var bl=document.getElementById('booking-load');
    if(bl)bl.addEventListener('click',function(){bookingSignal('mostra_calendario');showBooking();});
    if(bBox)bBox.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.alt-link');if(a)bookingSignal('link_miodottore');});
    // clic dentro il calendario (iframe): la finestra perde il focus a favore dell'iframe
    window.addEventListener('blur',function(){setTimeout(function(){var el=document.activeElement;if(el&&el.tagName==='IFRAME'&&bBox&&bBox.contains(el))bookingSignal('calendario');},0);});
    function decide(ok){var prev=read();save(ok);banner.classList.remove('show');if(ok){showMap();showBooking();if(window.cookieTracking)window.cookieTracking.grant();}else{hideMap();if(prev&&prev.maps&&window.cookieTracking)window.cookieTracking.revoke();}}
    document.getElementById('cb-accept').addEventListener('click',function(){decide(true);});
    document.getElementById('cb-refuse').addEventListener('click',function(){decide(false);});
    document.getElementById('cb-close').addEventListener('click',function(){decide(false);});
    document.getElementById('cb-open').addEventListener('click',function(){banner.classList.add('show');});
    var mc=document.getElementById('map-consent');
    if(mc)mc.addEventListener('click',function(){save(true);showMap();if(window.cookieTracking)window.cookieTracking.grant();banner.classList.remove('show');});
    var c=read();
    if(c===null){banner.classList.add('show');}
    else if(c.maps){showMap();showBooking();}
  })();
  (function(){
    var r=document.getElementById('ritratto');
    if(r){['contextmenu','dragstart','selectstart'].forEach(function(e){r.addEventListener(e,function(ev){ev.preventDefault();});});}
  })();
