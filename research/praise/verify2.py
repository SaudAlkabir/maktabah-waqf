# تحقق مستقل ثانٍ: يجلب كل صفحة من جديد (بلا كاش)، من الشاملة ومن واجهة تراث، ويقارن الموضع (جزء/صفحة) والنسبة للقائل
import sys,re,json,html; sys.path.insert(0,'content'); sys.path.insert(0,'research/praise')
import praise,praise2,books
from show import pagetext,nmap
from t import get
def segs(q): return [nmap(s)[0].strip() for s in q.split('…') if nmap(s)[0].strip()]
def inorder(q,T):
    pos=0
    for s in segs(q):
        i=T.find(s,pos)
        if i<0: return False
        pos=i+len(s)
    return True
def turath(b,p):
    d=json.loads(get(f'https://api.turath.io/page?book_id={b}&pg={p}&ver=3'))
    t=re.sub('<[^>]+>',' ',d.get('text','')); return t,json.loads(d['meta']) if isinstance(d.get('meta'),str) else d.get('meta')
HON=re.compile('[\ufdfa-\ufdff\ufe70-\ufeff\u0600-\u0605]|[\U0001F000-\U0001FFFF]|[\u0610-\u061a]|[﵀-﵏﷽﷿]|رحمه الله|رحمهم الله|عز وجل|رضي الله عنه|رضي الله عنهم|صلى الله عليه وسلم|رحمة الله عليه')
def hon(t): return re.sub(' +',' ',HON.sub(' ',t))
def clean(t): return re.sub(r'\n[^\n]*\n?(?=$)','',t)
bad=[];n=0
def rec(ok,msg):
    global n; n+=1
    if not ok: bad.append(msg); print('FAIL',msg)
def one(tag,q,b,p,k,loc):
    # الشاملة
    sh=' '.join('\n'.join(l for l in pagetext(b,p+i).split('\n') if not re.match(r'\s*[\(\[]\s*[\d\u0660-\u0669]+\s*[\)\]]',l)) for i in range(k))
    tu=''; meta=None
    for i in range(k):
        t,m=turath(b,p+i); tu+='\n'+re.sub('<[^>]+>','',get(f'https://api.turath.io/page?book_id={b}&pg={p+i}&ver=3') and json.loads(get(f'https://api.turath.io/page?book_id={b}&pg={p+i}&ver=3'))['text'])
        if i==0: meta=m
    tu='\n'.join(l for l in tu.split('\n') if not re.match(r'\s*[\(\[]\s*[\d\u0660-\u0669]+\s*[\)\]]',l))
    a=inorder(q,nmap(sh)[0]); c=inorder(hon(q),hon(nmap(tu)[0]))
    rec(a,f'{tag}: لا يطابق الشاملة'); rec(c,f'{tag}: لا يطابق تراث')
    if loc and meta:
        exp=f"ج{meta.get('vol')} ص{meta.get('page')}"
        # الموضع قد يكون نطاقًا أو بصيغة مختصرة
        ok=(exp in loc) or ('ص'+str(meta.get('page')) in loc) or (loc.startswith('ص') and str(meta.get('page')) in loc)
        rec(ok,f'{tag}: الموضع المذكور «{loc}» ≠ تراث «{exp}»')
        print('   loc',loc,'| turath',exp,'|',meta.get('book_name'))
    return sh
for bid,L in praise.P.items():
    for e in L:
        who,d,q,src,loc,b,p=e[:7]; k=e[7] if len(e)>7 else 1
        one(f'{bid}/{who}',q,b,p,k,loc)
for (bid,w),e in praise2.QUAL.items():
    one(f'QUAL {bid}/{e[0]}',e[2],e[5],e[6],e[7],e[4])
# الويب: نسبة القول للشيخ (بعد «الجواب» وقبل أي كلام للمقدم/السائل)
def web(u):
    h=get(u); h=re.sub(r'<(script|style)[^>]*>.*?</\1>','',h,flags=re.S); h=re.sub(r'<br\s*/?>|</p>|</div>|</li>','\n',h)
    return html.unescape(re.sub('<[^>]+>','',h))
for bid,L in praise2.W.items():
    for e in L:
        who,d,q,src,loc,u,key=e; x=web(u); T=nmap(x)[0]
        ok=inorder(q,T); rec(ok,f'{bid}/{who}: لا يطابق صفحة الويب')
        if not ok: continue
        # موضع أول مقطع
        first=segs(q)[0]; i=T.find(first)
        aj=T.find('الجواب'); 
        if key=='IW444037': aj=T.find('الاجابه')
        rec(bid=='nawaqid' or (aj>=0 and aj<i),f'{bid}/{who}: القول ليس بعد «الجواب»')
        seg=T[aj:i]
        for mk in ['المقدم','السائل','المستمع']:
            if re.search(r'(^| )'+mk+' ',seg) : print('   note: marker',mk,'between answer start and quote in',bid,key)
        # آخر نهاية للقول يجب ألا تتجاوز بداية "المقدم:" الأول قبل الاقتباس
for bid,L in praise2.FACT.items():
    for t,key,rk in L:
        rec(nmap(key)[0] in nmap(web(books.R[rk][1]))[0],f'{bid} FACT')
print('checked',n,'failed',len(bad))
