function(){
var d=document,q=function(s){return d.querySelector(s)},qa=function(s){return [].slice.call(d.querySelectorAll(s))};
var m=q('meta[name=description]');if(m)m.content='A free Islamic library: books recommended by major scholars, each with the source of its recommendation, and a PDF reader that works on your device without an account.';
var br=q('.brand span');if(br)br.textContent='Waqf Library';
var lb=q('#langBtn');if(lb){lb.textContent='عربي';lb.lang='ar';lb.setAttribute('aria-label','العربية');lb.title='العربية'}
var s=q('.top-actions a[href="#/books"]');if(s)s.setAttribute('aria-label','Search the books');
var th=q('#themeBtn');if(th)th.setAttribute('aria-label','Dark mode');
var mb=q('#menuBtn');if(mb)mb.setAttribute('aria-label','Menu');
var dl=['🏠 Home','📚 All books and search','📂 Open a PDF from your device','🔖 My reading and bookmarks','ℹ️ About the library and its method'];
qa('#drawer a').forEach(function(a,i){if(dl[i])a.textContent=dl[i]});
var fs=q('.fs-row');if(fs)fs.firstChild.nodeValue='Font size: ';
qa('.fs-row button').forEach(function(b,i){b.textContent=i?'A+':'A-'});
var bn=['Home','Books','My device','My reading'];
qa('.bottom-nav a').forEach(function(a,i){a.lastChild.nodeValue=bn[i]});
var lo=q('#app .loading');if(lo)lo.textContent='Loading…';
var f=q('.foot');if(f)f.innerHTML='An individual effort that may contain errors and needs review by the people of knowledge · <a href="#/about">Our method</a> · To suggest a book or report a mistake: <a href="mailto:smfy.youforever@gmail.com?subject=Waqf%20Library" dir="ltr">smfy.youforever@gmail.com</a>';
}
