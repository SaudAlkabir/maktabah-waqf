import re,json,html,urllib.parse,subprocess,time,sys
t=open('parsed/arbaeen.clean.html',encoding='utf8').read()
parts=re.split(r'<h3><span></span>(.*?)</h3>',t)
H=[]
for i in range(1,len(parts),2):
    name=parts[i]; body=re.sub(r'<[^>]+>','',parts[i+1]); body=html.unescape(body).strip()
    m=re.search(r'["“](.+?)["”]',body)
    quote=m.group(1) if m else body
    words=re.sub(r'[\.\،\:\؛"]','',quote).split()
    H.append(dict(n=len(H)+1,name=name,body=body,quote=quote,words=words))
json.dump(H,open('arbaeen_h.json','w'),ensure_ascii=False,indent=1)
for h in H: print(h['n'],h['name'],'|',' '.join(h['words'][:6]))
