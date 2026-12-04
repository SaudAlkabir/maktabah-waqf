import json,re,sys
from bs4 import BeautifulSoup,NavigableString
def clean(k,html):
    s=BeautifulSoup(html,'html.parser')
    root=s.find(class_='mw-parser-output') or s
    for sel in ['.ws-noexport','.noprint','.mw-editsection','#toc','.toc','.reference','.references','.mw-references-wrap','.references-small','figure','.thumb','img','.mw-file-description','.metadata','style','link','.pagenum','table.wst-header','.wst-header','.mw-empty-elt','.notes','sup','.navbox','.mw-kartographer']:
        for e in root.select(sel): e.decompose()
    for t in root.find_all('table'):
        tx=t.get_text()
        if 'ويكي مصدر' in tx or '►' in tx or '◄' in tx: t.decompose()
    for e in list(root.find_all(['div','p','span','h2','h3','h4','dl','dd'])):
        if e.decomposed if hasattr(e,'decomposed') else False: continue
        tx=e.get_text(' ',strip=True)
        if tx in ('هامش','انظر أيضا','هوامش','المراجع') or (tx.startswith('انظر أيضا') and len(tx)<80):
            e.decompose()
    # headings: drop wrappers
    for d in root.select('div.mw-heading'):
        h=d.find(re.compile('^h[1-6]$'))
        if h: d.replace_with(h)
        else: d.decompose()
    if k=='arbaeen':
        # remove commentary h4 sections (شرح ...) until next h3/h4
        for h in list(root.find_all('h4')):
            nxt=h.next_sibling; dead=[h]
            while nxt is not None and not (getattr(nxt,'name',None) in ('h3','h2')):
                dead.append(nxt); nxt=nxt.next_sibling
            for x in dead:
                if hasattr(x,'decompose'): x.decompose()
                else: x.extract()
    if k=='tawhid':
        ps=root.find_all('p')
        for i,p in enumerate(ps[:6]):
            if p.get_text().strip().startswith('قال ابن مسعود'):
                n=ps[i+1]
                if n.get_text().strip().startswith('وعن معاذ'):
                    p.decompose(); n.decompose()
                break
        for h in root.find_all(['h1','h2','h3','div','p']):
            if h.string and 'علي العبيد' in h.string: h.string=h.string.replace('علي العبيد','على العبيد')
    if k=='alfiyya':
        # drop editor biography before first heading
        first=root.find(re.compile('^h[2-4]$'))
        if first:
            for x in list(first.find_previous_siblings()): x.decompose()
    # unwrap links
    for a in root.find_all('a'): a.unwrap()
    for e in root.find_all(True):
        for at in list(e.attrs):
            if at not in ('class','colspan','rowspan'): del e[at]
    h=str(root)
    h=re.sub(r'<p>\s*(<br/?>)?\s*</p>','',h)
    # Certain typographical errors inherited from Wikisource (do not guess)
    for a,b in (
        ('الطغوت','الطاغوت'),      # Q 16:36 / 2:256 wording
        ('هاجـر','هاجر'),          # stray tatweel in «هاجر إليه»
    ):
        h=h.replace(a,b)
    return h
if __name__=='__main__':
    k=sys.argv[1]
    h=clean(k,open(f'parsed/{k}.html').read())
    open(f'parsed/{k}.clean.html','w').write(h)
    t=BeautifulSoup(h,'html.parser').get_text('\n')
    t=re.sub(r'\n\s*\n+','\n',t)
    print(len(t)); print(t[:900]); print('....'); print(t[-500:])
