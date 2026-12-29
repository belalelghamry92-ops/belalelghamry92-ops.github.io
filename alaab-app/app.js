(function(){
  var frame=document.getElementById('game');
  var load=document.getElementById('load');
  function showLoad(on){ if(load) load.hidden=!on; }
  function withBase(html,path){
    if(path && path.charAt(0)==='/') return html.replace(/<head(\s[^>]*)?>/i,function(m){return m+'<base href="'+path+'">';});
    return html;
  }
  function openGame(path){
    document.body.classList.add('playing');
    frame.removeAttribute('srcdoc');
    showLoad(true);
    function fromCache(){
      if(!('caches' in window))return Promise.reject();
      return caches.match(path).then(function(hit){
        if(!hit)throw new Error('miss');
        return hit.text().then(function(t){frame.srcdoc=withBase(t,path);});
      });
    }
    function fromNet(){
      return fetch(path,{cache:'no-store'}).then(function(r){
        if(!r||!r.ok)throw new Error('bad');
        return r.clone().text().then(function(t){frame.srcdoc=withBase(t,path);});
      });
    }
    var online=navigator.onLine!==false;
    (online?fromNet().catch(fromCache):fromCache().catch(fromNet))
      .catch(function(){frame.src=path;});
  }
  function closeGame(){
    document.body.classList.remove('playing');
    frame.removeAttribute('srcdoc');
    frame.removeAttribute('src');
    showLoad(false);
  }
  frame.addEventListener('load',function(){showLoad(false);});
  function route(){
    var h=location.hash;
    if(h==='#mona')openGame('/alaab/');
    else if(h==='#mona-ucmas')openGame('/mona/');
    else if(h==='#bayan')openGame('/bayan/');
    else if(h==='#bayan-run')openGame('/bayan-run/');
    else if(h==='#quiz')openGame('quiz.html');
    else closeGame();
  }
  Array.prototype.forEach.call(document.querySelectorAll('a.card'),function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      history.pushState({g:a.getAttribute('href')},'',a.getAttribute('href'));
      route();
    });
  });
  window.addEventListener('popstate',route);
  route();
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){});}
  var btn=document.getElementById('install'),def=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();def=e;btn.hidden=false;});
  btn.addEventListener('click',function(){if(!def)return;def.prompt();def=null;btn.hidden=true;});
  window.addEventListener('appinstalled',function(){btn.hidden=true;});
  var net=document.getElementById('net');
  function upd(){var off=!navigator.onLine;net.textContent=off?'شغّال من غير نت ✓':'';net.classList.toggle('on',off);}
  window.addEventListener('online',upd);window.addEventListener('offline',upd);upd();
})();
