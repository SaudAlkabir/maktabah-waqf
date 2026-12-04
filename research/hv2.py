import json,re,urllib.parse,subprocess,time
H=json.load(open('arbaeen_h.json'))
OV={10:"إن الله طيب لا يقبل إلا طيبا",
2:"بينما نحن جلوس عند رسول الله ذات يوم",
8:"أمرت أن أقاتل الناس حتى يشهدوا أن لا إله إلا الله",
21:"قل لي في الإسلام قولا لا أسأل عنه أحدا غيرك",
22:"أرأيت إذا صليت المكتوبات",
25:"ذهب أهل الدثور بالأجور",
28:"وعظنا رسول الله موعظة وجلت منها القلوب",
29:"أخبرني بعمل يدخلني الجنة ويباعدني عن النار",
30:"إن الله تعالى فرض فرائض فلا تضيعوها",
12:"من حسن إسلام المرء تركه ما لا يعنيه",
3:"بني الإسلام على خمس",
}
def norm(s):
    s=re.sub(r'[\u064B-\u0652\u0640\u0670]','',s)
    s=re.sub('[إأآٱ]','ا',s).replace('ى','ي').replace('ة','ه')
    s=re.sub(r'[^\w\s]',' ',s); return re.sub(r'\s+',' ',s).strip()
out=[]
for h in H:
    n=h['n']
    if n not in (2,10,22): continue
    q=OV.get(n) or ' '.join(re.sub('ـ','',w) for w in h['words'][:6])
    q=re.sub(r'[ـ]','',q)
    url='https://dorar.net/hadith/search?q='+urllib.parse.quote(q)
    r=subprocess.run(['curl','-s','-m','25','-A','Mozilla/5.0 (X11; Linux x86_64) Chrome/120','-w','\n%{http_code}',url],capture_output=True)
    raw=r.stdout.decode('utf8','ignore'); code=raw.rsplit('\n',1)[1]; raw=raw.rsplit('\n',1)[0]
    raw=re.sub(r'(?s)<script.*?</script>|<style.*?</style>','',raw)
    txt=norm(re.sub(r'<[^>]+>',' ',raw))
    nq=norm(q); hits=txt.count(nq)
    # hit count of first 4 words
    nq4=' '.join(nq.split()[:4]); hits4=txt.count(nq4)
    out.append(dict(n=n,q=q,url=url,code=code,hits=hits,hits4=hits4))
    print(n,code,hits,hits4,q,flush=True)
    time.sleep(1.2)
json.dump(out,open('arbaeen_links_fix.json','w'),ensure_ascii=False,indent=1)
