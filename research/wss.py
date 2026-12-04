import json,sys,urllib.request,urllib.parse
UA={'User-Agent':'maktabah-research/1.0 (smfy.youforever@gmail.com)'}
for s in sys.argv[1:]:
    u='https://ar.wikisource.org/w/api.php?'+urllib.parse.urlencode({'action':'query','list':'search','srsearch':'intitle:'+s,'srlimit':8,'format':'json','srnamespace':0})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA)))
    print('##',s,[ (r['title'],r['size']) for r in d['query']['search']])
