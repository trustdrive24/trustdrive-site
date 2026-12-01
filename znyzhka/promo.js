/* OLYMPUS −25% promo button + banner */
(function(){
  var T={
    uk:{pill:'Знижка',t:'Знижка на першу поїздку',s:'і −10% на всі наступні · до 31 грудня',b:'Отримати →'},
    ru:{pill:'Скидка',t:'Скидка на первую поездку',s:'и −10% на все следующие · до 31 декабря',b:'Получить →'},
    pl:{pill:'Rabat',t:'Rabat na pierwszy przejazd',s:'i −10% na kolejne · do 31 grudnia',b:'Odbierz →'},
    en:{pill:'Discount',t:'Discount on your first ride',s:'and −10% on every next one · until 31 Dec',b:'Get it →'}
  };
  function lang(){var l=(document.documentElement.lang||'uk').toLowerCase().slice(0,2);if(l==='ua')l='uk';return T[l]?l:'uk';}
  var css=document.createElement('style');css.textContent=
  '.promo-pill{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(180deg,#9a1d31,#6a0f20);color:#f6ece4;padding:9px 14px;border-radius:999px;font-size:13px;font-weight:600;white-space:nowrap;box-shadow:0 6px 18px -8px rgba(154,29,49,.9)}'+
  '.promo-pill b{font:600 16px/1 "Cormorant Garamond",serif;color:#efe4d8}'+
  '.promo-band{display:flex;align-items:center;gap:18px;margin-top:30px;max-width:520px;background:rgba(20,12,14,.78);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(205,191,179,.35);border-radius:16px;padding:14px 16px}'+
  '.promo-band .big{font:500 44px/1 "Cormorant Garamond",serif;color:#efe4d8}'+
  '.promo-band .t{flex:1;min-width:0;font-size:13.5px;color:#d6d3cc;line-height:1.35}.promo-band .t b{display:block;color:#f3f1ec;font-size:15px}'+
  '.promo-band a{background:#1f9e57;color:#fff;border-radius:12px;padding:11px 14px;font-weight:600;font-size:13.5px;white-space:nowrap}'+
  '@media(max-width:700px){.promo-pill{display:none}.promo-band{flex-wrap:wrap;gap:10px 14px}.promo-band .big{font-size:40px}.promo-band .t{flex:1 1 160px}.promo-band a{flex:1 1 100%;text-align:center;padding:13px}}';
  function init(){
    document.head.appendChild(css);
    var call=document.querySelector('.call'), pill, band;
    if(call){pill=document.createElement('a');pill.className='promo-pill';pill.href='/znyzhka/';call.parentNode.insertBefore(pill,call);}
    var ticks=document.querySelector('.hero .ticks');
    if(ticks){band=document.createElement('div');band.className='promo-band';ticks.parentNode.insertBefore(band,ticks.nextSibling);}
    function render(){var x=T[lang()];
      if(pill)pill.innerHTML='<b>−25%</b> '+x.pill;
      if(band)band.innerHTML='<div class="big">−25%</div><div class="t"><b>'+x.t+'</b>'+x.s+'</div><a href="/znyzhka/">'+x.b+'</a>';}
    render();
    new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
