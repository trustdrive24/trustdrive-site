/* OLYMPUS −25% promo button + banner */
(function(){
  var T={
    uk:{upto:'до −25%',t:'Знижка на першу поїздку',s:'−10% за підписку + −15% за FG Wallet · Економ, Комфорт, Бізнес · до 31 грудня',b:'Умови →'},
    ru:{upto:'до −25%',t:'Скидка на первую поездку',s:'−10% за подписку + −15% за FG Wallet · Эконом, Комфорт, Бизнес · до 31 декабря',b:'Условия →'},
    pl:{upto:'do −25%',t:'Rabat na pierwszy przejazd',s:'−10% za subskrypcję + −15% za FG Wallet · Ekonomia, Komfort, Biznes · do 31 grudnia',b:'Warunki →'},
    en:{upto:'up to −25%',t:'Discount on your first ride',s:'−10% for following us + −15% for FG Wallet · Economy, Comfort, Business · until 31 Dec',b:'Terms →'}
  };
  function lang(){var l=(document.documentElement.lang||'uk').toLowerCase().slice(0,2);if(l==='ua')l='uk';return T[l]?l:'uk';}
  var css=document.createElement('style');css.textContent=
  '.promo-pill{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(180deg,#9a1d31,#6a0f20);color:#f6ece4;padding:9px 14px;border-radius:999px;font-size:13px;font-weight:600;white-space:nowrap;box-shadow:0 6px 18px -8px rgba(154,29,49,.9)}'+
  '.promo-pill b{font:600 16px/1 "Cormorant Garamond",serif;color:#efe4d8}'+
  '.promo-band{display:flex;align-items:center;gap:18px;margin-top:30px;max-width:520px;background:rgba(20,12,14,.78);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(205,191,179,.35);border-radius:16px;padding:14px 16px}'+
  '.promo-band .big{white-space:nowrap;font:500 34px/1 "Cormorant Garamond",serif;color:#efe4d8}'+
  '.promo-band .t{flex:1;min-width:0;font-size:13.5px;color:#d6d3cc;line-height:1.35}.promo-band .t b{display:block;color:#f3f1ec;font-size:15px}'+
  '.promo-band a{background:#1f9e57;color:#fff;border-radius:12px;padding:11px 14px;font-weight:600;font-size:13.5px;white-space:nowrap}'+
  '@media(max-width:700px){.promo-pill{display:none}.promo-band{flex-wrap:wrap;gap:10px 14px}.promo-band .big{font-size:30px}.promo-band .t{flex:1 1 160px}.promo-band a{flex:1 1 100%;text-align:center;padding:13px}}';
  function init(){
    document.head.appendChild(css);
    var pill=null, band=null, anchor=document.querySelector('#contact');
    if(anchor){band=document.createElement('div');band.className='wrap';band.style.cssText='margin:10px auto 0';
      var inner=document.createElement('div');inner.className='promo-band';inner.style.cssText='margin:0 auto;max-width:680px';band.appendChild(inner);
      anchor.parentNode.insertBefore(band,anchor);}
    function render(){var x=T[lang()];
      if(band)band.firstChild.innerHTML='<div class="big">'+x.upto+'</div><div class="t"><b>'+x.t+'</b>'+x.s+'</div><a href="/znyzhka/">'+x.b+'</a>';}
    render();
    new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
