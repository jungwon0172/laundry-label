"""세탁 기호 그림. 모두 직접 그린 SVG예요. 국제 기호는 ISO 3758, 한국식은 KS K 0021의 모양을 따랐어요."""
X='<path d="M5 5 43 43M43 5 5 43"/>'
def svg(b,cls='sym'):
    return f'<svg class="{cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{b}</svg>'
def txt(s,x=24,y=31,size=13,cls=''):
    return f'<text{" class="+chr(34)+cls+chr(34) if cls else ""} x="{x}" y="{y}" font-size="{size}" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">{s}</text>'
TUB='<path d="M4 10 9 38h30l5-28"/><path d="M5.5 16c3-2.6 6-2.6 9.2 0s6.200 2.600 9.300 0 6.200-2.600 9.300 0 6.200 2.600 9.200 0"/>'
def bars(n,y=43): return ''.join(f'<path d="M10 {y+i*4}h28"/>' for i in range(n))
def dots(n,y,gap=7): 
    s=24-(n-1)*gap/2
    return ''.join(f'<circle cx="{s+i*gap}" cy="{y}" r="2.300" fill="currentColor" stroke="none"/>' for i in range(n))
TRI='<path d="M24 6 44 41H4z"/>'
SQ='<rect x="5" y="5" width="38" height="38" rx="1.500"/>'
SQC=SQ+'<circle cx="24" cy="24" r="15"/>'
IRON='<path d="M15 10h20c2.200 0 3.300 1 3.700 3l4.300 25H4c0-10 7-17 17-17h18.800"/>'
SHADE='<path d="M6 17 17 6M6 25 25 6"/>'
HAND='<path d="M33 3 25 14c-2 2.500-6 3-8.500 5.500L13 24M37 7l-5 9c1 3-.500 6-3 8l-7 5M13 24c1.500 1.500 3.500.500 5-1l3-2.500M17 27.500c1.500 1.200 3.200.300 4.500-1"/>'
CIR='<circle cx="24" cy="22" r="18"/>'
def tub(n=40,b=0): return svg(TUB+txt(n,24,33,14,'num')+bars(b))
def circ(l='',b=0,x=False): 
    return svg('<circle cx="24" cy="21" r="17"/>'+(txt(l,24,27.5,18) if l else '')+''.join(f'<path d="M9 {42+i*4}h30"/>' for i in range(b))+('<path d="M6 3 42 39M42 3 6 39"/>' if x else ''))
def lines(v,n,shade=False):
    ps={1:[24],2:[18,30]}[n]
    return svg(SQ+''.join(f'<path d="M{p} 11v26"/>' if v else f'<path d="M11 {p}h26"/>' for p in ps)+(('<path d="M5 14 14 5M5 21 21 5"/>') if shade else ''))
TWIST='<path d="M3 19c0-3 2-5 5-5 7 0 10 3 16 3s9-3 16-3c3 0 5 2 5 5v10c0 3-2 5-5 5-7 0-10-3-16-3s-9 3-16 3c-3 0-5-2-5-5z"/><path d="M12 15c4 3 6 14 13 16M23 17c5 2 7 11 14 16"/>'
ICON={
'hand-wash':svg(TUB+HAND+txt(40,31,36,9.5,'num')),
'machine-wash':tub(40),'gentle-wash':tub(30,1),'very-gentle-wash':svg(TUB.replace('M4 10','M4 8').replace('L','L')+txt(30,24,32,14,'num')+'<path d="M10 42h28M10 46h28"/>'),
'do-not-wash':svg(TUB+X),
'bleach':svg(TRI),'oxygen-bleach-only':svg(TRI+'<path d="M17.500 41 28.500 14M26.500 41l7-17"/>'),'do-not-bleach':svg(TRI+'<path d="M6 8 42 44M42 8 6 44"/>'),
'tumble-dry':svg(SQC),'tumble-dry-low':svg(SQC+dots(1,24)),'tumble-dry-medium':svg(SQC+dots(2,24,9)),'do-not-tumble-dry':svg(SQC+X),
'line-dry':lines(1,1),'flat-dry':lines(0,1),'drip-line-dry':lines(1,2),'drip-flat-dry':lines(0,2),
'shade-line-dry':lines(1,1,1),'shade-flat-dry':lines(0,1,1),'shade-drip-line-dry':lines(1,2,1),'shade-drip-flat-dry':lines(0,2,1),
'iron-low':svg(IRON+dots(1,30)),'iron-medium':svg(IRON+dots(2,30,9)),'iron-high':svg(IRON+dots(3,30,8)),
'no-steam':svg('<g transform="translate(4 -5) scale(.83)">'+IRON+dots(1,30)+'</g><path d="M17 32v12M24 32v12M31 32v12"/><path d="M12 32 36 45M36 32 12 45"/>'),
'do-not-iron':svg(IRON+X),
'dry-clean':circ(),'dry-clean-p':circ('P'),'dry-clean-p-gentle':circ('P',1),'dry-clean-f':circ('F'),'dry-clean-f-gentle':circ('F',1),'do-not-dry-clean':circ('',0,True),
'wet-clean':circ('W'),'wet-clean-gentle':circ('W',1),'wet-clean-very-gentle':circ('W',2),
'wring-gently':svg(TWIST+txt('약하게',24,45,9.5)),'do-not-wring':svg(TWIST+X),
}
WAVE='<path d="M10 24c3.500-2.500 7-2.500 10.500 0s7 2.500 10.500 0 5-2 7-1"/>'
def ks(no,lab):
    n=int(no);S='ks'
    if n<=113:
        a=lab.split(' ',1);t=txt(a[0],24,27,12)
        if len(a)>1:t+=txt(a[1],24,38,8.5 if len(a[1])>2 else 10)
        return svg('<rect x="7" y="3" width="34" height="42" rx="1.500"/><path d="M7 12.500h34"/><circle cx="34" cy="7.800" r="1.800"/>'+t,S)
    if n<=117:
        t,neu=('40' if '40' in lab else '30'),'중성' in lab
        return svg(TUB+(txt(t+', 약',24,25,8)+txt('중성',24,31,6.500)+txt('손세탁',24,37,6.500) if neu else txt(t,24,28,10)+txt('손세탁',24,36.500,7.500)),S)
    if n==118:return svg(TUB+X,S)
    if n<=206:
        x='X' in lab;l=lab.replace(' X','')
        t=(txt('염소,',24,27,6.500)+txt('산소',24,33,6.500)+txt('표백',24,39,6.500)) if ',' in l else txt(l.split()[0],24,31,8)+txt('표백',24,39,8)
        return svg(TRI+t+('<path d="M6 8 42 44M42 8 6 44"/>' if x else ''),S)
    if n<=307:
        d,t,*r=lab.split();b=IRON+txt(d,24,18.500,8)+txt(t+'℃',24,33,9.500)
        g='<g transform="translate(3 -4) scale(.88)">'+b+'</g>'
        if '헝겊' in r:g+='<path d="M7 42c4.200-3.500 7.200-3.500 11.300 0s7.200 3.500 11.300 0 7.200-3.500 11.300 0"/>'
        elif r:g+='<path d="M18 34v10M24 34v10M30 34v10M13 34l22 11M35 34 13 45"/>'
        else:g=b
        return svg(g,S)
    if n==308:return svg(IRON+X,S)
    if n<=414:
        x=lab.endswith('X');b=lab.count('_');w=[p for p in lab.replace('X','').replace('_','').split()]
        return svg('<circle cx="24" cy="21" r="17"/><path d="M8 22c3.500-2.500 7-2.500 10.700 0s7.200 2.500 10.700 0 7-2.500 10.500 0"/>'+txt(w[0],24,17,8.500)+(txt(w[1],24,31,6.500) if len(w)>1 else '')+''.join(f'<path d="M9 {42+i*4}h30"/>' for i in range(b))+('<path d="M6 3 42 39M42 3 6 39"/>' if x else ''),S)
    if n==501:return svg(TWIST+txt('약하게',24,45,9.500),S)
    if n==502:return svg(TWIST+X,S)
    if n<=608:
        import math
        r=''.join('<path d="M%.1f %.1f %.1f %.1f"/>'%(24+17*math.cos(a),24+17*math.sin(a),24+21.500*math.cos(a),24+21.500*math.sin(a)) for a in [i*math.pi/4 for i in range(8)])
        sh='<path stroke-width="1.200" d="M8 21 21 8M8.300 25.500 25.500 8.300M10 29 29 10"/>' if '그늘' in lab else ''
        nn='비탈수' in lab;w=lab.split()[0]
        return svg('<circle cx="24" cy="24" r="17"/>'+r+sh+(txt(w,24,27,9)+txt('비탈수',24,36,7) if nn else txt(w,24,30,10)),S)
    x='X' in lab;t=lab.split()[0]
    return svg(SQC+(txt('기계',24,23,8)+txt('건조',24,33,8)+X if x else txt(t+'℃',24,22,8.500)+txt('기계',24,30,6.500)+txt('건조',24,36.500,6.500)),S)
