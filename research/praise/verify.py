import sys,json; sys.path.insert(0,'content'); sys.path.insert(0,'research/praise')
import praise
from show import pagetext,nmap
from t import get
bad=0;n=0;cache={}
for bid,L in praise.P.items():
    for e in L:
        who,d,q,src,loc,b,p=e[:7]; k=e[7] if len(e)>7 else 1
        key=(b,p,k)
        if key not in cache: cache[key]=' '.join(pagetext(b,p+i) for i in range(k))
        ok=nmap(q)[0].strip() in nmap(cache[key])[0]
        n+=1; bad+=not ok
        print('OK ' if ok else 'BAD',bid,who,praise.url(b,p))
print(n,'quotes',bad,'bad')
