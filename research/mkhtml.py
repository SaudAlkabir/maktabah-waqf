import json,sys,re
sys.path.insert(0,'/workspace/maktabah/content')
import books
from clean import clean
from urllib.parse import quote
meta=json.load(open('parsed/meta.json'))
keymap={'tawhid':'tawhid','usul3':'usul3','qawaid4':'qawaid4','kashf':'kashf','nawaqid':'nawaqid','wasitiyya':'wasitiyya','lumah':'lumah','arbaeen':'arbaeen','nukhba':'nukhba','bayquniyya':'bayquniyya','ajurrumiyya':'ajurrumiyya'}
import os; os.makedirs('pdfhtml',exist_ok=True)
CSS='''
@page{size:A5;margin:16mm 14mm 18mm 14mm}
html{direction:rtl}
body{font-family:"Noto Naskh Arabic",serif;font-size:13.5pt;line-height:1.95;color:#111;margin:0;text-align:justify}
.cover{text-align:center;padding-top:45mm;page-break-after:always}
.cover h1{font-size:26pt;line-height:1.5;margin:0 0 6mm;color:#0f5d4e}
.cover .au{font-size:15pt;margin-bottom:12mm}
.cover .lib{font-size:11pt;color:#555;margin-top:60mm}
.lic{page-break-after:always;font-size:10.5pt;line-height:1.9;color:#333}
.lic h2{font-size:13pt;color:#0f5d4e}
.lic a{color:#0f5d4e;word-break:break-all}
h2,h3,h4{color:#0f5d4e;line-height:1.6;page-break-after:avoid;margin:1.1em 0 .4em}
h2{font-size:16pt}h3{font-size:15pt}h4{font-size:14pt}
p{margin:.35em 0}
table{border-collapse:collapse;margin:0 auto}
td{padding:0 3mm;vertical-align:top}
.abyat-wrapper,.abyat{margin:.6em auto}
.abyat-sdr,.abyat-ajz{display:inline-block;width:46%;text-align:center}
.prose{}
.center,.wst-center{text-align:center}
'''
for b in books.B:
    if b['legal']!='hosted': continue
    k=b['id']; m=meta[k]
    body=clean(k,open(f'parsed/{k}.html').read())
    url='https://ar.wikisource.org/wiki/'+quote(m['title'].replace(' ','_'))
    perm=f"https://ar.wikisource.org/w/index.php?oldid={m['revid']}"
    death=f" (ت {b['death']}هـ)" if b.get('death') else ''
    extra=f"<p>{b['extra']}</p>" if b.get('extra') else ''
    html=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>{b.get('full',b['title'])}</title><style>{CSS}</style></head><body>
<section class="cover"><h1>{b.get('full',b['title'])}</h1><div class="au">{b['author']}{death}</div>
<div class="lib">مكتبة الوقف — وقفٌ لله تعالى<br>saudalkabir.github.io/maktabah-waqf</div></section>
<section class="lic"><h2>عن هذه النسخة</h2>
<p>{books.WSLIC}</p>
<p>مصدر النص: ويكي مصدر — <a href="{url}">{m['title']}</a><br>المراجعة المعتمدة: <a href="{perm}">{perm}</a> (جُلبت في 4 ديسمبر 2026).</p>
{extra}
<p>هذه نسخة رقمية مُنضَّدة للقراءة، وقد تحتوي على أخطاء طباعية موروثة من المصدر. من وجد خطأً فليتفضل بمراسلتنا: smfy.youforever@gmail.com</p>
<p>وقفٌ لله تعالى عن سعود الكبير ووالده رحمه الله وعن المسلمين أجمعين. يجوز نسخه وتوزيعه مجانًا مع ذكر المصدر والترخيص.</p></section>
<main>{body}</main></body></html>'''
    open(f'pdfhtml/{k}.html','w').write(html)
    print(k,len(html))
