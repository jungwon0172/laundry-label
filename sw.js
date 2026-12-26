/* 인터넷 없이도 본 페이지를 다시 열 수 있게 해요 */
const C='label-cad0e4b8',V='?v=cad0e4b8',CORE=['/','/symbols.html','/closet.html','/stains.html','/assets/style.css'+V,'/assets/data.js'+V,'/assets/site.js'+V,'/assets/app.js'+V,'/assets/tools.js'+V,'/favicon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('label-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const put=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(u.pathname==='/index.html'?caches.match('/'):null)||new Response('<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>인터넷 연결 없음</title><p style="font:18px sans-serif;padding:40px 20px">인터넷에 연결되지 않아 이 페이지를 열 수 없어요. <a href="/">해독하기로 가기</a></p>',{headers:{'Content-Type':'text/html; charset=utf-8'}}))));
  else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(put)));
});
