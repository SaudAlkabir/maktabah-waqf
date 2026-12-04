import json,sys,urllib.request,urllib.parse
UA={'User-Agent':'maktabah-research/1.0 (smfy.youforever@gmail.com)'}
def q(params):
    u='https://ar.wikisource.org/w/api.php?'+urllib.parse.urlencode(params)
    return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA)))
titles=sys.argv[1:]
for t in titles:
    d=q({'action':'query','titles':t,'prop':'info|revisions','rvprop':'size','format':'json','redirects':1})
    p=list(d['query']['pages'].values())[0]
    print(t,'=>',p.get('title'),'MISSING' if 'missing' in p else p.get('length'))
