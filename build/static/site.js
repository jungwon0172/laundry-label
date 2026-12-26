/* 모든 페이지 공통: 광고 동의, 화면 설정, 용어 풀이, 타이머, 라벨 계산 */
(function(){
var S={get:function(k,d){try{var v=localStorage.getItem('label.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem('label.'+k,JSON.stringify(v));return true}catch(e){return false}}};
var R=document.body.dataset.root||'',LD=window.LD,html=document.documentElement;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(t){var e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.appendChild(e);setTimeout(function(){e.remove()},2600)}
/* ---- 광고와 쿠키 ---- */
var CK='labeldecoder_cookie_consent',consent=null;try{consent=localStorage.getItem(CK)}catch(e){}
function loadAds(){
  if(!('ads' in document.body.dataset)||consent==='declined'||document.getElementById('adsjs'))return;
  window.adsbygoogle=window.adsbygoogle||[];
  if(consent!=='accepted')window.adsbygoogle.requestNonPersonalizedAds=1;
  var s=document.createElement('script');s.id='adsjs';s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2557338953436433';document.head.appendChild(s);
}
function banner(){
  var e=document.createElement('div');e.id='cookieBanner';e.setAttribute('role','region');e.setAttribute('aria-label','쿠키 안내');
  e.innerHTML='<span>광고에 쿠키를 써요. <a href="'+R+'privacy.html">자세히</a></span><button type="button" data-v="declined">거부</button><button type="button" data-v="accepted">동의</button>';
  document.body.appendChild(e);document.body.classList.add('has-cookie');
  e.addEventListener('click',function(x){var v=x.target.dataset.v;if(!v)return;try{localStorage.setItem(CK,v)}catch(_){}
    var had=document.getElementById('adsjs');consent=v;e.remove();document.body.classList.remove('has-cookie');if(v==='declined'&&had)location.reload();else loadAds()});
}
if(!consent)banner();loadAds();
var cr=document.getElementById('cookieReset');if(cr)cr.onclick=function(){try{localStorage.removeItem(CK)}catch(e){}location.reload()};
/* ---- 화면 ---- */
var tb=document.getElementById('themeBtn'),bb=document.getElementById('bigBtn');
tb.onclick=function(){var t=html.dataset.theme==='dark'?'light':'dark';html.dataset.theme=t;try{localStorage.setItem('label.theme',t)}catch(e){}};
bb.setAttribute('aria-pressed',!!html.dataset.big);
bb.onclick=function(){if(html.dataset.big){delete html.dataset.big;try{localStorage.removeItem('label.big')}catch(e){}}else{html.dataset.big=1;try{localStorage.setItem('label.big','1')}catch(e){}}bb.setAttribute('aria-pressed',!!html.dataset.big)};
/* ---- 용어 풀이 ---- */
document.addEventListener('click',function(e){
  var g=e.target.closest('.gl'),old=document.getElementById('glpop');if(old)old.remove();
  if(!g||(old&&old.dataset.t===g.dataset.t))return;
  var p=document.createElement('span');p.id='glpop';p.dataset.t=g.dataset.t;p.setAttribute('role','status');p.innerHTML='<b>'+esc(g.dataset.t)+'</b> '+esc(LD.gloss[g.dataset.t]);
  g.insertAdjacentElement('afterend',p);
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var p=document.getElementById('glpop');if(p)p.remove()}});
/* ---- 타이머 ---- */
var tbar=null,tick=null,ac=null;
function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(function(d){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.2)})}catch(e){}}
function drawTimer(){
  var t=S.get('timer',null);clearInterval(tick);if(tbar){tbar.remove();tbar=null}if(!t)return;
  tbar=document.createElement('div');tbar.className='timerbar';tbar.innerHTML='<span></span><button type="button">끄기</button>';document.body.appendChild(tbar);
  tbar.querySelector('button').onclick=function(){S.set('timer',null);drawTimer()};
  var sp=tbar.firstChild;
  function up(){var r=Math.round((t.end-Date.now())/1000);
    if(r<=0){sp.textContent=t.n+' 시간이 다 됐어요';tbar.classList.add('done');sp.setAttribute('role','alert');if(!t.rang){t.rang=1;S.set('timer',t);beep();if(navigator.vibrate)navigator.vibrate([200,100,200])}clearInterval(tick);return}
    var h=Math.floor(r/3600),m=Math.floor(r%3600/60),s=r%60;sp.textContent=t.n+' '+(h?h+'시간 ':'')+m+'분 '+(s<10?'0':'')+s+'초 남음'}
  up();if(!tbar.classList.contains('done'))tick=setInterval(up,1000);
}
function startTimer(n,m){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}if(!S.set('timer',{n:n,end:Date.now()+m*60000}))return toast('이 브라우저에서는 타이머를 저장할 수 없어요');drawTimer();toast(n+' 타이머를 시작했어요')}
drawTimer();
/* ---- 라벨 계산 ---- 
   sel = {wash:'hand-wash:30', bleach:'...', tumble:'...', dry:'...', iron, clean, wet, wring}  값 '?'는 모르겠어요 */
var I=LD.items;
function gid(s){return /tumble/.test(s)?'tumble':/^wet/.test(s)?'wet':I[s].c}
function slug(v){return v?v.split(':')[0]:null}
function temp(v){var a=v.split(':'),it=I[a[0]];return it&&it.temps?(+a[1]||it.d):null}
function icon(v){var s=slug(v),h=LD.icons[s],t=temp(v);return t?h.replace(/(class="num"[^>]*>)\d+/,'$1'+t):h}
function mean(v){var it=I[slug(v)];return it.m.replace('{num}',temp(v))}
function pack(sel){return Object.keys(sel).map(function(k){return sel[k]==='?'?k+'~':sel[k]}).join('.')}
function unpack(s){var o={};String(s).split('.').forEach(function(v){if(/~$/.test(v)){var k=v.slice(0,-1);if(GR[k])o[k]='?';return}var n=slug(v);if(n&&Object.prototype.hasOwnProperty.call(I,n)){var t=I[n].temps,x=+v.split(':')[1];o[gid(n)]=t?n+':'+(t.indexOf(x)>=0?x:I[n].d):n}});return o}
var GR={wash:'세탁',bleach:'표백',tumble:'건조기',dry:'자연건조',iron:'다림질',clean:'드라이클리닝',wet:'웨트클리닝',wring:'짜기'};
var SAFE={wash:'hand-wash:30',bleach:'do-not-bleach',tumble:'do-not-tumble-dry',dry:'shade-flat-dry',iron:'iron-low',wring:'wring-gently'};
function real(sel){var o={};Object.keys(sel).forEach(function(k){if(sel[k]==='?'){if(SAFE[k])o[k]=SAFE[k]}else o[k]=sel[k]});return o}
function level(v){var s=slug(v);return {'machine-wash':0,'gentle-wash':1,'very-gentle-wash':2,'hand-wash':3,'do-not-wash':4}[s]}
function analyse(sel0){
  var sel=real(sel0),chips=[],steps=[],warns=[],lv=sel.wash?level(sel.wash):null,T=sel.wash?temp(sel.wash):null;
  var s=function(k){return slug(sel[k])},drip=/drip/.test(s('dry')||'')||s('wring')==='do-not-wring',course=null;
  var add=function(st,t){chips.push({st:st,t:t})};
  if(lv===0)add('ok','세탁기 가능 '+T+'℃');if(lv===1)add('care','세탁기 약하게 '+T+'℃');if(lv===2)add('care','울코스만 '+T+'℃');if(lv===3)add('care','손세탁만 '+T+'℃');if(lv===4)add('no','물세탁 금지');
  if(s('bleach'))add(I[s('bleach')].st,{'bleach':'표백 가능','oxygen-bleach-only':'산소계만 가능','do-not-bleach':'표백 금지'}[s('bleach')]);
  if(s('tumble'))add(I[s('tumble')].st,{'tumble-dry':'건조기 가능','tumble-dry-low':'건조기 저온만','tumble-dry-medium':'건조기 가능','do-not-tumble-dry':'건조기 금지'}[s('tumble')]);
  if(s('dry'))add(I[s('dry')].st,(/shade/.test(s('dry'))?'그늘에 ':'')+(/flat/.test(s('dry'))?'눕혀서':'걸어서')+' 말리기');
  if(s('iron'))add(I[s('iron')].st,{'iron-low':'다림질 저온만','iron-medium':'다림질 중온까지','iron-high':'다림질 고온 가능','no-steam':'스팀 금지','do-not-iron':'다림질 금지'}[s('iron')]);
  if(s('clean'))add(I[s('clean')].st,s('clean')==='do-not-dry-clean'?'드라이 금지':/-f/.test(s('clean'))?'석유계 드라이만':'드라이 가능');
  if(s('wet'))add(I[s('wet')].st,'웨트클리닝 가능');
  if(s('wring'))add(I[s('wring')].st,I[s('wring')].n);
  if(lv!==null&&lv<4)course={c:['표준 코스','섬세 코스','울코스','손세탁'][lv],w:T+'℃ 이하',s:drip?'하지 않기':lv===0?(s('wring')?'약하게, 짧게':'보통'):lv===1?'약하게':lv===2?'가장 약하게, 1분 안쪽':'수건으로 눌러 빼기',d:lv>=2?'중성세제':'일반 세제'+(s('bleach')==='do-not-bleach'?' (표백 성분 없는 것)':'')};
  if(lv===4){steps.push(['옷솔로 먼지를 털고 하루 걸어두세요']);if(s('clean')&&s('clean')!=='do-not-dry-clean'||s('wet'))steps.push(['얼룩 자리를 표시해 세탁소에 맡기세요']);else steps.push(['전문점에 라벨을 보여주고 상담하세요'])}
  else if(lv!==null){
    steps.push(['주머니를 비우고 지퍼를 잠근 뒤 뒤집으세요']);
    if(lv===1||lv===2)steps.push(['세탁망에 넣으세요']);
    if(lv===3){steps.push([T+'℃ 이하 물에 중성세제를 먼저 푸세요']);steps.push(['넣고 가만히 5분 담가두세요',5]);steps.push(['10번쯤 눌렀다 놓고 물을 두세 번 갈아 헹구세요'])}
    else{steps.push([course.d.split(' (')[0]+'를 넣고 '+course.c+', '+T+'℃ 이하로 맞추세요']);steps.push([drip?'탈수는 하지 마세요':lv===2?'탈수는 가장 약하게 1분 안쪽으로 맞추세요':lv===1?'탈수는 약하게 맞추세요':s('wring')?'탈수는 약하고 짧게 맞추세요':'탈수는 보통 세기로 맞추세요'])}
    if(lv===3||drip)steps.push([drip?'짜지 말고 물이 떨어지는 채로 꺼내세요':'수건에 말아 눌러서 물기를 빼세요']);
  }
  if(lv!==4){
    if(s('dry'))steps.push([(/shade/.test(s('dry'))?'그늘에서 ':'바람이 통하는 곳에서 ')+(/flat/.test(s('dry'))?'수건 위에 눕혀 모양을 잡아 말리세요':'옷걸이에 걸어 말리세요')]);
    else if(s('tumble')&&s('tumble')!=='do-not-tumble-dry')steps.push(['건조기 '+(s('tumble')==='tumble-dry-medium'?'표준':'저온')+' 코스로 돌리고 바로 꺼내세요']);
    else if(s('tumble'))steps.push(['건조기에 넣지 말고 그늘에 널어 말리세요']);
  }
  if(s('iron')&&s('iron')!=='do-not-iron')steps.push([{'iron-low':'다리미를 120℃ 이하로 맞추고 헝겊을 덮어 다리세요','iron-medium':'160℃ 이하로, 울이나 진한 색은 헝겊을 덮어 다리세요','iron-high':'210℃ 이하로, 살짝 촉촉할 때 다리세요','no-steam':'스팀을 끄고 가장 낮은 온도로 다리세요'}[s('iron')]]);
  var W=function(c,t,st){if(c)warns.push({t:t,st:st||'care'})};
  var dcNo=s('clean')==='do-not-dry-clean',dcOk=s('clean')&&!dcNo;
  W(lv===4&&dcNo&&!s('wet'),'물세탁과 드라이클리닝이 모두 금지예요. 손세탁도 하지 말고, 겉만 닦거나 소재를 아는 전문점에 상담하세요.','no');
  W(lv===4&&(dcOk||s('wet')),'집에서는 빨 수 없고 세탁소에 맡겨야 하는 옷이에요. 물수건으로 문지르는 것도 피하세요.','no');
  W(lv===4&&!s('clean')&&!s('wet'),'물세탁이 금지된 옷이에요. 원 모양 기호도 찾아서 골라주세요.','no');
  W(lv===3&&s('tumble')==='do-not-tumble-dry','손세탁한 뒤 건조기도 못 쓰는 옷이에요. 마르는 데 하루 넘게 걸리니 입을 날보다 이틀 먼저 빠세요.');
  W(lv===3&&s('tumble')&&s('tumble')!=='do-not-tumble-dry','손세탁과 건조기가 함께 있는 경우는 드물어요. 물통 안에 정말 손이 있는지 다시 확인해보세요.');
  W(s('iron')==='do-not-iron'&&s('bleach')==='do-not-bleach','열과 표백제에 모두 약한 옷이에요. 젖었을 때 모양을 잡아 말리는 것이 가장 중요해요.');
  W(drip&&s('tumble')&&s('tumble')!=='do-not-tumble-dry','비탈수 표시와 건조기 표시가 함께 있어요. 더 조심스러운 쪽인 자연건조를 권해요.');
  W(lv===0&&T>=60&&s('bleach')==='do-not-bleach','뜨거운 물은 되지만 표백은 안 돼요. 표백 성분이 든 가루 세제인지 확인하세요.');
  W(lv<=2&&lv!==null&&dcOk,'집에서 빨아도 되고 세탁소에 맡겨도 돼요. 땀은 물세탁, 기름때는 드라이클리닝이 잘 빠져요.','ok');
  W(/-f/.test(s('clean')||''),'석유계 용제만 되는 옷이에요. 맡길 때 꼭 말해주세요.');
  W(/gentle/.test(s('clean')||'')||/gentle/.test(s('wet')||''),'원 아래 줄은 약하게 해달라는 뜻이에요. 인수증에 적어달라고 하세요.');
  W(s('dry')&&/flat/.test(s('dry'))&&lv===0,'표준 세탁이 되지만 눕혀 말려야 해요. 젖으면 늘어나는 옷이니 꺼낼 때 받쳐 드세요.');
  W(s('bleach')==='bleach'&&lv>=2&&lv<4,'약하게 빨아야 하는 옷이니 표백이 되더라도 산소계를 먼저 쓰세요.');
  W(s('iron')==='iron-high'&&s('tumble')==='do-not-tumble-dry','다림질은 높은 온도까지 되지만 건조기는 안 돼요. 줄어들기 쉬운 옷이에요.');
  Object.keys(sel0).forEach(function(k){if(sel0[k]==='?')warns.push({t:k==='clean'?'드라이클리닝 기호를 모르니 세탁소에 라벨을 보여주고 물어보세요.':GR[k]+' 기호를 몰라서 가장 안전한 방법으로 계산했어요.',st:'care'})});
  var head=[];if(lv!==null)head.push(['세탁기로 빨아도 돼요','세탁기는 약하게만','울코스로만 빨아요','손으로만 빨아요','집에서 빨면 안 돼요'][lv]);
  if(s('tumble'))head.push(s('tumble')==='do-not-tumble-dry'?'건조기 금지':s('tumble')==='tumble-dry-low'?'건조기는 저온만':'건조기 가능');
  if(!head.length&&chips.length)head.push(chips[0].t);
  return{chips:chips,steps:steps,warns:warns,course:course,head:head.join(', '),lv:lv,T:T,sel:sel};
}
var ST={ok:'가능',care:'주의',no:'금지'};
window.LX={S:S,R:R,I:I,GR:GR,esc:esc,toast:toast,gid:gid,slug:slug,temp:temp,icon:icon,mean:mean,pack:pack,unpack:unpack,analyse:analyse,real:real,startTimer:startTimer,ST:ST,
  norm:function(s){return s.toLowerCase().replace(/\s+/g,'').replace(/도$|℃/g,'도')},
  find:function(q){var n=LX.norm(q);if(!n)return[];return Object.keys(I).filter(function(k){var it=I[k];var hay=LX.norm(it.n+' '+it.m.replace('{num}','')+' '+it.k);if(hay.indexOf(n)>=0)return true;var m=n.match(/^(\d+)도?$/);if(m)return(it.temps&&it.temps.indexOf(+m[1])>=0)||new RegExp('(^|\\D)'+m[1]+'도').test(hay);var w=q.toLowerCase().split(/\s+/).filter(Boolean);return w.length>1&&w.every(function(x){return hay.indexOf(LX.norm(x))>=0})})}};
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
var sb=document.getElementById('symSearch');
if(sb)sb.addEventListener('input',function(){var f=LX.find(sb.value),q=sb.value.trim(),any=false;document.querySelectorAll('.cat').forEach(function(d){var v=0;d.querySelectorAll('li').forEach(function(li){var s=li.querySelector('a').getAttribute('href').replace(/.*\/|\.html/g,'');var ok=!q||f.indexOf(s)>=0;li.hidden=!ok;if(ok)v++});d.hidden=!v;if(v)any=true});document.getElementById('symEmpty').hidden=any});
})();
