import json,os,subprocess,sys
sys.path.insert(0,'content'); import books, sources, praise, praise2
from urllib.parse import quote
out=[]
for b in books.B:
    o={k:b[k] for k in ('id','title','author','cat','desc','legal') if k in b}
    for k in ('full','death','note','extra'):
        if b.get(k): o[k]=b[k]
    links=[]
    for kind,label,u in b.get('links',[]):
        if u in books.R: u=books.R[u][1]
        links.append({'k':kind,'t':label,'u':u})
    if b['legal']=='hosted':
        f=f"books/{b['id']}.pdf"; p='docs/'+f
        pages=int([l for l in subprocess.run(['pdfinfo',p],capture_output=True,text=True).stdout.splitlines() if l.startswith('Pages:')][0].split()[1])
        if 'pd' in b:
            d=books.PD[b['pd']]
            o.update(file=f,size=os.path.getsize(p),pages=pages,lic=d['basis'],
              src={'t':'نسخة مصوّرة عن طبعة '+d['pub']+' سنة '+str(d['year'])+'م','u':books.IA+d['ia']},year=d['year'],start=d.get('start',1))
        else:
            sid,fp=sources.IHF[b['ih']]
            page=('https://islamhouse.com/ar/'+sid+'/') if isinstance(sid,str) else 'https://islamhouse.com/ar/books/%s/'%sid
            o.update(file=f,size=os.path.getsize(p),pages=pages,lic=sources.IHBASIS,
              src={'t':'دار الإسلام IslamHouse','u':page},orig=sources.D1+fp)
    items=[]
    for e in praise.P.get(b['id'],[]):
        items.append({'w':e[0],'d':e[1],'q':e[2],'s':e[3],'l':e[4],'u':praise.url(e[5],e[6])})
    for e in praise2.W.get(b['id'],[]):
        items.append({'w':e[0],'d':e[1],'q':e[2],'s':e[3],'l':e[4],'u':e[5]})
    for it in items:
        qq=praise2.QUAL.get((b['id'],it['w']))
        if qq: it['n']={'w':qq[0],'q':qq[2],'s':qq[3],'l':qq[4],'u':praise.url(qq[5],qq[6])}
    for t,key,rk in praise2.FACT.get(b['id'],[]):
        items.append({'w':'','d':None,'q':t,'s':'','l':'','u':books.R[rk][1],'f':1})
    if items:
        g=[]
        for ek,et in praise.ERAS:
            it=sorted([e for e in items if not e.get('f') and praise.era(e['d'])==ek],key=lambda e:(e['d'] or 9999))
            if ek=='late': it+= [e for e in items if e.get('f')]
            if it: g.append({'e':et,'i':it})
        o['praise']=g
    if b['id']=='arbaeen': o['hadith']=json.load(open('content/hadith_arbaeen.json'))
    if b['legal']=='copyright': o['notice']=books.COPY
    o['links']=links
    o['cover']=f"covers/{b['id']}.webp"
    out.append(o)
data={'cats':[{'id':i,'t':t,'e':e} for i,t,e in books.CATS],'books':out,'updated':'2026-12-04'}
open('docs/data.js','w').write('window.LIB='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(out),'books;',sum(1 for o in out if o['legal']=='hosted'),'hosted;',os.path.getsize('docs/data.js'),'bytes')

# ---------- English version (lazy-loaded: docs/en.js + docs/en.css) ----------
sys.path.insert(0,'content/i18n')
import data_en,data_en2,q_en
WAQF_AR='وقفٌ لله تعالى عني، وعن والدي رحمه الله، ووالدتي حفظها الله، وعن جميع المسلمين'
WAQF_EN='A waqf (endowment) for the sake of Allah the Exalted, on behalf of myself, my father, may Allah have mercy on him, my mother, may Allah preserve her, and all Muslims'
uq=[]; seen=set()
for b in data['books']:
    for g in b.get('praise',[]):
        for x in g['i']:
            for q in (x['q'],(x.get('n') or {}).get('q')):
                if q and q not in seen: seen.add(q); uq.append(q)
assert len(uq)==len(q_en.Q),(len(uq),len(q_en.Q))
EN={'waqf':WAQF_EN,'approx':'Approximate translation for clarity:',
    'h':{'arbaeen':{int(x['n']):{'t':x['t'],'u':x['u']} for x in json.load(open('content/i18n/hadith_arbaeen_en.json'))}},
    'u':json.load(open('content/i18n/ui.json')),
    'c':data_en.CATS,'a':data_en.A,'n':data_en.NOTICE,'l':data_en2.L,'e':data_en2.E,'w':data_en2.W,'s':data_en2.S,
    'b':{k:{'t':v[0],'d':v[1]} for k,v in data_en.B.items()},
    'q':dict(zip(uq,q_en.Q))}
for b in data['books']:
    assert b['id'] in EN['b'] and b['author'] in EN['a']
    for l in b['links']: assert l['t'] in EN['l'],l['t']
    if 'src' in b: assert b['src']['t'] in EN['l']
STATIC=open('content/i18n/static.js').read()
js='window.EN='+json.dumps(EN,ensure_ascii=False,separators=(',',':'))[:-1]+',"static":'+STATIC.strip()+'};\n'
open('docs/en.js','w').write(js)
print('en.js',os.path.getsize('docs/en.js'),'bytes')
