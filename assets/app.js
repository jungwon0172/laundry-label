/* 첫 화면: 라벨 해독 */
(function(){
var X=window.LX,LD=window.LD,I=X.I,$=function(s,r){return(r||document).querySelector(s)};
var box=$('#builder'),out=$('#result'),sel={},step=0,mode=X.S.get('mode','step'),checks={},shp={},typeNote='';
var STEPS=[['wash','물통 그림을 찾아보세요','숫자, 손, 아래 줄, X를 살펴보세요.'],['bleach','삼각형을 찾아보세요','비었는지, 줄인지, X인지 보세요.'],['tumble','네모 안에 원이 있나요?','건조기 기호예요. 점의 개수를 세어보세요.'],['dry','네모 안에 줄이 있나요?','자연건조 기호예요. 줄이 섰는지 누웠는지 보세요.'],['iron','다리미를 찾아보세요','점의 개수나 X를 보세요.'],['clean','원 모양을 찾아보세요','P, F 글자와 아래 줄을 보세요.']];
function list(g){return Object.keys(I).filter(function(k){return X.gid(k)===g})}
function btn(s){var v=sel[X.gid(s)],on=X.slug(v)===s;return'<button type="button" class="pick '+I[s].st+(on?' on':'')+'" data-s="'+s+'" aria-pressed="'+on+'">'+X.icon(on?v:s)+'<span>'+I[s].n+'</span></button>'}
function temps(g){var v=sel[g];if(!v||v==='?'||!I[X.slug(v)].temps)return'';var t=X.temp(v);return'<div class="temps"><span>라벨 숫자</span>'+I[X.slug(v)].temps.map(function(n){return'<button type="button" data-t="'+n+'" data-g="'+g+'" aria-pressed="'+(n===t)+'"'+(n===t?' class="on"':'')+'>'+n+'</button>'}).join('')+'</div>'}
function rowExtra(g){return'<button type="button" class="pick none'+(sel[g]==='?'?' on':'')+'" data-q="'+g+'" aria-pressed="'+(sel[g]==='?')+'"><b>?</b><span>잘 모르겠어요</span></button>'}
var SH=[['wash','물통','machine-wash'],['bleach','삼각형','bleach'],['tumble','네모 안에 원','tumble-dry'],['dry','네모 안에 줄','line-dry'],['iron','다리미','iron-medium'],['circ','원','dry-clean'],['wring','비튼 빨래','wring-gently']];
function feat(s){ /* 안쪽 표시, 아래 줄 */
  var m=/^do-not/.test(s)?'X 표시':s==='hand-wash'?'손':/wash/.test(s)?'숫자':s==='bleach'||s==='tumble-dry'||s==='dry-clean'?'비어 있음':s==='oxygen-bleach-only'?'비스듬한 줄 두 개':/-low/.test(s)?'점 1개':/medium/.test(s)?'점 2개':/high/.test(s)?'점 3개':s==='no-steam'?'아래쪽 작은 X':/^wet/.test(s)?'W':/-p/.test(s)?'P':/-f(?!l)/.test(s)?'F':/drip.*line|line/.test(s)&&/dry$/.test(s)?'세로줄':/flat/.test(s)?'가로줄':'글씨 약하게';
  var b='';if(X.gid(s)==='dry')b=(/drip/.test(s)?'줄 2개':'줄 1개')+(/shade/.test(s)?', 모서리 사선 있음':', 사선 없음');
  else if(/wash|clean/.test(s)&&!/^do-not/.test(s)&&s!=='hand-wash'&&s!=='dry-clean')b=/very/.test(s)?'아래 줄 2개':/gentle/.test(s)?'아래 줄 1개':'아래 줄 없음';
  return[m,b]}
function uniq(a){return a.filter(function(x,i){return x&&a.indexOf(x)===i})}
function draw(){
  document.querySelectorAll('.modes button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.mode===mode);b.tabIndex=b.dataset.mode===mode?0:-1});
  var h='';
  if(mode==='step'){
    if(step>=STEPS.length)h='<div class="stepend"><p><b>다 골랐어요.</b> 아래에서 결과를 확인하세요.</p><button type="button" class="btn" data-go="res">결과 보기</button> <button type="button" class="btn line" data-back>이전 기호</button> <button type="button" class="btn line" data-reset>처음부터</button></div>';
    else{var s=STEPS[step];h='<div class="prog" aria-label="'+(step+1)+'단계, 모두 '+STEPS.length+'단계">'+STEPS.map(function(_,i){return'<i class="'+(i<step?'d':i===step?'c':'')+'"></i>'}).join('')+'</div><h3>'+s[1]+'</h3><p class="small">'+s[2]+'</p><div class="picks">'+list(s[0]).map(btn).join('')+(s[0]==='clean'?list('wet').map(btn).join(''):'')+rowExtra(s[0])+'</div>'+temps(s[0])+'<div class="nav">'+(step?'<button type="button" class="btn line" data-back>이전</button>':'')+'<button type="button" class="btn'+(sel[s[0]]||(s[0]==='clean'&&sel.wet)?'':' line')+'" data-next>'+(sel[s[0]]||(s[0]==='clean'&&sel.wet)?'다음':'라벨에 없어요')+'</button></div>'}
  }else if(mode==='all'){
    h=['wash','bleach','tumble','dry','iron','clean','wet','wring'].map(function(g){return'<div class="b-row"><h3>'+X.GR[g]+(g==='wring'?' <small>한국식 라벨</small>':'')+'</h3><div class="picks scroll">'+list(g).map(btn).join('')+(g==='wet'||g==='wring'?'':rowExtra(g))+'</div>'+temps(g)+'</div>'}).join('')+'<div class="nav"><button type="button" class="btn line" data-reset>다시 고르기</button></div>';
  }else if(mode==='shape'){
    h='<h3>1. 바깥 모양</h3><div class="picks">'+SH.map(function(s){return'<button type="button" class="pick'+(shp.a===s[0]?' on':'')+'" data-a="'+s[0]+'" aria-pressed="'+(shp.a===s[0])+'">'+LD.icons[s[2]].replace(/<text.*?<\/text>/g,'')+'<span>'+s[1]+'</span></button>'}).join('')+'</div><p class="small">세탁기나 해 그림이면 <a href="korean-symbols.html#all">한국식 기호 59개</a>에서 찾아보세요.</p>';
    if(shp.a){var L=shp.a==='circ'?list('clean').concat(list('wet')):list(shp.a),m=uniq(L.map(function(s){return feat(s)[0]}));
      if(m.length>1)h+='<h3>2. 안쪽 표시</h3><div class="chips">'+m.map(function(x){return'<button type="button" data-b=\''+x+'\' class="'+(shp.b===x?'on':'')+'" aria-pressed="'+(shp.b===x)+'">'+x+'</button>'}).join('')+'</div>';
      if(shp.b)L=L.filter(function(s){return feat(s)[0]===shp.b});var c=uniq(L.map(function(s){return feat(s)[1]}));
      if(shp.b&&c.length>1){h+='<h3>3. 줄 살펴보기</h3><div class="chips">'+c.map(function(x){return'<button type="button" data-c="'+x+'" class="'+(shp.c===x?'on':'')+'" aria-pressed="'+(shp.c===x)+'">'+x+'</button>'}).join('')+'</div>';if(shp.c)L=L.filter(function(s){return feat(s)[1]===shp.c})}
      h+='<h3>'+(L.length===1?'이 기호예요':'후보 '+L.length+'개')+'</h3><ul class="found">'+L.map(function(s){return'<li><span class="ic '+I[s].st+'">'+LD.icons[s]+'</span><div><b>'+I[s].n+'</b><small>'+X.esc(X.mean(s))+'</small></div><button type="button" class="btn sm" data-add="'+s+'">'+(X.slug(sel[X.gid(s)])===s?'넣었어요':'내 라벨에 넣기')+'</button></li>'}).join('')+'</ul>'}
  }else{
    h='<h3>어떤 옷인가요?</h3><p class="small">라벨이 없거나 안 보일 때 쓰는 기본 방법이에요. 라벨이 있으면 라벨이 먼저예요.</p><div class="picks types">'+LD.types.map(function(t){return'<button type="button" class="pick'+(typeNote===t.id?' on':'')+'" data-ty="'+t.id+'" aria-pressed="'+(typeNote===t.id)+'"><span class="em" aria-hidden="true">'+t.e+'</span><span>'+t.n+'</span></button>'}).join('')+'</div><p class="small"><a href="no-label.html">소재까지 넣어 고르기</a></p>'}
  box.innerHTML=h;
}
function save(){var h=X.pack(sel);history.replaceState(null,'',h?'#l='+h:location.pathname+location.search);res()}
function res(){
  var a=X.analyse(sel),keys=Object.keys(sel).filter(function(k){return sel[k]});
  if(!keys.length){out.innerHTML='<div class="carelabel empty"><p>고른 기호가 이 라벨에 하나씩 박음질돼요.</p></div>';bar(null);return}
  var ty=LD.types.filter(function(t){return t.id===typeNote})[0];
  out.innerHTML='<div class="carelabel"><div class="stitch">'+keys.map(function(k){return sel[k]==='?'?'<span class="ic care q">?</span>':'<a class="ic '+I[X.slug(sel[k])].st+'" href="symbols/'+X.slug(sel[k])+'.html" aria-label="'+I[X.slug(sel[k])].n+' 자세히 보기">'+X.icon(sel[k])+'</a>'}).join('')+'</div><h2 id="resHead">'+a.head+'</h2><ul class="verdict">'+a.chips.map(function(c){return'<li class="'+c.st+'"><i>'+X.ST[c.st]+'</i>'+c.t+'</li>'}).join('')+'</ul>'
   +(ty?'<p class="note">'+ty.n+'의 기본 방법이에요. 옷에 라벨이 있으면 라벨대로 하세요. <a href="'+ty.g+'.html">더 자세한 글</a></p>':'')
   +a.warns.map(function(w){return'<p class="warn '+w.st+'">'+w.t+'</p>'}).join('')
   +(a.course?'<h3>세탁기에는 이렇게</h3><dl class="course"><div><dt>코스</dt><dd>'+a.course.c+'</dd></div><div><dt>물</dt><dd>'+a.course.w+'</dd></div><div><dt>탈수</dt><dd>'+a.course.s+'</dd></div><div><dt>세제</dt><dd>'+a.course.d+'</dd></div></dl>'.replace('세탁기에는 이렇게',a.lv===3?'빨래 설정':'세탁기에는 이렇게'):'')
   +(a.steps.length?'<h3>지금 할 일</h3><ol class="todo">'+a.steps.map(function(t,i){return'<li><label><input type="checkbox" data-i="'+i+'"'+(checks[i]?' checked':'')+'><span>'+t[0]+'</span></label>'+(t[1]?'<button type="button" class="btn sm line" data-tm="'+t[1]+'">'+t[1]+'분 재기</button>':'')+'</li>'}).join('')+'</ol>':'')
   +'<div class="acts"><button type="button" class="btn" data-act="save">옷장에 저장</button><button type="button" class="btn line" data-act="link">링크 보내기</button><button type="button" class="btn line" data-act="img">이미지로 저장</button><button type="button" class="btn line" data-act="shop">세탁소에 보여주기</button><button type="button" class="btn line" data-act="reset">지우기</button></div><form id="saveForm" hidden><label>옷 이름 <input name="n" maxlength="20" required placeholder="예: 검정 니트"></label><label>색 <select name="c"><option value="w">흰색</option><option value="l">밝은 색</option><option value="d" selected>진한 색</option></select></label><button class="btn">저장</button></form></div>';
  if(a.lv===3)out.innerHTML=out.innerHTML.replace('세탁기에는 이렇게','손세탁은 이렇게');
  bar(a.head);
}
var sb=document.createElement('button');sb.type='button';sb.className='resbar';sb.hidden=true;document.body.appendChild(sb);var seen=false,txt=null;
function bar(t){txt=t;sb.innerHTML=t?'<span>'+t+'</span><b>결과 보기</b>':'';sb.hidden=!t||seen}
sb.onclick=toRes;function toRes(){$('#resultWrap').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;sb.hidden=!txt||seen},{rootMargin:'0px 0px -35% 0px'}).observe($('#resultWrap'));
function focusBox(){var e=box.querySelector('h3');if(e){e.tabIndex=-1;e.focus({preventScroll:true})}var r=$('#sec-builder').getBoundingClientRect();if(r.top<0)$('#sec-builder').scrollIntoView()}
$('.modes').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.mode;X.S.set('mode',mode);draw()});
$('.modes').addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;var a=[].slice.call(this.children),i=(a.indexOf(document.activeElement)+d+a.length)%a.length;a[i].click();a[i].focus()});
box.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;var d=b.dataset,keep=null;
  if(d.s){var g=X.gid(d.s);typeNote='';checks={};
    if(X.slug(sel[g])===d.s&&mode!=='step')delete sel[g];else sel[g]=I[d.s].temps?d.s+':'+I[d.s].d:d.s;
    keep='[data-s="'+d.s+'"]';save();if(mode==='step'&&!I[d.s].temps&&STEPS[step][0]!=='clean'){step++;draw();focusBox();return}}
  else if(d.t){sel[d.g]=X.slug(sel[d.g])+':'+d.t;save();keep='[data-t="'+d.t+'"][data-g="'+d.g+'"]'}
  else if(d.q){typeNote='';checks={};if(sel[d.q]==='?')delete sel[d.q];else sel[d.q]='?';save();keep='[data-q="'+d.q+'"]';if(mode==='step'&&sel[d.q]){step++;draw();focusBox();return}}
  else if('next' in d){step++;draw();focusBox();return}
  else if('back' in d){step=Math.max(0,step-1);draw();focusBox();return}
  else if('reset' in d){reset();return}
  else if(d.go){toRes();return}
  else if(d.a){shp={a:d.a};keep='[data-a="'+d.a+'"]'}
  else if(d.b){shp.b=shp.b===d.b?null:d.b;shp.c=null}
  else if(d.c){shp.c=shp.c===d.c?null:d.c;keep='[data-c="'+d.c+'"]'}
  else if(d.add){typeNote='';checks={};sel[X.gid(d.add)]=I[d.add].temps?d.add+':'+I[d.add].d:d.add;save();X.toast('내 라벨에 넣었어요');keep='[data-add="'+d.add+'"]'}
  else if(d.ty){var t=LD.types.filter(function(x){return x.id===d.ty})[0];sel=X.unpack(Object.keys(t.s).map(function(k){return t.s[k]}).join('.'));typeNote=d.ty;checks={};save();draw();toRes();return}
  var sc=[].map.call(box.querySelectorAll('.scroll'),function(x){return x.scrollLeft});draw();box.querySelectorAll('.scroll').forEach(function(x,i){x.scrollLeft=sc[i]||0});
  if(keep){var f=box.querySelector(keep);if(f)f.focus({preventScroll:true})}
});
function reset(){sel={};step=0;checks={};shp={};typeNote='';save();draw();$('#sec-builder').scrollIntoView()}
out.addEventListener('change',function(e){if(e.target.dataset.i)checks[e.target.dataset.i]=e.target.checked});
out.addEventListener('submit',function(e){e.preventDefault();var f=e.target,n=f.n.value.trim();if(!n)return;var c=X.S.get('closet',[]);c.push({id:Date.now(),n:n,c:f.c.value,s:X.pack(sel),log:[]});if(X.S.set('closet',c)){X.toast('옷장에 저장했어요');f.hidden=true;f.reset()}else X.toast('이 브라우저에서는 저장할 수 없어요')});
out.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;if(b.dataset.tm){X.startTimer('담그기',+b.dataset.tm);return}
  var a=b.dataset.act;if(!a)return;
  if(a==='reset')reset();
  if(a==='save'){var f=$('#saveForm');f.hidden=!f.hidden;if(!f.hidden)f.n.focus()}
  if(a==='link'){var u=location.origin+location.pathname+'#l='+X.pack(sel),t=X.analyse(sel).head;if(navigator.share)navigator.share({title:'라벨해독소',text:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){X.toast('링크를 복사했어요')},function(){prompt2(u)});else prompt2(u)}
  if(a==='img')image();if(a==='shop')shop(b);
});
function prompt2(u){X.toast('주소창의 주소를 복사해 보내주세요')}
function image(){
  var a=X.analyse(sel),ks=Object.keys(sel).filter(function(k){return sel[k]!=='?'}),W=1080,rows=Math.ceil(ks.length/4),H=420+rows*230+a.chips.length*74+110,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),F='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif';
  g.fillStyle='#EFEAE0';g.fillRect(0,0,W,H);g.fillStyle='#FBF9F4';g.fillRect(50,50,W-100,H-100);g.strokeStyle='#A89F8D';g.lineWidth=4;g.setLineDash([16,12]);g.strokeRect(74,74,W-148,H-148);g.setLineDash([]);
  g.fillStyle='#211E1A';g.textAlign='center';g.font='800 64px '+F;var hs=a.head,fs=64;while(g.measureText(hs).width>W-220&&fs>34){fs-=2;g.font='800 '+fs+'px '+F}g.fillText(hs,W/2,210);
  Promise.all(ks.map(function(k){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(X.icon(sel[k]).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"').replace(/currentColor/g,'#211E1A').replace(/<text/g,'<text font-family="sans-serif"'))})})).then(function(im){
    im.forEach(function(i,n){if(!i)return;var r=Math.floor(n/4),inr=Math.min(4,ks.length-r*4),x=W/2-inr*110+(n%4)*220+30;g.drawImage(i,x,280+r*230,160,160)});
    var y=310+rows*230+30;g.textAlign='left';a.chips.forEach(function(ch){g.fillStyle={ok:'#2F6B3C',care:'#8A5A00',no:'#A5302A'}[ch.st];g.font='800 40px '+F;g.fillText(X.ST[ch.st],150,y);g.fillStyle='#211E1A';g.font='600 40px '+F;g.fillText(ch.t,260,y);y+=74});
    g.fillStyle='#5C574E';g.textAlign='center';g.font='500 30px '+F;g.fillText('라벨해독소 laundry-label.vercel.app',W/2,H-104);
    c.toBlob(function(bl){var f=new File([bl],'세탁라벨.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches)navigator.share({files:[f]}).catch(function(){});else{var l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download='세탁라벨.png';l.click();X.toast('이미지를 저장했어요')}})})}
function shop(from){
  var a=X.analyse(sel),cl=X.slug(sel.clean),we=X.slug(sel.wet),L=[];
  if(cl==='do-not-dry-clean')L.push('드라이클리닝은 하지 말아주세요');else if(cl)L.push(/-f/.test(cl)?'석유계 용제로만 해주세요':'일반 드라이클리닝이 되는 옷이에요');
  if(we)L.push('웨트클리닝이 되는 옷이에요');if(/gentle/.test(cl||'')||/gentle/.test(we||''))L.push((/very/.test(we||'')?'아주 ':'')+'약하게 해주세요');
  if(a.lv===4)L.push('물세탁은 안 돼요');if(X.slug(sel.bleach)==='do-not-bleach')L.push('표백제는 쓰지 말아주세요');if(X.slug(sel.tumble)==='do-not-tumble-dry')L.push('기계 건조는 안 돼요');if(X.slug(sel.iron)==='do-not-iron')L.push('다림질은 안 돼요');if(X.slug(sel.iron)==='no-steam')L.push('스팀은 쓰지 말아주세요');
  if(!L.length)L.push('라벨을 확인하고 맞는 방법으로 해주세요');
  var d=document.createElement('dialog');d.className='shop';d.innerHTML='<h2>라벨에 이렇게 적혀 있어요</h2><div class="stitch">'+Object.keys(sel).filter(function(k){return sel[k]!=='?'}).map(function(k){return'<span class="ic">'+X.icon(sel[k])+'</span>'}).join('')+'</div><ul>'+L.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><button type="button" class="btn">닫기</button>';
  document.body.appendChild(d);d.querySelector('button').onclick=function(){d.close()};d.addEventListener('close',function(){d.remove();from.focus()});d.showModal()}
/* 검색 */
var q=$('#searchInput'),so=$('#searchOut');
q.addEventListener('input',function(){var v=q.value.trim();if(!v){so.innerHTML='';return}var f=X.find(v);so.innerHTML=f.length?'<ul class="found">'+f.slice(0,8).map(function(s){return'<li><a href="symbols/'+s+'.html"><span class="ic '+I[s].st+'">'+LD.icons[s]+'</span><div><b>'+I[s].n+'</b><small>'+X.esc(X.mean(s))+'</small></div></a></li>'}).join('')+'</ul>'+(f.length>8?'<p class="small"><a href="symbols.html">기호 사전에서 모두 보기</a></p>':''):'<p class="small">찾는 기호가 없어요. 아래 "생김새로"에서 모양을 골라보세요.</p>'});
/* 첫 안내 */
if(!X.S.get('intro',0)){var it=$('#intro');it.innerHTML='<div class="intro"><b>처음이신가요?</b><ol><li>옷 안쪽 옆선이나 목 뒤에서 라벨을 찾아요.</li><li>보이는 그림과 같은 것을 아래에서 눌러요.</li><li>결과를 보고 세탁기를 맞춰요.</li></ol><button type="button" class="btn sm">알겠어요</button></div>';it.querySelector('button').onclick=function(){X.S.set('intro',1);it.innerHTML=''}}
function fromHash(){var m=location.hash.match(/^#l=(.+)/);if(!m)return false;var s;try{s=decodeURIComponent(m[1])}catch(e){return false}sel=X.unpack(s);if(Object.keys(sel).length){mode='all';checks={};typeNote='';return true}return false}
var had=fromHash();draw();res();if(had&&Object.keys(sel).length>1)setTimeout(toRes,150);
addEventListener('hashchange',function(){if(fromHash()){draw();res();toRes()}});
})();
