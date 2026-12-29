import re,json,base64,glob,hashlib,math,sys
F={}
for p in glob.glob('fig/*.png'):
    F[p[4:-4]]='<img alt="figure" src="data:image/png;base64,'+base64.b64encode(open(p,'rb').read()).decode()+'">'
def svg(w,h,b): return f'<svg viewBox="0 0 {w} {h}" style="max-width:{w}px" font-family="sans-serif">{b}</svg>'
def dots(items,title='',col='#f5a800',em=None):
    H=max(v for _,v in items)+1; cw=76; W=cw*len(items); b=''; top=26 if title else 4
    if title: b+=f'<text x="{W/2}" y="17" text-anchor="middle" font-size="15" font-weight="700">{title}</text>'
    for r in range(H+1): b+=f'<path d="M0 {top+r*26}H{W}" stroke="#9aa" />'
    for i,(n,v) in enumerate(items):
        b+=f'<path d="M{i*cw} {top}V{top+H*26}" stroke="#9aa"/>'
        for k in range(v): b+=f'<circle cx="{i*cw+cw/2}" cy="{top+(H-k)*26-13}" r="10" fill="{col}" stroke="#8a5a00"/>'
        b+=f'<text x="{i*cw+cw/2}" y="{top+H*26+18}" text-anchor="middle" font-size="14">{n}</text>'
    return svg(W,top+H*26+26,b+f'<path d="M{W} {top}V{top+H*26}" stroke="#9aa"/>')
F['fruit']=dots([('Apple',4),('Banana',2),('Grapes',5),('Orange',3),('Strawberry',1)],'Favorite fruit')
c1=[('Pencil',4),('Eraser',2),('Ruler',5),('Notebook',3),('Marker',4)];c2=[('Pencil',3),('Eraser',4),('Ruler',2),('Notebook',5),('Marker',3)]
F['class1']=dots(c1,'Class 1','#ff8fb0');F['class2']=dots(c2,'Class 2','#7cc68a');F['class12']=F['class1']+F['class2']
rows=["🌽🫑🍅🌽🫑🌽🥔🫑🍅","🍅🥔🌽🫑🥔🌽🍅🍅🌽🥔🌽","🫑🍅🍅🫑🌽🥔🫑🌽🥔🍅"]
al=''.join(rows);assert [al.count(x) for x in '🍅🫑🥔🌽']==[8,7,6,9],[al.count(x) for x in '🍅🫑🥔🌽']
F['veg']='<div class="veg">'+'<br>'.join(rows)+'</div>'
def clock(h,m,x=0):
    b=f'<g transform="translate({x+70} 70)"><circle r="64" fill="#fff" stroke="#1f5fd6" stroke-width="5"/>'
    for i in range(1,13):
        a=math.radians(i*30-90); b+=f'<text x="{50*math.cos(a):.1f}" y="{50*math.sin(a)+5:.1f}" text-anchor="middle" font-size="14">{i}</text>'
    for ang,l,wd,c in((h%12*30+m/2,28,6,'#e4572e'),(m*6,42,4,'#1f5fd6')):
        a=math.radians(ang-90); b+=f'<path d="M0 0L{l*math.cos(a):.1f} {l*math.sin(a):.1f}" stroke="{c}" stroke-width="{wd}" stroke-linecap="round"/>'
    return b+'<circle r="4"/></g>'
F['clk2']=svg(300,140,clock(2,0)+clock(2,30,155));F['clk8']=svg(300,140,clock(8,0)+clock(8,45,155));F['clk6']=svg(140,140,clock(6,0))
b='<path d="M10 50H510" stroke="#222" stroke-width="3"/>'
for i in range(31):
    x=20+i*16; b+=f'<path d="M{x} 50V{34 if i%10==0 else 41}" stroke="#222"/>'
    if i%10==0:b+=f'<text x="{x}" y="28" text-anchor="middle" font-size="21" font-weight="700">{140+i}</text>'
for l,n in(('a',147),('b',154),('c',168)):
    x=20+(n-140)*16;b+=f'<circle cx="{x}" cy="50" r="6" fill="#e4572e"/><text x="{x}" y="80" text-anchor="middle" font-size="24" font-weight="700">{l}</text>'
F['line']=svg(520,86,b)
def cups(big,sm):
    b='';x=6
    for _ in range(big): b+=f'<path d="M{x} 8h46l-4 84h-38z" fill="#8fd3f0" stroke="#1b6f94" stroke-width="2"/><text x="{x+23}" y="54" text-anchor="middle" font-size="16" font-weight="700">1 L</text>';x+=58
    for _ in range(sm): b+=f'<path d="M{x} 48h34l-3 44h-28z" fill="#cdeefb" stroke="#1b6f94" stroke-width="2"/><text x="{x+17}" y="75" text-anchor="middle" font-size="11" font-weight="700">1 dL</text>';x+=44
    return svg(x,100,b)
F['cups23']=cups(2,3);F['cups4']=cups(0,4);F['cups2']=cups(0,2)
F['venn']=svg(300,160,'<g fill="none" stroke="#222" stroke-width="3"><ellipse cx="110" cy="92" rx="90" ry="60"/><ellipse cx="190" cy="92" rx="90" ry="60"/></g><g font-size="19" font-weight="700" text-anchor="middle"><text x="70" y="22">A</text><text x="230" y="22">B</text><text x="62" y="82">4</text><text x="62" y="118">1</text><text x="150" y="98">6</text><text x="238" y="82">3</text><text x="238" y="118">5</text></g>')
F['ext110']=svg(300,130,'<path d="M20 105H285M20 105L125 20L160 105M276 99l10 6l-10 6" fill="none" stroke="#222" stroke-width="3"/><g font-size="17"><text x="52" y="98">x°</text><text x="107" y="58">70°</text><text x="170" y="96">110°</text></g>')
def tb(rows): return '<table class="ft">'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</table>'
F['stem1']=tb([('Stem','Leaves'),(0,'9'),(1,'0 2 2 3 3 4 5 6 6'),(2,'0 1 1 5 7 8 9'),(3,'1 2 3'),('Key','3 | 1 means 31')])
F['stem2']=tb([('Stem','Leaves'),(0,'7 8 9'),(1,'0 2 2 2 3 4 5'),(2,'0 1 1 5 7'),('Key','1 | 2 means 12')])
F['stem3']=tb([('Stem','Leaves'),(3,'8 9'),(4,'1 2 2 2 5 6'),(5,'0 3 4'),('Key','3 | 8 means 38')])
F['drinks']=tb([('Drink','Coffee','Tea','Juice'),('People',150,350,100)])
F['mass']=tb([('Mass',71,72,73,74,75,76,77),('Frequency',1,2,3,4,5,3,2)])
P={'y':'Youssef goes to the sports club with his cousin. They play table tennis after school. Their coach helps them. Today Youssef wins a match. He is happy, and his cousin claps for him.',
'f':'Farida and her mother are shopping for lunch. They buy a bag of rice and some fresh vegetables. They do not buy any fish. The shop assistant is friendly. Farida helps carry the shopping bag.'}
D={'subjects':[],'lessons':[],'qs':[]};ids=set();cnt={}
for f in ['g2eng','g2math','g2rel','g7math','g7sci','g7ar']:
    les=None
    for ln in open(f'content/{f}.txt',encoding='utf8'):
        ln=ln.rstrip('\n')
        if not ln: continue
        if ln.startswith('# '):
            i,g,en,ar,lang=[x.strip() for x in ln[2:].split(' | ')]; D['subjects'].append(dict(id=i,g=int(g),en=en,ar=ar,lang=lang));sid=i;n=0
        elif ln.startswith('## '):
            u,t,ta=[x.strip() for x in ln[3:].split(' | ')];n+=1; les=dict(id=f'{sid}-{n}',s=sid,unit=u,t=t,ta=ta,hook='',notes=[]);D['lessons'].append(les)
        elif ln.startswith('? '): les['hook']=ln[2:]
        elif ln.startswith('> '): les['notes'].append(ln[2:])
        else:
            p=[x.strip() for x in ln.split(' ;; ')]; k=p[0]
            m=re.match(r'^([mtfosw])([123])(x?)$',k); assert m and len(p) in(4,5),(f,ln)
            q=dict(l=les['id'],k=m[1],v=int(m[2]),e=p[3])
            if m[3]: q['x']=1
            if len(p)==5: assert p[4][0]=='!'; q['fix']=p[4][1:]
            t=p[1]; mm=re.match(r'\[\[(\w+)\]\]',t)
            if mm: assert mm[1] in F,mm[1]; q['fig']=mm[1]; t=t[mm.end():]
            mm=re.match(r'\{([yf])\}(?=[A-Z])',t)
            if mm: q['p']=P[mm[1]]; t=t[3:]
            q['q']=t; o=[x.strip() for x in p[2].split(' ~ ')]
            if q['k']=='m':
                st=[i for i,x in enumerate(o) if x.startswith('*')]; assert len(st)==1 and len(o)>1,ln
                o=[x.lstrip('*') if i==st[0] else x for i,x in enumerate(o)]; assert len(set(o))==len(o),ln
                q['o']=o;q['a']=st[0]
            elif q['k']=='t': assert o[0] in 'TF'; q['a']=o[0]=='T'
            elif q['k']=='s': q['a']=p[2]
            else:
                if t.startswith('Write the symbol'): o=['='+x for x in o]
                q['a']=o
            h=hashlib.md5((les['id']+t+p[2]).encode()).hexdigest()[:8]; assert h not in ids,ln; ids.add(h); q['id']=h
            D['qs'].append(q); cnt[sid]=cnt.get(sid,0)+1
used={q.get('fig') for q in D['qs']}; print('unused figs',set(F)-used); F={k:v for k,v in F.items() if k in used}
print(cnt,len(D['qs']),'fix',sum('fix' in q for q in D['qs']))
js=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
if len(sys.argv)>1:
    h=open('app.html',encoding='utf8').read()
    data='const BASE='+js(D)+';\nconst FIG='+js(F)+';'+open('stories.js',encoding='utf8').read()
    h=h.replace('/*DATA*/',data).replace('/*SHEET*/',open('sheet.js',encoding='utf8').read()); open('../index.html','w',encoding='utf8').write(h); print(len(h.encode())//1024,'KB')
