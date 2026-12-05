import json,re,sys,urllib.parse
from t import get
def search(q,auth=None,n=40,w=150):
    out=[]
    for pg in (1,2):
        d=json.loads(get('https://api.turath.io/search?ver=3&page=%d&q='%pg+urllib.parse.quote(q)))
        out+=d['data']
        if len(d['data'])<20: break
    k=0
    for r in out:
        m=json.loads(r['meta'])
        if auth and not any(a in m['author_name'] or a in m['book_name'] for a in auth.split('|')): continue
        t=r['text'].replace('\n',' '); i=t.find('<em>'); s=re.sub('<[^>]+>','',t[max(0,i-w):i+w*2])
        print(f"== {r['book_id']}/{m['page_id']} | {m['book_name']} | {m['author_name']} | ج{m['vol']} ص{m['page']}\n   {s}")
        k+=1
        if k>=2: break
    if not k: print('(no hits)',len(out))
for line in sys.stdin:
    if '##' in line:
        q,a=[x.strip() for x in line.split('##')]
        print('#########',q,'|',a); search(q,a or None)
