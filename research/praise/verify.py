import sys; sys.path.insert(0,'content'); sys.path.insert(0,'research/praise')
import praise,praise2,books
from show import pagetext,nmap
from t import get
import re,html,hashlib,os
bad=0;n=0;cache={}
def web(u):
    f='research/praise/cache_'+hashlib.md5(u.encode()).hexdigest()+'.txt'
    if os.path.exists(f) and not os.environ.get('FRESH'): return open(f).read()
    h=get(u); h=re.sub(r'<(script|style)[^>]*>.*?</\1>','',h,flags=re.S); h=re.sub(r'<br\s*/?>|</p>|</div>|</li>','\n',h)
    x=html.unescape(re.sub('<[^>]+>','',h)); open(f,'w').write(x); return x
def sh(b,p,k):
    key=(b,p,k)
    if key not in cache: cache[key]=' '.join(pagetext(b,p+i) if k==1 else '\n'.join(l for l in pagetext(b,p+i).split('\n') if not re.match(r'\s*[\(\[]\s*[\d\u0660-\u0669]+\s*[\)\]]',l)) for i in range(k))
    return cache[key]
def chk(tag,q,text,extra=''):
    global bad,n
    T=nmap(text)[0]; pos=0; ok=True
    for seg in q.split('…'):
        seg=nmap(seg)[0].strip()
        if not seg: continue
        i=T.find(seg,pos)
        if i<0: ok=False; break
        pos=i+len(seg)
    n+=1; bad+=not ok
    print('OK ' if ok else 'BAD',tag,extra)
    return ok
for bid,L in praise.P.items():
    for e in L:
        who,d,q,src,loc,b,p=e[:7]; k=e[7] if len(e)>7 else 1
        chk(bid+' '+who,q,sh(b,p,k),praise.url(b,p))
for bid,L in praise2.W.items():
    for e in L: chk(bid+' '+e[0],e[2],web(e[5]),e[5])
for bid,L in praise2.FACT.items():
    for t,key,rk in L: chk(bid+' FACT',key,web(books.R[rk][1]),books.R[rk][1])
for (bid,w),e in praise2.QUAL.items():
    chk(bid+' QUAL '+e[0],e[2],sh(e[5],e[6],e[7]),praise.url(e[5],e[6]))
print(n,'checked',bad,'bad')
