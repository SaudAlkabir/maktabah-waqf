import json,os,subprocess,sys
sys.path.insert(0,'content'); import books, sources, praise
from urllib.parse import quote
out=[]
for b in books.B:
    o={k:b[k] for k in ('id','title','author','cat','desc','legal') if k in b}
    for k in ('full','death','note','extra'):
        if b.get(k): o[k]=b[k]
    o['recs']=[{'who':books.R[r][0],'src':books.R[r][2],'url':books.R[r][1],'q':q} for r,q in b['recs']]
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
    pr=praise.P.get(b['id'])
    if pr:
        g=[]
        for ek,et in praise.ERAS:
            it=sorted([e for e in pr if praise.era(e[1])==ek],key=lambda e:e[1])
            if it: g.append({'e':et,'i':[{'w':e[0],'d':e[1],'q':e[2],'s':e[3],'l':e[4],'u':praise.url(e[5],e[6])} for e in it]})
        o['praise']=g
    if b['id']=='arbaeen': o['hadith']=json.load(open('content/hadith_arbaeen.json'))
    if b['legal']=='copyright': o['notice']=books.COPY
    o['links']=links
    o['cover']=f"covers/{b['id']}.webp"
    out.append(o)
data={'cats':[{'id':i,'t':t,'e':e} for i,t,e in books.CATS],'books':out,'updated':'2026-12-04'}
open('docs/data.js','w').write('window.LIB='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(out),'books;',sum(1 for o in out if o['legal']=='hosted'),'hosted;',os.path.getsize('docs/data.js'),'bytes')
