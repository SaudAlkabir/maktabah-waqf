import json,os,subprocess,sys
sys.path.insert(0,'content'); import books
meta=json.load(open('research/parsed/meta.json')) if os.path.exists('research/parsed/meta.json') else json.load(open('content/ws_meta.json'))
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
        m=meta[b['id']]
        o.update(file=f,size=os.path.getsize(p),pages=pages,
          lic=books.WSLIC, src={'t':'ويكي مصدر — '+m['title'],'u':'https://ar.wikisource.org/wiki/'+quote(m['title'].replace(' ','_')),'rev':m['revid'],'perm':f"https://ar.wikisource.org/w/index.php?oldid={m['revid']}"})
        links=[{'k':'source','t':'النص في ويكي مصدر (المصدر)','u':o['src']['u']}]+links
    if b['legal']=='copyright': o['notice']=books.COPY
    o['links']=links
    out.append(o)
data={'cats':[{'id':i,'t':t,'e':e} for i,t,e in books.CATS],'books':out,'updated':'2026-12-04'}
open('docs/data.js','w').write('window.LIB='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
json.dump({k:v for k,v in meta.items()},open('content/ws_meta.json','w'),ensure_ascii=False,indent=1)
print(len(out),'books;',sum(1 for o in out if o['legal']=='hosted'),'hosted;',os.path.getsize('docs/data.js'),'bytes')
