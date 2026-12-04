import json,sys,urllib.request,urllib.parse
def q(query,rows=25):
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',query),('fl[]','identifier'),('fl[]','title'),('fl[]','date'),('fl[]','creator'),('fl[]','publisher'),('rows',rows),('output','json')])
    return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'maktabah/1.0'})))['response']['docs']
for t in sys.argv[1:]:
    d=q(f'({t}) AND identifier:AAlexandrina*')
    print('##',t,len(d))
    for x in d: print('  ',x['identifier'],'|',str(x.get('date'))[:4],'|',str(x.get('title'))[:70],'|',str(x.get('creator'))[:30],'|',str(x.get('publisher'))[:25])
