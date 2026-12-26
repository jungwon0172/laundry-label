#!/usr/bin/env python3
"""라벨해독소 정적 페이지 만들기. 실행: python3 build/build.py"""
import re,json,os,html,shutil,datetime,hashlib
from pathlib import Path
B=Path(__file__).parent;ROOT=B.parent
import sys;sys.path.insert(0,str(B))
from data import *
from icons import ICON,ks as ksicon
URL='https://laundry-label.vercel.app/';NAME='라벨해독소';MAIL='yjw2172@naver.com'
NAVER='fb49bc9949d7bddd503d858e67d8675626bb306a';PUB='ca-pub-2557338953436433'
DATE='2026-12-26';DATEK='2026년 12월 26일'
esc=lambda s:html.escape(s,quote=True)
CATS=[('wash','세탁','물통'),('bleach','표백','삼각형'),('dry','건조','사각형'),('iron','다림질','다리미'),('clean','드라이클리닝','원'),('wring','짜기','비튼 빨래')]
CN={c[0]:c[1] for c in CATS};ST={'ok':'가능','care':'주의','no':'금지'}
# ---------- 기호 읽기 ----------
SYM={};cur=None
for l in (B/'content/symbols.txt').read_text().splitlines():
    if l.startswith('@'):
        s,c,st,n,k,en=l[1:].split('|');cur=SYM[s]=dict(slug=s,cat=c,st=st,name=n,ks=[x for x in k.split(',') if x],en=en)
    elif l: cur[l[0]]=l[2:]
for s in SYM.values():
    if 'N' in s:
        t,d=s['N'].split('|');s['temps']=[int(x) for x in t.split(',')];s['def']=int(d)
    s['mean']=s['M'].replace('{num}',str(s.get('def','')))
KS=[l.split('|') for l in (B/'content/ks.txt').read_text().splitlines() if l]
KSD={k[0]:k for k in KS}
# ---------- 마크다운 ----------
def inline(t,P=''):
    t=esc(t).replace('&quot;','"').replace('&#x27;',"'")
    t=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t)
    return re.sub(r'\[(.+?)\]\((.+?)\)',lambda m:f'<a href="{m[2] if m[2].startswith("http") else P+m[2]}"'+(' rel="noopener"' if m[2].startswith('http') else '')+f'>{m[1]}</a>',t)
def table(rows):
    h,*b=[r.strip('|').split('|') for r in rows]
    return '<div class="table-wrap"><table class="ref-table"><thead><tr>'+''.join(f'<th scope="col">{inline(c)}</th>' for c in h)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{inline(c)}</td>' for c in r)+'</tr>' for r in b)+'</tbody></table></div>'
def md(lines,blocks={}):
    o=[];faq=[];src=[];i=0;toc=[]
    while i<len(lines):
        l=lines[i]
        if l.startswith('%'): o.append(blocks[l.strip('%')])
        elif l.startswith('## '):
            toc.append(l[3:]);o.append(f'<h2 id="s{len(toc)}">{inline(l[3:])}</h2>')
        elif l.startswith('> '): o.append(f'<p class="note">{inline(l[2:])}</p>')
        elif l.startswith('? '): q,a=l[2:].split('|',1);faq.append((q,a))
        elif l.startswith('SRC'): src=l[4:].split(',')
        elif l.startswith('|'):
            r=[]
            while i<len(lines) and lines[i].startswith('|'): r.append(lines[i]);i+=1
            o.append(table(r));continue
        elif l.startswith('- '):
            r=[]
            while i<len(lines) and lines[i].startswith('- '): r.append(lines[i][2:]);i+=1
            o.append('<ul>'+''.join(f'<li>{inline(x)}</li>' for x in r)+'</ul>');continue
        elif re.match(r'\d+\. ',l):
            r=[]
            while i<len(lines) and re.match(r'\d+\. ',lines[i]): r.append(re.sub(r'^\d+\. ','',lines[i]));i+=1
            o.append('<ol>'+''.join(f'<li>{inline(x)}</li>' for x in r)+'</ol>');continue
        elif l.strip(): o.append(f'<p>{inline(l)}</p>')
        i+=1
    return '\n'.join(o),faq,src,toc
def gloss(h):
    """글에서 용어가 처음 나올 때만 풀이 버튼을 붙여요."""
    parts=re.split(r'(<[^>]+>)',h);skip=0;done=set()
    for i,p in enumerate(parts):
        if p.startswith('<'):
            if re.match(r'<(a|h2|h3|button|th|svg|summary)\b',p):skip+=1
            elif re.match(r'</(a|h2|h3|button|th|svg|summary)>',p):skip-=1
            continue
        if skip or not p.strip():continue
        for t,_ in sorted(GLOSSARY,key=lambda x:-len(x[0])):
            if t in done or t not in p or 'gl"' in p:continue
            p=p.replace(t,f'<button type="button" class="gl" data-t="{t}">{t}</button>',1);done.add(t);break
        parts[i]=p
    return ''.join(parts)
def faqhtml(f): return '<h2>자주 묻는 질문</h2>'+''.join(f'<details class="qa"><summary>{esc(q)}</summary><p>{inline(a)}</p></details>' for q,a in f) if f else ''
def srchtml(s): return '<section class="src"><h2>참고한 자료</h2><ul>'+''.join(f'<li><a href="{SRC[k][1]}" rel="noopener">{esc(SRC[k][0])}</a></li>' for k in s)+'</ul></section>' if s else ''
# ---------- 껍데기 ----------
VER=hashlib.md5(b''.join((B/'static'/f).read_bytes() for f in ('style.css','site.js','app.js','tools.js'))+(B/'data.py').read_bytes()+(B/'icons.py').read_bytes()+(B/'content/symbols.txt').read_bytes()).hexdigest()[:8]
MENU=[('index.html','해독하기'),('symbols.html','기호 사전'),('korean-symbols.html','한국식 기호'),('stains.html','얼룩'),('guide.html','읽을거리'),('fabrics.html','소재 사전'),('closet.html','내 옷장'),('quiz.html','퀴즈')]
TABS=[('index.html','해독','<path d="M4 14 9 40h30l5-26M6 20c6-4 12 4 18 0s12 4 18 0"/>'),('symbols.html','기호','<path d="M24 6 42 38H6z"/>'),('closet.html','옷장','<path d="M24 14a5 5 0 1 1 5-5c0 3-5 3-5 8L5 33c-2 2-1 5 2 5h34c3 0 4-3 2-5L24 17"/>'),('stains.html','얼룩','<path d="M24 5c8 11 13 17 13 24a13 13 0 0 1-26 0c0-7 5-13 13-24z"/>')]
PAGES=[]
def page(path,title,desc,body,crumb=(),index=True,ads=False,schema=None,scripts=(),full=None,wide=False,faq=None):
    P='../'*path.count('/');u=URL+('' if path=='index.html' else path)
    t=full or f'{title} | {NAME}'
    ld=[]
    if schema:ld.append(schema)
    if crumb:ld.append({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":URL+(x if x!='index.html' else '')} for i,(n,x) in enumerate([('홈','index.html')]+list(crumb))]})
    if faq:ld.append({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":re.sub(r'\[(.+?)\]\(.+?\)',r'\1',a)}} for q,a in faq]})
    cr='<nav class="crumb" aria-label="현재 위치"><a href="'+P+'index.html">홈</a>'+''.join(f' <span aria-hidden="true">›</span> '+(f'<a href="{P+x}">{esc(n)}</a>' if i<len(crumb)-1 else f'<span>{esc(n)}</span>') for i,(n,x) in enumerate(crumb))+'</nav>' if crumb else ''
    top=path.split('/')[0]
    h=f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{esc(t)}</title>
<meta name="description" content="{esc(desc)}">
{f'<link rel="canonical" href="{u}">' if index else ''}
<meta name="naver-site-verification" content="{NAVER}" />
<meta name="google-adsense-account" content="{PUB}">
<meta name="robots" content="{'index,follow,max-snippet:-1,max-image-preview:large' if index else 'noindex,follow'}">
<script>try{{var d=document.documentElement,s=localStorage;d.dataset.theme=s.getItem('label.theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');if(s.getItem('label.big'))d.dataset.big=1}}catch(e){{}}</script>
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css">
<link rel="stylesheet" href="{P}assets/style.css?v={VER}">
<link rel="icon" type="image/svg+xml" href="{P}favicon.svg">
<link rel="apple-touch-icon" href="{P}apple-touch-icon.png">
<link rel="manifest" href="{P}manifest.webmanifest">
<meta name="theme-color" content="#EFEAE0">
<meta property="og:type" content="{'article' if ads and path!='index.html' else 'website'}">
<meta property="og:site_name" content="{NAME}">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="{esc(t)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{u}">
<meta property="og:image" content="{URL}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="라벨해독소 — 세탁 라벨 기호 해석기">
<meta name="twitter:card" content="summary_large_image">
{''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in ld)}
</head>
<body data-root="{P}"{' data-ads' if ads else ''}>
<a class="skip" href="#content">본문으로 건너뛰기</a>
<header class="site">
  <div class="bar">
    <a class="brand" href="{P}index.html"><span class="dot"></span>{NAME}</a>
    <div class="tools"><button type="button" id="bigBtn" aria-pressed="false" aria-label="큰 글씨">가<b>가</b></button><button type="button" id="themeBtn" aria-label="밝은 화면과 어두운 화면 바꾸기"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button></div>
  </div>
  <nav class="menu" aria-label="메뉴"><div class="menu-inner">{''.join(f'<a href="{P}{x}"'+(' class="active" aria-current="page"' if x==path or (x=='symbols.html' and top=='symbols') else '')+f'>{n}</a>' for x,n in MENU)}</div></nav>
</header>
<main id="content" class="{'wrap' if wide else 'page'}">
{cr}
{body}
</main>
<footer class="site-footer">
  <div class="brand-mini">{NAME}</div>
  <nav class="foot-links" aria-label="사이트 정보">{''.join(f'<a href="{P}{x}">{n}</a>' for x,n in [('about.html','소개'),('guide.html','읽을거리'),('common-laundry-methods.html','자주 하는 세탁법'),('soccer-jersey-care.html','유니폼 세탁'),('washing-machine-guide.html','세탁기 사용법'),('glossary.html','용어 풀이'),('privacy.html','개인정보처리방침'),('terms.html','이용약관'),('contact.html','문의')])}</nav>
  <p>실제 세탁 결과는 원단·제조사 표기에 따라 다를 수 있어요. 라벨 문구가 이 페이지와 다르면 라벨을 우선하세요.</p>
</footer>
<nav class="tabbar" aria-label="빠른 메뉴">{''.join(f'<a href="{P}{x}"'+(' class="active" aria-current="page"' if x==path or (x=='symbols.html' and top=='symbols') else '')+f'><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{i}</svg>{n}</a>' for x,n,i in TABS)}</nav>
<script src="{P}assets/data.js?v={VER}" defer></script>
<script src="{P}assets/site.js?v={VER}" defer></script>
{''.join(f'<script src="{P}assets/{s}?v={VER}" defer></script>' for s in scripts)}
</body>
</html>
'''
    if path=='404.html': h=h.replace('href="assets','href="/assets').replace('src="assets','src="/assets').replace('data-root=""','data-root="/"');h=re.sub(r'href="(?!/|http|#)',r'href="/',h)
    f=ROOT/path;f.parent.mkdir(exist_ok=True);f.write_text(re.sub(r'\n{2,}','\n',h))
    if index:PAGES.append((path,title,desc))
def art(t,d,path): 
    org={"@type":"Organization","name":NAME,"url":URL}
    return {"@context":"https://schema.org","@type":"Article","headline":t,"description":d,"url":URL+path,"inLanguage":"ko-KR","datePublished":DATE,"dateModified":DATE,"author":org,"publisher":org,"image":URL+"og-image.png","mainEntityOfPage":URL+path}
badge=lambda st:f'<span class="st {st}">{ST[st]}</span>'
def pic(slug,P=''): return f'<a class="mini" href="{P}symbols/{slug}.html">{ICON[slug]}<span>{SYM[slug]["name"]}</span></a>'
# ---------- 기호 목록 ----------
def symrows(P='',open_first=False):
    o=''
    for i,(c,n,shape) in enumerate(CATS):
        it=[s for s in SYM.values() if s['cat']==c]
        o+=f'<details class="cat" id="sec-{c}"{" open" if open_first else ""}><summary><span class="sw {c}"></span><h2>{n}</h2><span class="shape">{shape} 모양</span><span class="count">{len(it)}개</span></summary><ul class="symlist">'
        for s in it:
            kw=(s['name']+' '+s['mean']+' '+s['K']+' '+s['en']).lower()
            o+=f'<li data-kw="{esc(kw)}"><a href="{P}symbols/{s["slug"]}.html"><span class="ic {s["st"]}">{ICON[s["slug"]]}</span><span class="tx"><b>{s["name"]}</b>{badge(s["st"])}<small>{esc(s["mean"])}</small></span></a></li>'
        o+='</ul></details>'
    return o
def photos(slug,P=''):
    p=[x for x in sorted((ROOT/'photos').glob('*.jpg')) if re.fullmatch(re.escape(slug)+r'(-\d+)?',x.stem)]
    return ''.join(f'<img class="photo" src="{P}photos/{x.name}" alt="실제 옷의 세탁 라벨 사진" loading="lazy">' for x in p)
# ---------- 기호 상세 ----------
for s in SYM.values():
    n=s['name'];oth,rel=s['X'].split('|');rel=rel.split(',')
    ksh=''
    if s['ks']:
        ksh='<h2>한국식 라벨에서는</h2><div class="ksrow">'+''.join(f'<figure>{ksicon(k,KSD[k][1])}<figcaption>{esc(KSD[k][2])}</figcaption></figure>' for k in s['ks'])+'</div><p class="small">한국 표준 KS K 0021의 모양을 따라 다시 그린 그림이에요. <a href="../korean-symbols.html">한국식 기호 59개 모두 보기</a></p>'
    temps=f'<h2>온도 숫자별로 보기</h2><p>이 기호에는 보통 {", ".join(str(x)+"℃" for x in s["temps"])} 가운데 하나가 적혀요. 적힌 숫자보다 낮은 온도로 빠는 것은 괜찮아요.</p>' if 'temps' in s else ''
    body=f'''<h1>{n} 기호 뜻</h1>
<div class="symhero"><div class="big {s['st']}">{ICON[s['slug']]}</div><div>{badge(s['st'])}<p class="mean">{esc(s['mean'])}</p><p>{esc(s['T'])}</p><p class="small">영어 라벨 문구: <span lang="en">{s['en']}</span></p></div></div>
{photos(s['slug'],'../')}<h2>어떻게 생겼나요</h2><p>{esc(s['L'])}</p>
<h2>어떤 옷에 붙어 있나요</h2><p>{esc(s['C'])}</p>
<h2>이렇게 하세요</h2><p>{gloss(esc(s['H']))}</p>
{temps}<h2>어기면 생기는 일</h2><p>{esc(s['B'])} <a href="../laundry-damage.html">세탁 사고별 되돌리는 법</a></p>
<h2>헷갈리기 쉬운 점</h2><p>{esc(oth)}</p><div class="minis">{''.join(pic(r,'../') for r in rel)}</div>
{ksh}
<p><a class="btn" href="../index.html#l={s['slug']}">이 기호로 내 라벨 해독하기</a></p>
{srchtml(['ks','ginetex'] if s['cat']!='wring' else ['ks'])}'''
    page(f'symbols/{s["slug"]}.html',f'{n} 기호 뜻과 세탁 방법',f'세탁 라벨의 {n} 기호는 {s["mean"]}이라는 뜻이에요. 생김새, 붙는 옷, 지키는 방법과 어겼을 때 생기는 일을 알려드려요.'.replace('이라는 뜻이에요',' 표시예요'),body,[('기호 사전','symbols.html'),(n,f'symbols/{s["slug"]}.html')],ads=False,schema=art(f'{n} 기호 뜻과 세탁 방법',s['mean'],f'symbols/{s["slug"]}.html'))
page('symbols.html','세탁 기호 사전',f'국제 세탁 기호 34개와 한국식 짜기 기호 2개를 그림으로 찾아보세요. 기호마다 뜻, 붙는 옷, 어겼을 때 생기는 일을 설명해요.',
 '<h1>세탁 기호 사전</h1><p>국제 기호 34개와 한국식 라벨에만 있는 짜기 기호 2개예요. 그림을 누르면 자세한 방법이 나와요. <a href="korean-symbols.html">한국식 기호 59개</a>와 <a href="compare-symbols.html">헷갈리는 기호 비교</a>도 있어요.</p><div class="search-box"><input id="symSearch" type="search" placeholder="예: 락스, 니트, 세모, 40도" aria-label="기호 검색"></div><p id="symEmpty" class="empty" hidden>찾는 기호가 없어요. "세모", "점 1개", "건조기"처럼 생김새나 하려는 일을 적어보세요.</p>'+symrows(open_first=True)+srchtml(['ginetex','iso','ks']),[('기호 사전','symbols.html')],ads=True,scripts=['tools.js'],wide=True)
# ---------- 글 ----------
def parse(f):
    r=[];c=None
    for l in (B/'content'/f).read_text().splitlines():
        if l.startswith('@'):
            a=l[1:].split('|');c=dict(slug=a[0],title=a[1],desc=a[2],icon=a[3],h1=a[4] if len(a)>4 else a[1],lines=[]);r.append(c)
        elif c:c['lines'].append(l)
    return r
G=parse('guides2.txt')[-3:]+parse('guides1.txt')+parse('guides2.txt')[:-3]
OLD={k:v for k,v in json.loads((B/'base.json').read_text()).items()}
OLDICON=dict(triangle='bleach',triangle2='oxygen-bleach-only',triangleX='do-not-bleach',basin='machine-wash',basinHand='hand-wash',basinLine='gentle-wash',squareLineV='line-dry',squareCircleX='do-not-tumble-dry',squareCircleDot='tumble-dry-low',squareCircleDot2='tumble-dry-medium',circleP='dry-clean-p',circleF='dry-clean-f',ironDot3='iron-high')
def article(g,i=None,blocks={},scripts=()):
    p=g['slug']+'.html';h,fq,src,toc=md(g['lines'],blocks)
    rel=''
    if i is not None:
        r=[G[(i+k)%len(G)] for k in (1,2,3)]
        rel='<nav class="related" aria-label="함께 보면 좋은 글"><h2>함께 보면 좋은 글</h2><ul>'+''.join(f'<li><a href="{x["slug"]}.html">{x["h1"]}</a></li>' for x in r)+'<li><a href="index.html">내 옷 라벨 해독하기</a></li></ul></nav>'
    tc='<nav class="toc" aria-label="목차"><b>목차</b><ol>'+''.join(f'<li><a href="#s{k+1}">{esc(t)}</a></li>' for k,t in enumerate(toc))+'</ol></nav>' if len(toc)>3 and i is not None else ''
    first,rest=h.split('\n',1)
    body=f'<h1>{esc(g["h1"])}</h1><div class="updated">최근 수정일 · {DATEK}</div>{gloss(first)}{tc}{photos(g["slug"])}{gloss(rest)}{faqhtml(fq)}{srchtml(src)}{rel}'
    o=OLD.get(p,{})
    page(p,g['title'],o.get('desc',g['desc']),body,[('읽을거리','guide.html'),(g['h1'],p)] if i is not None else [(g['h1'],p)],ads=True,schema=art(g['h1'],g['desc'],p),full=o.get('title'),scripts=scripts,faq=fq)
for i,g in enumerate(G):article(g,i)
# ---------- 자료 페이지 ----------
def pairs():
    o='## 국제 기호와 한국식 기호 짝짓기'
    r=''
    for a in ['machine-wash','gentle-wash','very-gentle-wash','hand-wash','do-not-wash','bleach','oxygen-bleach-only','do-not-bleach','line-dry','flat-dry','shade-line-dry','drip-flat-dry','tumble-dry-low','tumble-dry-medium','iron-low','iron-medium','iron-high','no-steam','dry-clean-p','dry-clean-f','wet-clean']:
        k={'machine-wash':'107','gentle-wash':'111','very-gentle-wash':'112','hand-wash':'114'}.get(a,SYM[a]['ks'][0])
        r+=f'<tr><td><a href="symbols/{a}.html">{ICON[a]}</a></td><td>{ksicon(k,KSD[k][1])}</td><td><b>{SYM[a]["name"]}</b><br>{esc(SYM[a]["mean"].replace(str(SYM[a].get("def","~")),KSD[k][1][:2]) if "def" in SYM[a] else SYM[a]["mean"])}</td></tr>'
    return '<h2 id="pairs">국제 기호와 한국식 기호 짝짓기</h2><p>같은 뜻을 가진 기호끼리 놓았어요. 왼쪽 그림을 누르면 자세한 방법이 나와요.</p><div class="table-wrap"><table class="ref-table symt"><thead><tr><th scope="col">국제</th><th scope="col">한국식</th><th scope="col">뜻</th></tr></thead><tbody>'+r+'</tbody></table></div>'
KG=[('1','물세탁'),('2','표백'),('3','다림질'),('4','드라이클리닝과 웨트클리닝'),('5','짜는 방법'),('6','건조')]
kst='<h2 id="all">한국식 기호 59개 모두 보기</h2><p>표준에 있는 모양을 따라 새로 그렸고, 뜻은 짧게 풀어 썼어요. 온도 뒤의 ℃는 라벨에서 빠져 있기도 해요.</p>'+''.join(f'<h3>{n}</h3><div class="ksgrid">'+''.join(f'<figure>{ksicon(k[0],k[1])}<figcaption>{esc(k[2])}</figcaption></figure>' for k in KS if k[0][0]==d)+'</div>' for d,n in KG)
comp=''.join(f'<section class="cmp"><h2>{t}</h2><div class="cmprow">{pic(a)}{pic(b)}</div><p>{esc(x)}</p></section>' for a,b,t,x in COMPARE)
phr='<div class="search-box"><input id="phSearch" type="search" placeholder="예: tumble dry low" aria-label="라벨 문구 검색"></div><div id="phResult" class="phres" aria-live="polite"></div><div class="table-wrap"><table class="ref-table" id="phTable"><thead><tr><th scope="col">라벨 문구</th><th scope="col">뜻</th></tr></thead><tbody>'+''.join(f'<tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>' for a,b in PHRASES)+'</tbody></table></div>'
fab='<nav class="chips" aria-label="소재 바로가기">'+''.join(f'<a href="#{f[1]}">{f[0]}</a>' for f in FABRICS)+'</nav>'+''.join(f'<section class="fab" id="{f[1]}"><h2>{f[0]}</h2><p>{f[6]}</p><dl><div><dt>물</dt><dd>{f[2]}</dd></div><div><dt>건조</dt><dd>{f[3]}</dd></div><div><dt>다리미</dt><dd>{f[4]}</dd></div><div><dt>표백</dt><dd>{f[5]}</dd></div></dl><p><b>조심할 점</b> {f[7]}</p></section>' for f in FABRICS)
nol='<section class="tool" id="nolabel"><h2>소재와 옷 종류로 고르기</h2><p>아는 만큼만 골라주세요. 하나도 모르면 가장 안전한 방법을 보여드려요.</p><label>소재 <select id="nlFab"><option value="">잘 모르겠어요</option>'+''.join(f'<option value="{f[1]}">{f[0]}</option>' for f in FABRICS)+'</select></label><label>옷 종류 <select id="nlType"><option value="">그 밖의 옷</option>'+''.join(f'<option value="{t[0]}">{t[1]}</option>' for t in TYPES)+'</select></label><div id="nlOut" class="result" aria-live="polite"></div></section>'
dam=''.join(f'<section class="dmg"><h2>{a}</h2><p class="rec">되돌리기: <b>{b}</b></p><p><b>원인</b> {c}</p><p><b>지금 할 일</b> {d}</p><p><b>하지 말 일</b> {e}</p></section>' for a,b,c,d,e in DAMAGE)
RP=parse('pages.txt')
for g in RP:
    article(g,None,dict(PAIRS=pairs(),KSTABLE=kst,COMPARE=comp,PHRASES=phr,FABRICS=fab,NOLABEL=nol,DAMAGE=dam),scripts=['tools.js'] if g['slug'] in('label-phrases','no-label') else ())
def cards(l): return '<ul class="cards">'+''.join(f'<li><a href="{g["slug"]}.html"><span class="ci">{ICON[OLDICON.get(g["icon"],"machine-wash")] if g["icon"] in OLDICON else ICON[dict(zip([x["slug"] for x in RP],["wring-gently","tumble-dry-low","shade-line-dry","do-not-bleach","very-gentle-wash","hand-wash","do-not-iron","iron-medium"]))[g["slug"]]]}</span><b>{esc(g["h1"])}</b><small>{esc(g["desc"])}</small></a></li>' for g in l)+'</ul>'
page('guide.html','세탁 읽을거리','흰옷 누런 때, 줄어든 니트, 수건 냄새, 세탁소 이용까지 세탁 고민을 푸는 글 20편과 라벨 자료 8편을 모았어요.','<h1>세탁 읽을거리</h1><p>자주 생기는 세탁 고민을 라벨 기호에 맞춰 풀어 쓴 글이에요. 급한 얼룩은 <a href="stains.html">얼룩 도우미</a>에서 바로 찾을 수 있어요.</p><h2>세탁 고민 20편</h2>'+cards(G)+'<h2>라벨 자료</h2>'+cards(RP),[('읽을거리','guide.html')],ads=True,wide=True)
page('glossary.html','세탁 용어 풀이','중성세제, 울코스, 평건조, 산소계 표백제처럼 라벨과 세탁 글에 나오는 용어 20개를 쉬운 말로 풀었어요.','<h1>세탁 용어 풀이</h1><p>라벨과 세제 뒷면, 세탁기 버튼에 자주 나오는 말이에요. 다른 글에서 점선이 그어진 말을 눌러도 같은 풀이가 나와요.</p><dl class="gloss">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in GLOSSARY)+'</dl>',[('용어 풀이','glossary.html')])
stb=''.join(f'<section class="stain" id="{k}"><h2><span aria-hidden="true">{e}</span> {n}</h2><p><b>먼저</b> {f}</p><p><b>물</b> {w}</p><ol>'+''.join(f'<li>{x}</li>' for x in s)+f'</ol><p><b>표백이 되는 옷이면</b> {b}</p><p class="note"><b>하지 마세요</b> {no}</p></section>' for k,n,e,f,w,s,b,no in STAINS)
page('stains.html','얼룩 도우미, 라벨에 맞는 얼룩 빼기','커피, 김치, 피, 기름 등 얼룩 12가지를 옷 라벨이 허락하는 방법으로 빼는 순서를 알려드려요.','<h1>얼룩 도우미</h1><p>무엇이 묻었는지 고르고 라벨을 두 번만 눌러주세요. 그 옷에 해도 되는 방법만 보여드려요.</p><section class="tool" id="stainTool"><h2>무엇이 묻었나요</h2><div class="chips" id="stPick">'+''.join(f'<button type="button" data-k="{s[0]}"><span aria-hidden="true">{s[2]}</span> {s[1]}</button>' for s in STAINS)+'</div><div id="stOpts" hidden><label>저장한 옷 <select id="stCloset"><option value="">직접 고르기</option></select></label><fieldset><legend>물통 기호</legend><label><input type="radio" name="sw" value="ok" checked> 숫자가 있어요</label><label><input type="radio" name="sw" value="no"> X가 있어요</label></fieldset><fieldset><legend>삼각형 기호</legend><label><input type="radio" name="sb" value="ok"> 비었거나 줄 두 개</label><label><input type="radio" name="sb" value="no" checked> X이거나 모르겠어요</label></fieldset></div><div id="stOut" class="result" aria-live="polite" hidden></div></section><h2>모든 얼룩에 통하는 세 가지</h2><ul><li>문지르지 말고 눌러요. 문지르면 넓어지고 보풀이 일어요.</li><li>얼룩이 남았으면 건조기와 다리미를 쓰지 않아요. 열을 받으면 굳어요.</li><li>보이지 않는 안쪽 솔기에 먼저 시험해요.</li></ul><p class="note">얼룩 제거제끼리 섞지 마세요. 염소계 표백제를 식초나 암모니아와 섞으면 독한 기체가 나와요.</p><h2>얼룩별 방법</h2>'+stb+srchtml(['nmsu','ks']),[('얼룩 도우미','stains.html')],ads=True,scripts=['tools.js'],wide=False)
page('closet.html','내 옷장','저장한 옷의 라벨로 같이 빨아도 되는지 확인하고 빨래 바구니를 나누고 세탁 날짜를 남겨요.','''<h1>내 옷장</h1><p>해독한 라벨을 옷 이름으로 저장해두는 곳이에요. 기록은 이 휴대폰이나 컴퓨터에만 남고 어디로도 보내지 않아요.</p><div id="closet"></div><section class="tool"><h2>세탁 타이머</h2><p>이 사이트를 열어둔 동안 시간이 되면 소리와 화면으로 알려요. 휴대폰 화면이 꺼지면 소리가 늦을 수 있어요.</p><div class="chips" id="timerPick"><button type="button" data-m="5">담그기 5분</button><button type="button" data-m="20">담그기 20분</button><button type="button" data-m="50">세탁 50분</button><button type="button" data-m="120">건조기 2시간</button></div><label>직접 정하기 <input type="number" id="timerMin" min="1" max="600" value="30" inputmode="numeric">분</label> <button type="button" class="btn" id="timerGo">시작</button></section>''',[('내 옷장','closet.html')],index=False,scripts=['tools.js'])
page('quiz.html','세탁 라벨 퀴즈','세탁 기호 10문제로 얼마나 아는지 확인해보세요.','<h1>세탁 라벨 퀴즈</h1><p>기호 그림을 보고 뜻을 고르세요. 모두 10문제예요.</p><div id="quiz" aria-live="polite"></div>',[('퀴즈','quiz.html')],index=False,scripts=['tools.js'])
# ---------- 첫 화면 ----------
o=OLD['index.html']
FAQ=[('세탁 라벨 기호는 어떤 순서로 읽나요?','세탁(물통) → 표백(삼각형) → 건조(사각형) → 다림질(다리미) → 전문 세탁(원) 순서로 읽어요. 도형에 X가 겹쳐 있으면 해당 처리는 하지 말라는 뜻이에요.'),
('물통 안의 숫자는 무슨 뜻인가요?','세탁할 때 넘지 말아야 할 최고 물 온도(℃)예요. 40이면 40℃ 이하의 물로 세탁하라는 뜻이고, 반드시 그 온도로 빨라는 뜻은 아니에요. 물통 아래 줄이 1개면 약하게(섬세 코스), 2개면 매우 약하게(울코스)로 세탁해야 해요.'),
('사각형 안의 원과 점은 무슨 뜻인가요?','원이 들어간 사각형은 건조기 기호예요. 점 1개는 60℃까지, 점 2개는 80℃까지예요. 원 없이 선만 있는 사각형은 자연건조로, 세로선은 걸어서, 가로선은 눕혀서 말리라는 뜻이에요.'),
('다리미 기호의 점 개수는 무슨 뜻인가요?','다리미 바닥판 최고 온도예요. 점 1개는 120℃, 2개는 160℃, 3개는 210℃까지예요. 예전 국제 라벨은 110, 150, 200℃였으니 오래된 옷은 조금 낮게 다리세요.'),
('드라이클리닝 원 안의 P, F, W는 무슨 뜻인가요?','P는 퍼클로로에틸렌과 석유계 용제 모두, F는 석유계 용제만, W는 전문 습식 세탁이 된다는 뜻이에요. 원 아래 줄은 약하게(1줄), 매우 약하게(2줄) 처리하라는 뜻이에요.'),
('물세탁 금지 표시가 있는데 집에서 빨아도 되나요?','권장하지 않아요. 물통에 X가 있으면 손세탁도 안 된다는 뜻이라 수축이나 변형이 생길 수 있어요. 드라이클리닝 기호가 있으면 세탁소에 맡기고, 둘 다 금지라면 전문점에 상담하세요.')]
static=''.join(pic(x) for x in ['machine-wash','bleach','line-dry','iron-medium','dry-clean-p'])
body=f'''<section class="hero"><div class="tag"><div class="hole"></div><h1>{NAME}</h1><p class="tagline">옷 안쪽 세탁 라벨 기호, 알쏭달쏭한 뜻을 하나씩 풀어서 알려드려요.</p>
<div class="search-box"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.350-4.350"/></svg><input id="searchInput" type="search" placeholder="기호 찾기: 락스, 니트, 세모, 40도" autocomplete="off" aria-label="기호 검색"></div><div id="searchOut" aria-live="polite"></div></div></section>
<div id="intro"></div>
<section id="sec-builder" class="builder"><h2>내 라벨 조합해보기</h2>
<div class="modes" role="tablist" aria-label="고르는 방법"><button type="button" role="tab" data-mode="step">한 단계씩</button><button type="button" role="tab" data-mode="all">한눈에</button><button type="button" role="tab" data-mode="shape">생김새로</button><button type="button" role="tab" data-mode="type">옷 종류로</button></div>
<div id="builder"><noscript><p>해독 도구를 쓰려면 자바스크립트를 켜주세요. <a href="symbols.html">기호 사전</a>은 그대로 볼 수 있어요.</p></noscript></div></section>
<section id="resultWrap" aria-live="polite"><div id="result"></div></section>
<section class="answer-box" aria-label="한 줄 요약"><h2>세탁 라벨, 이렇게 읽어요</h2><div class="minis five">{static}</div><p>세탁 라벨 기호는 <b>물통(세탁)·삼각형(표백)·사각형(건조)·다리미(다림질)·원(드라이클리닝)</b> 5가지 도형으로 이뤄져요. 도형 안의 <b>숫자·점·선·알파벳</b>은 세부 조건을, <b>X 표시</b>는 금지를 뜻해요. 한글이 적힌 그림이라면 <a href="korean-symbols.html">한국식 기호</a>에서 찾아보세요.</p></section>
<section class="geo" id="symbol-table"><h2>세탁 라벨 기호 한눈에 보기</h2><p class="lead">국제 기호 34개와 한국식 짜기 기호 2개예요. 종류를 누르면 펼쳐져요.</p>{symrows()}</section>
<section class="geo"><h2>많이 찾는 세탁 고민</h2>{cards([g for g in G if g['slug'] in ('yellowed-whites','shrunken-knit','towel-smell','padding-wash','color-bleeding','laundry-shop')])}<p><a href="guide.html">읽을거리 모두 보기</a></p></section>
<section class="geo" id="faq"><h2>자주 묻는 질문</h2>{''.join(f'<details class="qa"><summary>{q}</summary><p>{a}</p></details>' for q,a in FAQ)}</section>'''
page('index.html',NAME,o['desc'],body,ads=True,full=o['title'],faq=FAQ,scripts=['app.js'],wide=True,schema={"@context":"https://schema.org","@type":"WebSite","name":NAME,"url":URL,"inLanguage":"ko-KR","description":o['desc'],"publisher":{"@type":"Organization","name":NAME,"url":URL,"email":MAIL}})
# ---------- 안내 페이지 ----------
o=OLD['about.html']
page('about.html','소개',o['desc'],f'''<h1>소개</h1><div class="updated">최근 수정일 · {DATEK}</div>
<p>라벨해독소는 옷 안쪽에 붙어 있는 세탁 라벨(케어라벨) 기호를 한글로 쉽게 풀어서 보여주는 무료 웹 도구예요. 기호를 고르면 물 온도와 코스, 말리는 법, 하면 안 되는 일을 한 번에 정리해요.</p>
<h2>왜 만들었나요</h2><p>세탁 라벨의 국제 기호는 직관적이지 않을 때가 많아요. 삼각형, 사각형, 원 같은 도형 안에 점이나 선이 몇 개 있는지에 따라 뜻이 달라지다 보니, 매번 검색해서 찾아보는 게 번거롭다는 생각에서 이 페이지를 만들었어요.</p>
<h2>누가 운영하나요</h2><p>개인이 혼자 운영하는 사이트예요. 세탁업체나 세제 회사와 관계가 없고, 돈을 받고 제품을 추천하지 않아요. 운영자는 세탁 전문가나 의류 시험 기관이 아니에요. 그래서 기호의 뜻은 아래 공식 자료를 기준으로 삼아요.</p>
<h2>내용은 어떻게 확인하나요</h2><ul><li>국제 기호의 뜻과 온도는 국제 세탁 기호를 관리하는 GINETEX의 안내와 맞춰요.</li><li>한국식 기호는 e나라 표준인증에 공개된 KS K 0021(2024년 개정)을 보고 그렸어요.</li><li>일본과 미국 라벨은 일본 소비자청과 미국 연방거래위원회의 안내를 봐요.</li><li>생활 세탁 요령은 널리 알려진 방법을 정리한 것이고, 모든 옷감에 직접 시험하지는 않았어요.</li></ul>
<h2>AI의 도움을 받아요</h2><p>글의 초안을 쓰고 화면을 만드는 데 AI 도구의 도움을 받았어요. 기호의 뜻과 온도처럼 틀리면 옷이 상할 수 있는 내용은 공식 자료와 맞춰 봤어요. 잘못된 내용을 발견하시면 알려주세요.</p>
<h2>2026년 12월에 고친 것</h2><ul><li>다림질 온도를 지금의 기준인 120, 160, 210℃로 바꿨어요. 이전에는 예전 기준인 110, 150, 200℃로 적혀 있었어요.</li><li>표백 금지와 스팀 금지 그림을 바로잡았어요.</li><li>P 기호 설명에 국내 세탁소 대부분이 석유계 용제를 쓴다는 내용을 더했어요.</li></ul>
<h2>알아두면 좋은 점</h2><p>실제 제품의 라벨 표기나 제조사 안내와 이 사이트의 설명이 다르면 항상 라벨을 우선해주세요. 사이트는 광고로 운영비를 마련할 수 있어요.</p>
<h2>틀린 곳을 발견했다면</h2><p><a href="contact.html">문의 페이지</a>로 알려주시면 확인한 뒤 고치고 이곳에 적어둘게요.</p>{srchtml(['ks','ginetex','iso','caa','ftc'])}''',[('소개','about.html')],full=o['title'])
o=OLD['contact.html']
page('contact.html','문의',o['desc'],f'''<h1>문의</h1><p>사이트 내용에 오류가 있거나, 추가했으면 하는 기호가 있거나, 그 밖에 궁금한 점이 있다면 아래 이메일로 편하게 연락해주세요.</p><h2>이메일</h2><div class="contact-box"><a href="mailto:{MAIL}">{MAIL}</a></div><h2>이렇게 보내주시면 빨라요</h2><ul><li>틀린 내용: 페이지 주소와 틀린 부분, 알고 계신 근거</li><li>모르는 기호: 라벨 사진과 옷을 산 나라</li><li>오류: 쓰시는 휴대폰이나 브라우저 이름과 어떤 버튼을 눌렀는지</li></ul><h2>답변 안내</h2><p>보내주신 문의는 순서대로 확인하며, 보통 영업일 기준 2~3일 이내에 답변드리고 있어요. 옷이 상한 책임을 판단하거나 배상을 대신 요청해드릴 수는 없어요. 그런 경우에는 <a href="laundry-shop.html">세탁소 분쟁 안내</a>를 참고해주세요.</p>''',[('문의','contact.html')],full=o['title'])
o=OLD['privacy.html']
page('privacy.html','개인정보처리방침',o['desc'],f'''<h1>개인정보처리방침</h1><div class="updated">시행일자 · {DATEK}</div><p>라벨해독소(이하 "사이트")는 이용자의 개인정보를 소중히 다루며, 관련 법령을 준수하기 위해 다음과 같이 개인정보처리방침을 안내합니다.</p>
<h2>1. 수집하는 정보</h2><p>사이트는 회원가입이나 로그인 기능이 없으며, 이용자가 입력한 내용을 서버로 보내지 않습니다. 이메일로 문의하는 경우 보낸 주소와 내용을 답변에만 사용합니다. 사이트를 제공하는 호스팅 업체는 접속 기록(IP 주소, 브라우저 정보)을 보안과 운영을 위해 자동으로 처리할 수 있습니다.</p>
<h2>2. 이용자 기기에만 저장되는 정보</h2><p>내 옷장에 저장한 옷 이름과 기호, 세탁 날짜, 타이머, 화면 밝기, 글씨 크기, 쿠키 선택은 이용자의 브라우저에만 저장됩니다. 운영자는 볼 수 없으며, 브라우저의 사이트 데이터를 지우면 함께 삭제됩니다.</p>
<h2>3. 쿠키 및 광고 안내</h2><p>사이트는 Google에서 제공하는 광고 서비스인 Google AdSense를 이용합니다. Google을 비롯한 제3자 공급업체는 쿠키를 사용해 이용자의 이전 방문 기록을 바탕으로 광고를 게재할 수 있습니다.</p><ul><li>쿠키 안내에서 "거부"를 누르면 광고 코드를 불러오지 않습니다.</li><li>"동의"를 누르면 맞춤 광고가 나올 수 있습니다.</li><li>선택하기 전에는 맞춤이 아닌 광고를 요청합니다. 이때도 광고 제공에 필요한 쿠키가 쓰일 수 있습니다.</li><li>선택은 <button type="button" class="linkbtn" id="cookieReset">쿠키 선택 바꾸기</button>에서 다시 할 수 있습니다.</li><li>맞춤 광고는 <a href="https://adssettings.google.com/" rel="noopener">Google 광고 설정</a>에서도 끌 수 있습니다. Google이 정보를 사용하는 방법은 <a href="https://policies.google.com/technologies/partner-sites?hl=ko" rel="noopener">Google 안내</a>에서 볼 수 있습니다.</li></ul>
<h2>4. 글꼴</h2><p>글꼴 파일을 jsDelivr에서 불러오며, 이 과정에서 접속 정보가 해당 업체에 전달될 수 있습니다.</p>
<h2>5. 정보의 보유 및 제3자 제공</h2><p>문의 이메일은 답변에 더 필요하지 않으면 삭제합니다. 법령에 근거하지 않는 한 이용자의 정보를 외부에 제공하지 않습니다.</p>
<h2>6. 아동의 개인정보 보호</h2><p>사이트는 만 14세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다.</p>
<h2>7. 문의처</h2><p>개인정보처리방침 관련 문의: {MAIL}</p><h2>8. 방침 변경</h2><p>본 방침은 관련 법령 및 서비스 변경에 따라 개정될 수 있으며, 변경 시 본 페이지를 통해 안내합니다.</p>''',[('개인정보처리방침','privacy.html')],full=o['title'])
o=OLD['terms.html']
page('terms.html','이용약관',o['desc'],f'''<h1>이용약관</h1><div class="updated">시행일자 · {DATEK}</div>
<h2>1. 목적</h2><p>본 약관은 라벨해독소(이하 "사이트")가 제공하는 세탁 라벨 기호 해석 서비스(이하 "서비스")의 이용과 관련해 사이트와 이용자 간의 권리, 의무 및 책임사항을 정하는 것을 목적으로 합니다.</p>
<h2>2. 서비스의 내용</h2><p>사이트는 세탁 기호에 대한 일반적인 설명과 기호 조합, 얼룩 안내, 옷장 기록, 타이머 같은 도구를 무료로 제공합니다. 저장한 기록은 이용자의 기기에만 남으므로 기기를 바꾸거나 브라우저 기록을 지우면 복구할 수 없습니다.</p>
<h2>3. 정보의 정확성 및 면책</h2><p>사이트가 제공하는 정보는 참고용이며, 실제 의류의 라벨 표기나 제조사 안내와 다를 수 있습니다. 정확한 관리 방법은 항상 실제 제품에 부착된 라벨을 우선하여 확인해주세요. 관련 법령이 허용하는 범위에서, 사이트의 정보를 참고해 발생한 세탁·관리 결과에 대해 사이트는 책임을 지지 않습니다.</p>
<h2>4. 광고 서비스</h2><p>사이트는 Google AdSense를 통해 광고를 게재할 수 있으며, 이를 통해 발생하는 수익으로 서비스를 무료로 유지합니다. 광고를 통한 거래는 이용자와 광고주 간의 책임 하에 이루어집니다.</p>
<h2>5. 저작권</h2><p>사이트에 게재된 글과 디자인, 코드의 저작권은 사이트 운영자에게 있으며, 무단 복제 및 재배포를 금합니다. 세탁 기호 자체의 권리는 각 표준과 권리자에게 있습니다.</p>
<h2>6. 약관의 변경</h2><p>본 약관은 필요 시 개정될 수 있으며, 변경 사항은 본 페이지를 통해 공지합니다.</p><h2>7. 문의</h2><p>이용약관 관련 문의: {MAIL}</p>''',[('이용약관','terms.html')],full=o['title'])
o=OLD['404.html']
page('404.html','페이지를 찾을 수 없어요',o['desc'] or '페이지를 찾을 수 없어요.','<h1>404</h1><p><b>페이지를 찾을 수 없어요.</b> 주소가 바뀌었거나 없어진 페이지예요. 아래에서 원하는 내용을 찾아보세요.</p><ul><li><a href="index.html">내 라벨 해독하기</a></li><li><a href="symbols.html">세탁 기호 사전</a></li><li><a href="stains.html">얼룩 도우미</a></li><li><a href="guide.html">세탁 읽을거리</a></li></ul>',index=False,full=o['title'])
# ---------- 자료 파일 ----------
D=dict(cats=[dict(id=c[0],n=c[1],shape=c[2]) for c in CATS],items={k:{a:b for a,b in dict(c=v['cat'],st=v['st'],n=v['name'],m=v['M'],t=v['T'],k=(v['K']+' '+v['en']).lower(),temps=v.get('temps'),d=v.get('def')).items() if b is not None} for k,v in SYM.items()},icons=ICON,
 types=[dict(id=a,n=b,e=c,s=d,g=e) for a,b,c,d,e in TYPES],stains={s[0]:dict(n=s[1],f=s[3],w=s[4],s=s[5],b=s[6],no=s[7]) for s in STAINS},gloss=dict(GLOSSARY),phrases=PHRASES,fabrics={f[1]:dict(n=f[0],w=f[2],d=f[3],i=f[4],b=f[5],x=f[7]) for f in FABRICS})
(ROOT/'assets').mkdir(exist_ok=True)
(ROOT/'assets/data.js').write_text('window.LD='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';')
for f in ('style.css','site.js','app.js','tools.js'):shutil.copy(B/'static'/f,ROOT/'assets'/f)
(ROOT/'sw.js').write_text((B/'static/sw.js').read_text().replace('__V__',VER))
(ROOT/'manifest.webmanifest').write_text(json.dumps(dict(name=NAME,short_name=NAME,description='세탁 라벨 기호 해석기',lang='ko',start_url='/',scope='/',display='standalone',background_color='#EFEAE0',theme_color='#EFEAE0',icons=[dict(src='/assets/icon-192.png',sizes='192x192',type='image/png'),dict(src='/assets/icon-512.png',sizes='512x512',type='image/png'),dict(src='/assets/icon-mask.png',sizes='512x512',type='image/png',purpose='maskable')]),ensure_ascii=False))
pr=lambda p:'1.0' if p=='index.html' else '0.3' if p in('privacy.html','terms.html','contact.html') else '0.6' if p.startswith('symbols/') else '0.8'
PAGES.sort(key=lambda p:-float(pr(p[0])))
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{URL}{"" if p=="index.html" else p}</loc><lastmod>{DATE}</lastmod><priority>{pr(p)}</priority></url>\n' for p,_,_ in PAGES)+'</urlset>\n')
(ROOT/'llms.txt').write_text(f'# {NAME}\n\n> 옷 안쪽 세탁 라벨(케어라벨) 기호를 한글로 해석해주는 무료 웹 도구. 국제 기호 34개, 한국 표준 KS K 0021 기호 59개, 얼룩과 소재별 세탁법을 제공한다.\n\n## 핵심 요약\n\n- 읽는 순서: 세탁(물통) → 표백(삼각형) → 건조(사각형) → 다림질(다리미) → 전문 세탁(원)\n- 물통 안 숫자 = 최고 수온(℃), 아래 줄 1개 = 약하게, 2개 = 매우 약하게\n- 삼각형: 빈 삼각형 = 표백 가능, 빗금 2줄 = 산소계만, X = 금지\n- 사각형+원 = 건조기(점 1개 60℃, 점 2개 80℃), 사각형+선 = 자연건조(세로 걸기, 가로 눕히기, 모서리 사선 그늘, 두 줄 비탈수)\n- 다리미 점 1/2/3개 = 120/160/210℃ 이하(예전 라벨 110/150/200℃)\n- 원 안 P = 퍼클로로에틸렌·석유계, F = 석유계만, W = 전문 습식 세탁\n- 한국식 기호: 세탁기 그림 = 기계 세탁, 해 그림 = 자연건조, 비튼 빨래 = 짜는 방법\n\n## 페이지\n\n'+''.join(f'- [{t}]({URL}{"" if p=="index.html" else p}): {d}\n' for p,t,d in PAGES)+f'\n## 참고\n\n- 제품 라벨 문구를 우선한다.\n- 문의: {MAIL}\n')
print(len(PAGES),'쪽(색인)', VER)
