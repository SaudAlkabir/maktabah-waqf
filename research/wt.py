import json,sys,urllib.request,urllib.parse
UA={'User-Agent':'maktabah-research/1.0 (smfy.youforever@gmail.com)'}
t=sys.argv[1]
u='https://ar.wikisource.org/w/api.php?'+urllib.parse.urlencode({'action':'query','titles':t,'prop':'revisions','rvprop':'content','rvslots':'main','format':'json','redirects':1})
d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA)))
p=list(d['query']['pages'].values())[0]
print(p['revisions'][0]['slots']['main']['*'])
