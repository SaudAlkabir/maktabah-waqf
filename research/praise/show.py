import re,sys,html
from t import get,D
def pagetext(b,p):
    h=get(f'https://shamela.ws/book/{b}/{p}')
    m=re.search(r'<div class="nass[^"]*"[^>]*>(.*?)</div>\s*</div>',h,re.S) or re.search(r'class="nass.*?>(.*)',h,re.S)
    t=m.group(1) if m else h
    t=re.sub(r'<br\s*/?>|</p>','\n',t); t=html.unescape(re.sub('<[^>]+>','',t))
    return t.split('تحميل الصفحة التالية')[0]
def nmap(s):
    o=[];ix=[]
    for i,c in enumerate(s):
        if D.match(c): continue
        c={'إ':'ا','أ':'ا','آ':'ا','ٱ':'ا','ة':'ه','ى':'ي'}.get(c,c)
        if not re.match('[\u0621-\u064a0-9]',c): c=' '
        if c==' ' and o and o[-1]==' ': continue
        o.append(c);ix.append(i)
    return ''.join(o),ix
def find(t,kw):
    n,ix=nmap(t); k,_=nmap(kw); k=k.strip()
    i=n.find(k)
    return (ix[i], ix[min(i+len(k)-1,len(ix)-1)]+1) if i>=0 else None
if __name__=='__main__':
    for line in sys.stdin:
        if '|' not in line: continue
        b,p,kw=[x.strip() for x in line.split('|',2)]
        t=pagetext(b,p); r=find(t,kw)
        print('########',b,p,kw,'->',bool(r))
        if r: print(t[max(0,r[0]-250):r[1]+350].replace('\n',' / '))
