import json,sys,urllib.request,urllib.parse
UA={'User-Agent':'maktabah-research/1.0 (smfy.youforever@gmail.com)'}
pages={
'tawhid':'كتاب التوحيد الذي هو حق الله على العبيد',
'usul3':'الأصول الثلاثة',
'qawaid4':'القواعد الأربع',
'kashf':'كشف الشبهات',
'nawaqid':'نواقض الإسلام',
'wasitiyya':'العقيدة الواسطية',
'lumah':'لمعة الاعتقاد الهادي إلى سبيل الرشاد',
'tahawiyya':'متن العقيدة الطحاوية',
'arbaeen':'الأربعون النووية',
'nukhba':'نخبة الفكر في مصطلح أهل الأثر',
'bayquniyya':'منظومة البيقوني',
'ajurrumiyya':'الآجرومية في قواعد علم العربية',
'alfiyya':'ألفية ابن مالك',
}
meta={}
for k,t in pages.items():
    u='https://ar.wikisource.org/w/api.php?'+urllib.parse.urlencode({'action':'parse','page':t,'prop':'text|revid','format':'json','redirects':1,'disableeditsection':1})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA)))['parse']
    open(f'parsed/{k}.html','w').write(d['text']['*'])
    meta[k]={'title':d['title'],'revid':d['revid']}
    print(k,d['title'],d['revid'],len(d['text']['*']))
json.dump(meta,open('parsed/meta.json','w'),ensure_ascii=False,indent=1)
