(function(){
 var ua=navigator.userAgent||'';
 var inApp=/Instagram|FBAN|FBAV|FB_IAB|Barcelona|Threads|Line\/|TikTok|musical_ly/i.test(ua);
 var ios=/iPhone|iPad|iPod/i.test(ua);
 var L=(document.documentElement.lang||'pl').slice(0,2);
 var M={pl:['Otwórz w Safari','Instagram nie pozwala dodać karty do Wallet. Kliknij ••• w prawym górnym rogu → „Otwórz w przeglądarce”, a potem ponownie „Dodaj do Apple Wallet”.','Skopiuj link','Skopiowano ✓'],
  uk:['Відкрийте в Safari','Instagram не дозволяє додати картку у Wallet. Натисніть ••• у правому верхньому куті → «Відкрити в браузері», а потім знову «Додати в Apple Wallet».','Скопіювати посилання','Скопійовано ✓'],
  ru:['Откройте в Safari','Instagram не даёт добавить карту в Wallet. Нажмите ••• в правом верхнем углу → «Открыть в браузере», затем снова «Добавить в Apple Wallet».','Скопировать ссылку','Скопировано ✓'],
  en:['Open in Safari','Instagram can’t add cards to Wallet. Tap ••• in the top-right corner → “Open in browser”, then tap “Add to Apple Wallet” again.','Copy link','Copied ✓']};
 function show(){
  var t=M[(document.documentElement.lang||'pl').slice(0,2)]||M.pl;
  var d=document.createElement('div');
  d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.75);display:flex;align-items:flex-end;justify-content:center;padding:16px';
  d.innerHTML='<div style="background:#170b0e;border:1px solid rgba(205,191,179,.3);border-radius:18px;max-width:420px;width:100%;padding:20px;color:#efe4d8;font:15px Inter,system-ui,sans-serif;line-height:1.45">'+
   '<div style="font-weight:600;font-size:18px;margin-bottom:8px">'+t[0]+'</div><div style="opacity:.9">'+t[1]+'</div>'+
   '<div style="display:flex;gap:8px;margin-top:16px"><button id="wcp" style="flex:1;background:#7d1526;color:#fff;border:0;border-radius:12px;padding:12px;font:600 14px Inter">'+t[2]+'</button>'+
   '<button id="wcx" style="background:none;color:#cdbfb3;border:1px solid rgba(205,191,179,.3);border-radius:12px;padding:12px 16px;font:14px Inter">✕</button></div></div>';
  document.body.appendChild(d);
  d.querySelector('#wcx').onclick=function(){d.remove()};
  d.onclick=function(e){if(e.target===d)d.remove()};
  d.querySelector('#wcp').onclick=function(){var u='https://trustdrive.pl/olympus.pkpass';
   (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){d.querySelector('#wcp').textContent=t[3]}).catch(function(){prompt('',u)});};
 }
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href$=".pkpass"]'); if(!a) return;
  if(inApp){e.preventDefault(); show();}
 },true);
})();
