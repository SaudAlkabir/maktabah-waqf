import json,re,sys,subprocess,urllib.parse,html
D=re.compile('[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]')
def norm(s):
    s=html.unescape(re.sub('<[^>]+>',' ',s)); s=D.sub('',s)
    s=re.sub('[إأآٱ]','ا',s).replace('ة','ه').replace('ى','ي')
    s=re.sub('[^\u0621-\u064a0-9 ]',' ',s); return re.sub(' +',' ',s).strip()
def get(u):
    return subprocess.run(['curl','-s','-m','25','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout
def search(q,n=8):
    u='https://api.turath.io/search?ver=3&q='+urllib.parse.quote(q)
    d=json.loads(get(u))
    for r in d['data'][:n]:
        m=json.loads(r['meta'])
        print(f"== {r['book_id']}/{m['page_id']} | {m['book_name']} | {m['author_name']} | ج{m['vol']} ص{m['page']}")
        print('  ',re.sub('<[^>]+>','',r['text'])[:600].replace('\n',' '))
def shamela(b,p,quote):
    t=get(f'https://shamela.ws/book/{b}/{p}')
    ok=norm(quote) in norm(t)
    return ok
if __name__=='__main__':
    if sys.argv[1]=='s': search(sys.argv[2], int(sys.argv[3]) if len(sys.argv)>3 else 8)
    else: print(shamela(sys.argv[2],sys.argv[3],sys.argv[4]))
