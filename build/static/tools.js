/* 얼룩, 옷장, 퀴즈, 문구, 라벨 없을 때 */
(function(){
var X=window.LX,LD=window.LD,I=X.I,$=function(s,r){return(r||document).querySelector(s)};
var CO={w:'흰색',l:'밝은 색',d:'진한 색'};
/* ---- 얼룩 ---- */
var sp=$('#stPick');
if(sp){(function(){
  var cur=null,so=$('#stOut'),cs=$('#stCloset'),cl=X.S.get('closet',[]);
  cl.forEach(function(c){cs.add(new Option(c.n,c.id))});if(!cl.length)cs.parentNode.hidden=true;
  function val(n){return $('input[name='+n+']:checked').value}
  function draw(){
    if(!cur)return;var s=LD.stains[cur],w=val('sw'),b=val('sb'),c=cl.filter(function(x){return String(x.id)===cs.value})[0],a=c?X.analyse(X.unpack(c.s)):null,h='<h3>'+s.n+' 빼는 순서</h3>';
    if(w==='no')h+='<p class="warn no">물세탁이 금지된 옷이에요. 물이나 세제를 묻히지 마세요.</p><ol><li>마른 천이나 휴지로 가볍게 눌러 옮겨요.</li><li>얼룩 자리를 표시하고 빨리 세탁소에 가요.</li><li>"'+s.n+'가 언제 묻었는지"를 말해주세요.</li></ol>';
    else{h+='<p><b>물 온도</b> '+s.w+(a&&a.T?' (이 옷은 '+a.T+'℃까지)':'')+'</p><ol><li>'+s.f+'</li>'+s.s.map(function(x){return'<li>'+x+'</li>'}).join('')+(b==='ok'?'<li>'+s.b+'</li>':'')+'<li>얼룩이 안 보이는지 확인한 뒤 말려요.</li></ol>'+(b==='no'?'<p class="warn care">표백제를 쓸 수 없는 옷이에요. 얼룩이 남으면 세제 단계를 한 번 더 하고, 그래도 남으면 세탁소에 맡기세요.</p>':'')+(a&&a.lv===3?'<p class="warn care">손세탁만 되는 옷이라 솔 대신 손가락으로 눌러주세요.</p>':'')}
    h+='<p class="note"><b>하지 마세요</b> '+s.no+'</p><p class="small">울, 실크, 아세테이트 옷은 안쪽 솔기에 먼저 시험하세요.</p>';so.innerHTML=h;so.hidden=false}
  sp.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.k;sp.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('#stOpts').hidden=false;draw()});
  $('#stOpts').addEventListener('change',function(e){if(e.target===cs&&cs.value){var c=cl.filter(function(x){return String(x.id)===cs.value})[0],s=X.real(X.unpack(c.s));$('input[name=sw][value='+(X.slug(s.wash)==='do-not-wash'?'no':'ok')+']').checked=true;$('input[name=sb][value='+(!s.bleach||X.slug(s.bleach)==='do-not-bleach'?'no':'ok')+']').checked=true}else if(e.target!==cs)cs.value='';draw()});
})()}
/* ---- 옷장 ---- */
var cb=$('#closet');
if(cb){(function(){
  var L=X.S.get('closet',[]),pick={},open=null;
  function store(){if(!X.S.set('closet',L))X.toast('저장하지 못했어요')}
  function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function ago(s){var a=s.split('-'),n=Math.round((new Date(today().replace(/-/g,'/'))-new Date(+a[0],a[1]-1,+a[2]))/864e5);return n<=0?'오늘':n+'일 전'}
  function an(c){return X.analyse(X.unpack(c.s))}
  function wash(G){var lv=0,T=95,bl=true,tu=true,tl=false;G.forEach(function(c){var a=an(c);lv=Math.max(lv,a.lv||0);if(a.T)T=Math.min(T,a.T);var b=X.slug(a.sel.bleach);if(!b||b==='do-not-bleach')bl=false;var t=X.slug(a.sel.tumble);if(!t||t==='do-not-tumble-dry')tu=false;if(t==='tumble-dry-low'||t==='tumble-dry')tl=true});if(T===95&&!G.some(function(c){return an(c).T}))T=30;return{lv:lv,T:T,bl:bl,tu:tu,tl:tl}}
  function plan(G){var r=wash(G);return['표준 코스','섬세 코스','울코스'][r.lv]+', '+r.T+'℃ 이하, '+(r.lv?'약한 탈수':'보통 탈수')+'. '+(r.bl?'산소계 표백제 가능. ':'표백제는 빼세요. ')+(r.tu?'건조기 '+(r.tl?'저온':'표준')+' 가능.':'함께 건조기에 넣지 마세요.')}
  function result(){
    var G=L.filter(function(c){return pick[c.id]});if(!G.length)return'<p class="small">함께 빨 옷을 두 벌 이상 눌러보세요.</p>';
    var shop=[],hand=[],un=[],m=[];G.forEach(function(c){var l=an(c).lv;(l===null?un:l===4?shop:l===3?hand:m).push(c)});
    var names=function(a){return a.map(function(c){return X.esc(c.n)}).join(', ')},h='';
    if(G.length>1){var bad=[];if(shop.length)bad.push('물세탁이 안 되는 옷이 있어요: '+names(shop));if(hand.length)bad.push('손세탁만 되는 옷이 있어요: '+names(hand));if(un.length)bad.push('물통 기호가 저장되지 않은 옷이 있어요: '+names(un));
      if(m.some(function(c){return c.c==='w'})&&m.some(function(c){return c.c==='d'}))bad.push('흰옷과 진한 색 옷이 섞여 물이 들 수 있어요');
      var lvs=m.map(function(c){return an(c).lv});if(lvs.indexOf(2)>=0&&lvs.indexOf(0)>=0)bad.push('울코스 옷과 표준 코스 옷이 섞였어요. 튼튼한 옷이 약한 옷을 문질러 상하게 해요');
      h+=bad.length?'<h3 class="no">따로 빠는 게 좋아요</h3><ul>'+bad.map(function(b){return'<li>'+b+'</li>'}).join('')+'</ul>':'<h3 class="ok">같이 빨아도 돼요</h3><p>'+plan(m)+'</p>'}
    var B=[['흰옷 바구니',m.filter(function(c){return an(c).lv===0&&c.c==='w'})],['밝은 색 바구니',m.filter(function(c){return an(c).lv===0&&c.c==='l'})],['진한 색 바구니',m.filter(function(c){return an(c).lv===0&&c.c==='d'})],['섬세 세탁, 밝은 색',m.filter(function(c){return an(c).lv===1&&c.c!=='d'})],['섬세 세탁, 진한 색',m.filter(function(c){return an(c).lv===1&&c.c==='d'})],['울코스, 밝은 색',m.filter(function(c){return an(c).lv===2&&c.c!=='d'})],['울코스, 진한 색',m.filter(function(c){return an(c).lv===2&&c.c==='d'})]].filter(function(b){return b[1].length});
    h+='<h3>빨래 바구니</h3><ul class="baskets">'+B.map(function(b){return'<li><b>'+b[0]+'</b><span>'+names(b[1])+'</span><small>'+plan(b[1])+'</small></li>'}).join('')+(hand.length?'<li><b>손세탁</b><span>'+names(hand)+'</span><small>한 벌씩, 중성세제로 눌러 빨기</small></li>':'')+(shop.length?'<li><b>세탁소</b><span>'+names(shop)+'</span><small>집에서는 솔질만 하기</small></li>':'')+(un.length?'<li><b>확인 필요</b><span>'+names(un)+'</span><small>해독 화면에서 물통 기호를 골라 다시 저장하기</small></li>':'')+'</ul><button type="button" class="btn sm" data-all>고른 옷 모두 빨았어요</button>';return h}
  function draw(){
    if(!L.length){cb.innerHTML='<div class="carelabel empty"><p>아직 저장한 옷이 없어요.</p><a class="btn" href="index.html">첫 옷 라벨 해독하기</a></div>';return}
    cb.innerHTML='<h2>오늘 빨 옷을 골라보세요</h2><ul class="wardrobe">'+L.map(function(c){var a=an(c),last=c.log[c.log.length-1];return'<li class="'+(pick[c.id]?'on':'')+'"><button type="button" class="wmain" data-p="'+c.id+'" aria-pressed="'+!!pick[c.id]+'"><i class="co '+c.c+'" title="'+CO[c.c]+'"></i><span><b>'+X.esc(c.n)+'</b><small>'+(a.head||'기호 확인 필요')+'</small><small>'+(last?'마지막 세탁 '+ago(last)+' · 모두 '+c.log.length+'번':'아직 세탁 기록이 없어요')+'</small></span></button><button type="button" class="more" data-o="'+c.id+'" aria-expanded="'+(open===c.id)+'" aria-label="'+X.esc(c.n)+' 관리">⋯</button>'+(open===c.id?'<div class="wact"><button type="button" class="btn sm" data-w="'+c.id+'">빨았어요</button><a class="btn sm line" href="index.html#l='+encodeURIComponent(c.s)+'">라벨 보기</a>'+(last?'<button type="button" class="btn sm line" data-u="'+c.id+'">마지막 기록 지우기</button>':'')+'<button type="button" class="btn sm line" data-d="'+c.id+'">옷 지우기</button>'+(last?'<p class="small">세탁한 날: '+c.log.slice(-5).reverse().join(', ')+'</p>':'')+'</div>':'')+'</li>'}).join('')+'</ul><section class="tool"><h2>같이 빨아도 되나요?</h2><div class="result" aria-live="polite">'+result()+'</div></section>'}
  function by(id){return L.filter(function(c){return String(c.id)===id})[0]}
  function did(c){var t=today();if(c.log[c.log.length-1]!==t)c.log.push(t)}
  cb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset,c;
    if(d.p){pick[d.p]=!pick[d.p];draw();$('[data-p="'+d.p+'"]').focus({preventScroll:true});return}
    if(d.o){open=String(open)===d.o?null:+d.o;draw();$('[data-o="'+d.o+'"]').focus({preventScroll:true});return}
    if(d.w){did(by(d.w));store();X.toast('오늘 날짜로 적었어요')}
    if(d.u){by(d.u).log.pop();store()}
    if(d.d){c=by(d.d);if(b.dataset.sure){L=L.filter(function(x){return x!==c});delete pick[d.d];open=null;store()}else{b.dataset.sure=1;b.textContent='정말 지울까요?';return}}
    if('all' in d){L.forEach(function(x){if(pick[x.id])did(x)});store();pick={};X.toast('세탁 날짜를 적었어요')}
    draw()});
  draw();
})()}
var tp=$('#timerPick');if(tp){tp.addEventListener('click',function(e){var b=e.target.closest('button');if(b)X.startTimer(b.textContent.split(' ')[0],+b.dataset.m)});$('#timerGo').onclick=function(){var m=+$('#timerMin').value;if(m>=1&&m<=600)X.startTimer('빨래',m);else X.toast('1분에서 600분 사이로 적어주세요')}}
/* ---- 퀴즈 ---- */
var qz=$('#quiz');
if(qz){(function(){
  var K=Object.keys(I),Q,n,sc,miss,done;function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function start(){Q=sh(K.slice()).slice(0,10).map(function(k){var same=sh(K.filter(function(x){return x!==k&&I[x].c===I[k].c})).slice(0,3),o=same.concat(sh(K.filter(function(x){return I[x].c!==I[k].c})).slice(0,3-same.length));return{k:k,o:sh(o.concat(k))}});n=0;sc=0;miss=[];show()}
  function show(){done=false;if(n>=10){qz.innerHTML='<div class="carelabel"><h2>10문제 중 '+sc+'문제 맞혔어요</h2><p>'+(sc>=9?'이제 라벨만 봐도 바로 아시겠어요.':sc>=6?'자주 쓰는 기호는 거의 아세요.':'줄, 점, X 세 가지만 기억하면 금방 늘어요.')+'</p>'+(miss.length?'<h3>다시 볼 기호</h3><ul class="found">'+miss.map(function(k){return'<li><a href="symbols/'+k+'.html"><span class="ic '+I[k].st+'">'+LD.icons[k]+'</span><div><b>'+I[k].n+'</b><small>'+X.esc(X.mean(k))+'</small></div></a></li>'}).join('')+'</ul>':'')+'<button type="button" class="btn" data-r>다시 풀기</button></div>';return}
    var q=Q[n];qz.innerHTML='<div class="carelabel"><p class="small">'+(n+1)+' / 10</p><div class="qicon">'+LD.icons[q.k]+'</div><div class="qopts">'+q.o.map(function(o){return'<button type="button" class="btn line" data-k="'+o+'">'+I[o].n+'</button>'}).join('')+'</div><div id="qa"></div></div>'}
  qz.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if('r' in b.dataset)return start();if('n' in b.dataset){n++;return show()}if(done||!b.dataset.k)return;done=true;var q=Q[n],ok=b.dataset.k===q.k;if(ok)sc++;else miss.push(q.k);qz.querySelectorAll('[data-k]').forEach(function(x){x.disabled=true;if(x.dataset.k===q.k)x.classList.add('right');else if(x===b)x.classList.add('wrong')});$('#qa').innerHTML='<p class="warn '+(ok?'ok':'no')+'"><b>'+(ok?'맞았어요.':'아쉬워요. 정답은 '+I[q.k].n+'이에요.')+'</b> '+X.esc(X.mean(q.k))+'</p><button type="button" class="btn" data-n>'+(n<9?'다음 문제':'결과 보기')+'</button>';$('[data-n]').focus()});
  start()})()}
/* ---- 문구 ---- */
var ph=$('#phSearch');if(ph)ph.addEventListener('input',function(){var q=ph.value.toLowerCase().trim(),r=$('#phResult');document.querySelectorAll('#phTable tbody tr').forEach(function(t){t.hidden=false});if(!q){r.innerHTML='';return}
  var hit=LD.phrases.filter(function(p){return p[0].toLowerCase().split(' / ').some(function(x){return x.length>1?new RegExp('(^|[^a-z])'+x.replace(/[^a-z\u3040-\u9fff ]/g,'.')+'($|[^a-z])').test(q):q.indexOf(x)>=0})});hit=hit.filter(function(p){return!hit.some(function(o){return o!==p&&o[0].length>p[0].length&&o[0].toLowerCase().indexOf(p[0].toLowerCase())>=0})});
  r.innerHTML=hit.length?'<ul>'+hit.map(function(p){return'<li><b>'+p[0]+'</b> '+p[1]+'</li>'}).join('')+'</ul>':'';
  if(!hit.length){var n=0;document.querySelectorAll('#phTable tbody tr').forEach(function(t){var ok=t.textContent.toLowerCase().indexOf(q)>=0;t.hidden=!ok;if(ok)n++});if(!n)r.innerHTML='<p class="small">표에 없는 문구예요. 앞부분만 짧게 적어보세요.</p>'}});
/* ---- 라벨 없을 때 ---- */
var nf=$('#nlFab');if(nf){(function(){var nt=$('#nlType'),o=$('#nlOut');function draw(){var f=LD.fabrics[nf.value],t=LD.types.filter(function(x){return x.id===nt.value})[0],h='';
  if(t&&t.id==='coat')h='<h3>집에서 빨지 마세요</h3><p>코트와 정장은 심지와 안감이 있어 물에 닿으면 모양이 틀어져요. 세탁소에 소재를 아는 만큼 말하고 상담하세요.</p>';
  else if(nf.value==='leather')h='<h3>집에서 빨지 마세요</h3><p>'+f.x+'</p>';
  else if(!f)h='<h3>가장 안전한 방법</h3><ul><li>30℃ 이하 물에 중성세제로 손세탁</li><li>표백제와 유연제는 쓰지 않기</li><li>비틀지 말고 그늘에 눕혀 말리기</li><li>다림질은 가장 낮은 온도로 헝겊을 덮고</li></ul>';
  else h='<h3>'+f.n+' 옷이라면</h3><ul><li><b>물</b> '+f.w+'</li><li><b>건조</b> '+f.d+'</li><li><b>다리미</b> '+f.i+'</li><li><b>표백</b> '+f.b+'</li></ul><p>'+f.x+'</p>';
  if(t&&t.id!=='coat')h+='<p class="small">'+t.n+'은(는) <a href="'+t.g+'.html">이 글</a>도 함께 보세요. 소재와 방법이 다르면 더 약한 쪽을 고르세요.</p>';o.innerHTML=h}
  nf.onchange=nt.onchange=draw;draw()})()}
})();
