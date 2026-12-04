import json,sys,urllib.request,urllib.parse
def q(query,rows=15):
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',query),('fl[]','identifier'),('fl[]','title'),('fl[]','date'),('fl[]','creator'),('fl[]','language'),('fl[]','publisher'),('fl[]','mediatype'),('rows',rows),('output','json')])
    return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'maktabah/1.0'})))['response']['docs']
for t in sys.argv[1:]:
    qs=f'title:({t}) AND mediatype:texts AND date:[0001-01-01 TO 1950-12-31]'
    try: d=q(qs)
    except Exception as e: print(t,'ERR',e);continue
    print('##',t,len(d))
    for x in d: print('  ',x['identifier'],'|',x.get('date'),'|',str(x.get('title'))[:60],'|',str(x.get('creator'))[:30],'|',str(x.get('publisher'))[:30])
