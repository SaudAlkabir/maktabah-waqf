(function(){'use strict';
var EN=window.EN||null,LANG=EN?'en':'ar';
if(!EN&&document.documentElement.lang==='en'){document.documentElement.lang='ar';document.documentElement.dir='rtl'}
function t(s){var v=EN&&EN.u[s];return v==null?s:v}
var L=window.LIB,app=document.getElementById('app'),EMAIL='smfy.youforever@gmail.com',SITE=t('مكتبة الوقف'),WAQF='وقفٌ لله تعالى عني، وعن والدي رحمه الله، ووالدتي حفظها الله، وعن جميع المسلمين';
var byId={},byCat={},catById={};
L.cats.forEach(function(c){catById[c.id]=c;byCat[c.id]=[]});
L.books.forEach(function(b,i){b.i=i;byId[b.id]=b;byCat[b.cat].push(b);b._n=norm([b.title,b.full,b.author,b.desc,catById[b.cat].t].concat((b.praise||[]).reduce(function(a,g){return a.concat(g.i.map(function(x){return x.w}))},[])).join(' '))});
var LEG={hosted:['b-hosted',t('متاح للقراءة هنا')],free:['b-free',t('رابط خارجي')],copyright:['b-copyright',t('محفوظ الحقوق')]};
var HOSTED=L.books.filter(function(b){return b.legal==='hosted'});
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ar(n){if(LANG==='en')return String(n);return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function norm(s){return String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').toLowerCase()}
function kb(n){return n>1048576?ar((n/1048576).toFixed(1))+t(' م.ب'):ar(Math.max(1,Math.round(n/1024)))+t(' ك.ب')}
function nb(n){return n===1?t('كتاب واحد'):n===2?t('كتابان'):(n>=3&&n<=10)?ar(n)+t(' كتب'):ar(n)+t(' كتابًا')}
function ARS(s,c){return '<span class="ar'+(c?' '+c:'')+'" lang="ar" dir="rtl">'+esc(s)+'</span>'}
function waqfH(){return EN?ARS(WAQF)+'<span class="wen">'+esc(EN.waqf)+'</span>':WAQF}
function bt(b){var e=EN&&EN.b[b.id];return e?e.t:b.title}
function ba(b){return EN&&EN.a[b.author]||b.author}
function bd(b){var e=EN&&EN.b[b.id];return e?e.d:b.desc}
function ct(c){return EN&&EN.c[c.id]||c.t}
function ptitle(v){var b=v.id&&byId[v.id];return b?bt(b):v.t}
function pl(l){l=esc(l);return EN?l.replace(/ج(\d+)\s*ص(\d[\d-]*)/,'vol. $1, p. $2'):ar(l)}
function qh(q,g){var o=g?'«'+esc(q)+'»':esc(q),e=EN&&EN.q[q];if(!e)return '<span class="q">'+o+'</span>';return '<span class="q" lang="ar" dir="rtl">'+o+'</span><span class="qe"><i>'+esc(EN.approx)+'</i> '+esc(e)+'</span>'}
function death(b){return b.death?t(' (ت ')+ar(b.death)+t('هـ)'):''}
function title(x){document.title=x?x+' — '+SITE:SITE+t(' — كتب إسلامية موثقة للقراءة والتحميل مجانًا')}
var S={get:function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function mail(sub){return 'mailto:'+EMAIL+'?subject='+encodeURIComponent(sub)}
function setNav(r){[].forEach.call(document.querySelectorAll('.bottom-nav a'),function(a){a.classList.toggle('on',a.dataset.r===r)});document.body.classList.toggle('reading',r==='read');document.body.classList.toggle('waqf-home',r==='home')}
function img(b,cls){return '<img class="'+(cls||'cv')+'" src="'+b.cover+t('" width="360" height="504" loading="lazy" decoding="async" alt="غلاف كتاب ')+esc(bt(b))+'">'}
function card(b){var l=LEG[b.legal];return '<li><a class="vol" href="#/book/'+b.id+'"><span class="cvw">'+img(b)+'<span class="badge '+l[0]+'">'+l[1]+'</span></span><b>'+esc(bt(b))+'</b>'+(EN?'<small class="aro">'+ARS(b.title)+'</small>':'')+'<small>'+esc(ba(b))+death(b)+'</small></a></li>'}

// ---------- pages ----------
function home(){setNav('home');title('');
 var last=lastRead(),h='<section class="hero"><h1>📚 '+SITE+t('</h1><p class="tag">كتب إسلامية نافعة أوصى بها أهل العلم، للقراءة والتحميل مجانًا، مع مصدر كل تزكية.</p>')+
 '<div class="waqf"><span class="orn">❖</span>'+waqfH()+t('<small>نسأل الله أن يتقبله وأن ينفع به</small></div>')+
 t('<form class="search" id="hs"><input type="search" name="q" placeholder="ابحث باسم الكتاب أو المؤلف…" aria-label="بحث"><button class="btn">بحث</button></form>')+
 '<div class="stats"><span>'+nb(L.books.length)+'</span><span>'+ar(HOSTED.length)+t(' متاحة للقراءة هنا</span><span>')+ar(L.cats.length)+t(' أقسام</span></div></section>');
 if(last)h+=t('<div class="card"><b>📖 تابع القراءة:</b> ')+(last.id?'<a href="#/read/'+last.id+'">'+esc(ptitle(last))+t('</a> — صفحة ')+ar(last.p)+(last.n?t(' من ')+ar(last.n):''):esc(ptitle(last))+t(' (ملف من جهازك) — <a href="#/local">افتحه مرة أخرى</a>'))+'</div>';
 h+=t('<h2>الأقسام</h2><div class="cats">')+L.cats.map(function(c){return '<a href="#/books/'+c.id+'"><span>'+c.e+'</span>'+esc(ct(c))+'<small>'+nb(byCat[c.id].length)+'</small></a>'}).join('')+'</div>';
 h+=t('<h2>📖 متاح للقراءة داخل المكتبة</h2><p class="small">نسخ مصوّرة (PDF) لطبعات قديمة من متون تراثية، تُقرأ هنا وتُحمَّل وتُحفظ على جهازك.</p><ul class="shelf">')+HOSTED.map(card).join('')+'</ul>';
 h+=t('<div class="card"><h2>كيف نختار الكتب؟</h2><p>لا نُدخل كتابًا إلا ومعه رابط يثبت أن عالمًا معتبرًا أوصى به أو أثنى عليه (كالشيخ ابن باز والشيخ ابن عثيمين رحمهما الله). وما كان محفوظ الحقوق لا ننشره، بل نضع روابطه الرسمية.</p><a class="btn sec" href="#/about">منهج المكتبة</a> <a class="btn sec" href="')+mail(t('اقتراح كتاب لمكتبة الوقف'))+t('">✉️ اقترح كتابًا</a></div>');
 app.innerHTML=h;
 var hero=app.querySelector('.hero'),copy=document.createElement('div'),kicker=document.createElement('p');
 copy.className='hero-copy';kicker.className='hero-kicker';kicker.textContent=EN?'Read and download for free':'للقراءة والتحميل مجانًا';
 var heading=hero.querySelector('h1'),form=hero.querySelector('#hs');
 heading.textContent=SITE;
 form.setAttribute('role','search');
 copy.appendChild(kicker);copy.appendChild(heading);copy.appendChild(hero.querySelector('.tag'));copy.appendChild(form);
 hero.insertBefore(copy,hero.firstChild);
 copy.insertAdjacentHTML('afterend',"<svg class=\"library-art\" viewBox=\"0 0 430 300\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\">\n<defs><linearGradient id=\"page-r\"><stop stop-color=\"#b29162\"/><stop offset=\".14\" stop-color=\"#f1dfb8\"/><stop offset=\".72\" stop-color=\"#fff2d5\"/><stop offset=\"1\" stop-color=\"#d8bc8a\"/></linearGradient><linearGradient id=\"page-l\"><stop stop-color=\"#d6b988\"/><stop offset=\".26\" stop-color=\"#fff1d1\"/><stop offset=\".79\" stop-color=\"#e9d1a3\"/><stop offset=\"1\" stop-color=\"#a78857\"/></linearGradient><radialGradient id=\"book-glow\"><stop stop-color=\"#b68648\" stop-opacity=\".42\"/><stop offset=\"1\" stop-color=\"#b68648\" stop-opacity=\"0\"/></radialGradient><pattern id=\"page-type\" width=\"9\" height=\"8\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 2h3m1 0h4M1 5h5m1 0h2\" stroke=\"#786242\" stroke-width=\".5\" opacity=\".6\"/></pattern></defs>\n<ellipse cx=\"218\" cy=\"155\" rx=\"203\" ry=\"138\" fill=\"url(#book-glow)\"/><g stroke=\"#ccad71\"><circle cx=\"215\" cy=\"137\" r=\"102\" opacity=\".15\"/><circle cx=\"215\" cy=\"137\" r=\"116\" opacity=\".13\" stroke-dasharray=\"2 7\"/><path d=\"M215 11v21m-10-10h20M80 78v16m-8-8h16m274 23v16m-8-8h16\" opacity=\".55\"/></g>\n<ellipse cx=\"215\" cy=\"245\" rx=\"172\" ry=\"24\" fill=\"#080e0c\" opacity=\".57\"/>\n<path d=\"M45 229 80 85c59-15 102-3 135 23 34-28 86-41 136-24l36 145c-62-20-121-11-172 18-51-28-111-36-170-18Z\" fill=\"#294233\" stroke=\"#b8965d\" stroke-width=\"1.4\"/>\n<path d=\"M52 224 83 87c56-15 104 0 132 26 30-27 81-41 132-26l34 137c-57-17-116-8-166 18-48-27-104-36-163-18Z\" fill=\"#a3875d\" stroke=\"#d0ad72\"/>\n<path d=\"M56 218 85 78c52-13 102-3 130 28l0 129c-46-27-103-37-159-17Z\" fill=\"url(#page-l)\" stroke=\"#cfab73\"/><path d=\"M215 106c28-31 83-40 132-28l30 140c-57-20-113-11-162 17Z\" fill=\"url(#page-r)\" stroke=\"#cfab73\"/>\n<g stroke=\"#ac8959\" opacity=\".58\"><path d=\"M75 200 100 91c40-7 78 2 100 21l-1 102c-37-18-79-23-124-14Z\"/><path d=\"M230 112c29-20 67-27 104-21l23 109c-41-9-84-4-126 15Z\"/><path d=\"M63 225c53-14 102-6 151 15m4 0c54-25 104-28 153-15\"/></g>\n<g fill=\"url(#page-type)\" opacity=\".72\"><path d=\"M89 187 108 110c33-5 61 2 83 16l-1 70c-35-14-67-17-101-9Z\"/><path d=\"M240 126c21-14 52-20 86-16l17 77c-34-8-71-4-102 9Z\"/></g>\n<path d=\"m229 224 9-3 10 44-10-7-6 10Z\" fill=\"#9b4e34\"/><path d=\"M215 108v125\" stroke=\"#92724c\" opacity=\".8\"/></svg>");
 document.getElementById('hs').onsubmit=function(e){e.preventDefault();location.hash='#/books?q='+encodeURIComponent(this.q.value.trim())}}

function hay(b){if(!EN)return b._n;if(!b._ne){var e=EN.b[b.id]||{};b._ne=b._n+' '+norm([e.t,e.d,EN.a[b.author],EN.c[b.cat]].concat((b.praise||[]).reduce(function(a,g){return a.concat(g.i.map(function(x){return EN.w[x.w]||''}))},[])).join(' '))}return b._ne}
function books(cat,q,lg){setNav('books');title(t('الكتب'));cat=catById[cat]?cat:'';lg='';
 var h=t('<h1>📚 الكتب</h1><form class="search" id="bs" role="search"><input type="search" id="q" placeholder="ابحث باسم الكتاب أو المؤلف أو العالم المزكّي…" value="')+esc(q||'')+t('" aria-label="بحث"></form>')+
 '<div class="chips" id="cc"><button data-c="" class="'+(!cat?'on':'')+t('">الكل</button>')+L.cats.map(function(c){return '<button data-c="'+c.id+'" class="'+(cat===c.id?'on':'')+'">'+c.e+' '+esc(ct(c))+'</button>'}).join('')+'</div>'+
 '<p class="small" id="cnt"></p><ul class="shelf" id="res"></ul>';
 app.innerHTML=h;var st={c:cat,l:lg};
 function run(){var qq=norm(document.getElementById('q').value.trim()),ws=qq.split(/\s+/).filter(Boolean);
  var r=L.books.filter(function(b){return(!st.c||b.cat===st.c)&&(!st.l||b.legal===st.l)&&ws.every(function(w){return hay(b).indexOf(w)>=0})});
  document.getElementById('res').innerHTML=r.map(card).join('')||t('<li class="empty">لا توجد نتائج. تريد إضافة كتاب؟ <a href="')+mail(t('اقتراح كتاب لمكتبة الوقف'))+t('">راسلنا باسمه</a></li>');
  document.getElementById('cnt').textContent=r.length?nb(r.length):'';
  var hs='#/books'+(st.c?'/'+st.c:'');var ps=[];if(qq)ps.push('q='+encodeURIComponent(document.getElementById('q').value.trim()));if(st.l)ps.push('l='+st.l);if(ps.length)hs+='?'+ps.join('&');
  if(location.hash!==hs)history.replaceState(null,'',hs)}
 document.getElementById('q').oninput=run;document.getElementById('bs').onsubmit=function(e){e.preventDefault();run();document.getElementById('q').blur()};
 document.getElementById('cc').onclick=function(e){var b=e.target.closest('button');if(!b)return;st.c=b.dataset.c;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});run()};
 run()}

function dorarBox(){return t('<div class="card vbox"><h2>🔎 تحقق من حديث</h2><p class="small">اكتب أو الصق جزءًا من نص الحديث، وسيفتح لك موقع «الدرر السنية» في نافذة جديدة لترى نتائج البحث وكلام أهل العلم على الحديث كما هو مكتوب هناك.</p><form class="vf" action="https://dorar.net/hadith/search" method="get" target="_blank" rel="noopener noreferrer"><input type="search" name="q" required minlength="2" autocomplete="off" placeholder="مثال: إنما الأعمال بالنيات" aria-label="جزء من نص الحديث"><button class="btn pri" type="submit">ابحث في الدرر السنية ↗</button></form><p class="small">لا نحكم نحن على الأحاديث. عند الضغط يُرسل ما كتبته إلى موقع الدرر السنية فقط.</p></div>')}
function heH(b,h){var e=EN&&EN.h&&EN.h[b.id]&&EN.h[b.id][h.n];if(!e||!e.t)return '';var lab=e.u?'English translation (sunnah.com):':'Approximate translation:';return '<span class="he"><i>'+esc(lab)+'</i> '+esc(e.t)+(e.u?' <a class="hs" href="'+esc(e.u)+'" target="_blank" rel="noopener noreferrer">sunnah.com ↗</a>':'')+'</span>'}
function hadithList(b){if(!b.hadith)return '';return t('<div class="card"><h2>📜 أحاديث الكتاب والتحقق منها</h2><p class="small">اضغط على أي حديث ليفتح في الدرر السنية (نافذة جديدة) فتقرأ تخريجه وأحكام أهل العلم عليه من الموقع نفسه.</p><ol class="hl">')+b.hadith.map(function(h){return '<li value="'+h.n+'"><a href="'+esc(h.u)+'" target="_blank" rel="noopener noreferrer"><span class="hn">'+ar(h.n)+'</span><span class="ht"'+(EN?' lang="ar" dir="rtl"':'')+'>'+esc(h.t)+t('…</span><span class="hg">الدرر ↗</span></a>')+(EN?heH(b,h):'')+'</li>'}).join('')+'</ol></div>'}
function book(id){var b=byId[id];if(!b)return notFound();setNav('books');title(bt(b));var c=catById[b.cat],l=LEG[b.legal];
 var h='<div class="chips"><a href="#/books/'+c.id+'">'+c.e+' '+esc(ct(c))+'</a></div><div class="bhead"><div class="bcov">'+img(b,'cvbig')+'</div><div class="binfo"><h1>'+esc(bt(b))+'</h1>'+(EN?'<div class="meta">'+ARS(b.full||b.title)+'</div>':b.full&&b.full!==b.title?'<div class="meta">'+esc(b.full)+'</div>':'')+
 '<div class="meta">✍️ '+esc(ba(b))+death(b)+(EN?' · '+ARS(b.author):'')+'</div><span class="badge big '+l[0]+'">'+l[1]+'</span><p>'+esc(bd(b))+'</p>';
 if(b.legal==='hosted'){h+='<div class="actions"><a class="btn pri" href="#/read/'+b.id+t('">📖 اقرأ الآن</a><a class="btn" href="')+b.file+'" download="'+esc(b.title)+t('.pdf">⬇️ تحميل PDF</a><button class="btn sec" id="off">💾 احفظه للقراءة دون اتصال</button></div><p class="small">PDF · ')+ar(b.pages)+t(' صفحة · ')+kb(b.size)+'</p>'+loaderHtml('oload','oload',true)}
 else if(b.legal==='copyright'){h+='<div class="notice">⚖️ '+esc(EN&&EN.n[b.notice]||b.notice)+'</div>'}
 if(b.links.length){var hp=b.links.some(function(k){return k.k==='pdf'});h+='<div class="actions">'+b.links.map(function(k){var pri=k.k==='pdf'||(k.k==='official')||(k.k==='read'&&!hp&&b.legal!=='hosted');return '<a class="btn '+(pri?'pri':'sec')+'" href="'+esc(k.u)+'" target="_blank" rel="noopener">'+(k.k==='pdf'?'⬇️ ':k.k==='read'?'📖 ':'🔗 ')+esc(EN&&EN.l[k.t]||k.t)+'</a>'}).join('')+'</div>'}
 h+='</div></div>';
 if(b.praise){h+=t('<div class="card praise"><h2>🌟 من أثنى عليه وأوصى به</h2><p class="small">أقوال أهل العلم في هذا الكتاب، منقولة بنصّها من مصادرها، ومرتّبة حسب زمانهم. ومع كل قول رابط المصدر الذي نُقل منه لتقرأه بنفسك.</p>')+b.praise.map(function(g){return '<details class="era" open><summary>'+esc(EN&&EN.e[g.e]||g.e)+'</summary><ul class="recs">'+g.i.map(function(x){var src='<a href="'+esc(x.u)+t('" target="_blank" rel="noopener">المصدر')+(x.s?': '+esc(EN&&EN.s[x.s]||x.s)+(x.l?t('، ')+pl(x.l):''):'')+' ↗</a>';if(x.f)return '<li>'+qh(x.q,0)+src+'</li>';var n=x.n?t('<div class="qn"><b>من المصدر نفسه، قال ')+esc(EN&&EN.w[x.n.w]||x.n.w)+(EN?' said':'')+':</b> '+qh(x.n.q,1)+'<a href="'+esc(x.n.u)+t('" target="_blank" rel="noopener">المصدر: ')+esc(EN&&EN.s[x.n.s]||x.n.s)+t('، ')+pl(x.n.l)+' ↗</a></div>':'';return '<li><b>'+esc(EN&&EN.w[x.w]||x.w)+'</b>'+(x.d?t(' <span class="dy">(ت ')+ar(x.d)+t('هـ)</span>'):'')+qh(x.q,1)+src+n+'</li>'}).join('')+'</ul></details>'}).join('')+'</div>'}
 if(b.legal==='hosted')h+=b.orig?t('<p class="small">الملف: <a href="')+esc(b.src.u)+'" target="_blank" rel="noopener">'+esc(EN&&EN.l[b.src.t]||b.src.t)+t(' ↗</a> — نسخة منشورة للعموم، نعرضها كما هي دون تعديل مع الإشارة إلى مصدرها.</p>'):t('<p class="small">الملف: <a href="')+esc(b.src.u)+'" target="_blank" rel="noopener">'+esc(EN&&EN.l[b.src.t]||b.src.t)+t('</a> (من أرشيف الإنترنت). نسخة مصوّرة كما طُبعت، وقد تظهر فيها آثار الطباعة والتصوير.</p>');
 h+=hadithList(b)+dorarBox();
 h+=t('<div class="card"><h2>✉️ خطأ أو اقتراح؟</h2><p>إن وجدت خطأً في بيانات هذا الكتاب أو رابطًا لا يعمل فراسلنا، وجزاك الله خيرًا.</p><a class="btn sec" href="')+mail(t('تصحيح: ')+bt(b))+t('">راسلنا بخصوص هذا الكتاب</a></div>');
 app.innerHTML=h;
 var ob=document.getElementById('off');if(ob){if(!('caches' in window)){ob.disabled=true;ob.textContent=t('الحفظ دون اتصال غير مدعوم في هذا المتصفح')}else{isSaved(b).then(function(s){if(s)markSaved(ob,b)});ob.onclick=function(){if(ob.dataset.saved){unsave(b).then(function(){delete ob.dataset.saved;ob.textContent=t('💾 احفظه للقراءة دون اتصال')});return}ob.disabled=true;ob.textContent=t('جاري الحفظ…');var ol=document.getElementById('oload');if(ol){ol.hidden=false;setLoadProgress('oload',0,0)}saveOffline(b,function(l,t){setLoadProgress('oload',l,t)}).then(function(){hideLoader('oload');ob.disabled=false;markSaved(ob,b)},function(){hideLoader('oload');ob.disabled=false;ob.textContent=t('تعذّر الحفظ، حاول مرة أخرى')})}}}}
function markSaved(ob,b){ob.dataset.saved='1';ob.textContent=t('✅ محفوظ على جهازك (اضغط للإزالة)')}
var BOOKS_CACHE='maktabah-books-v2';
function abs(u){return new URL(u,location.href).href}
function saveOffline(b,onProg){
 var url=abs(b.file);
 return fetch(url).then(function(r){
  if(!r.ok)throw new Error('HTTP '+r.status);
  var total=parseInt(r.headers.get('Content-Length')||'0',10)||b.size||0;
  if(!r.body||!r.body.getReader){
   return r.arrayBuffer().then(function(buf){
    if(onProg)onProg(buf.byteLength,buf.byteLength);
    return caches.open(BOOKS_CACHE).then(function(c){return c.put(url,new Response(buf,{headers:{'Content-Type':'application/pdf','Content-Length':String(buf.byteLength)}}))});
   });
  }
  var recvd=0,chunks=[],reader=r.body.getReader();
  function pump(){return reader.read().then(function(x){if(x.done)return;chunks.push(x.value);recvd+=x.value.byteLength;if(onProg)onProg(recvd,total);return pump()})}
  return pump().then(function(){
   if(onProg)onProg(recvd,recvd||total||1);
   var blob=new Blob(chunks,{type:'application/pdf'});
   return caches.open(BOOKS_CACHE).then(function(c){return c.put(url,new Response(blob,{status:200,headers:{'Content-Type':'application/pdf','Content-Length':String(recvd)}}))});
  });
 }).then(function(){var s=S.get('saved',[]);if(s.indexOf(b.id)<0)s.push(b.id);S.set('saved',s)})}
function unsave(b){return caches.open(BOOKS_CACHE).then(function(c){return c.delete(abs(b.file))}).then(function(){S.set('saved',S.get('saved',[]).filter(function(x){return x!==b.id}))})}
function isSaved(b){return caches.open(BOOKS_CACHE).then(function(c){return c.match(abs(b.file))}).then(function(m){return !!m},function(){return false})}


function loaderHtml(cls,id,hidden){return '<div class="'+cls+'" id="'+id+'"'+(hidden?' hidden':'')+t(' role="progressbar" aria-valuemin="1" aria-valuemax="100" aria-label="جاري تحميل الكتاب">')+
 '<div class="rload-wrap"><svg class="rload-ring" viewBox="0 0 100 100" aria-hidden="true">'+
 '<circle class="rload-track" cx="50" cy="50" r="42"/>'+
 '<circle class="rload-bar" cx="50" cy="50" r="42"/></svg>'+
 '<div class="rload-pct" id="'+id+'-pct">…</div></div>'+
 '<div class="rload-lbl" id="'+id+t('-lbl">جاري التحميل…</div></div>')}
var RING=2*Math.PI*42;
function setLoadProgress(id,loaded,total){var el=document.getElementById(id);if(!el)return;el.hidden=false;var bar=el.querySelector('.rload-bar'),pctEl=document.getElementById(id+'-pct'),lbl=document.getElementById(id+'-lbl');
 if(total>0){var pct=Math.round(loaded/total*100);if(pct<1&&loaded>0)pct=1;if(loaded>=total)pct=100;if(pct<1)pct=1;
  el.classList.remove('indet');el.setAttribute('aria-valuenow',String(pct));
  if(bar)bar.style.strokeDashoffset=String(RING*(1-pct/100));
  if(pctEl)pctEl.textContent=ar(pct)+t('٪');
  if(lbl)lbl.textContent=pct>=100?t('جاري عرض الصفحة…'):t('جاري التحميل…')}
 else{el.classList.add('indet');el.removeAttribute('aria-valuenow');
  if(bar)bar.style.strokeDashoffset='';
  if(pctEl)pctEl.textContent='…';
  if(lbl)lbl.textContent=loaded>0?(t('تم تحميل ')+kb(loaded)):t('جاري التحميل…')}}
function hideLoader(id){var el=document.getElementById(id);if(el)el.hidden=true}

// ---------- reader ----------
var pdfjsP=null,V=null;
function loadPdfjs(){if(!pdfjsP)pdfjsP=import(abs('vendor/pdfjs/pdf.min.mjs')).then(function(m){m.GlobalWorkerOptions.workerSrc=abs('vendor/pdfjs/pdf.worker.min.mjs');return m});return pdfjsP}
function readerShell(tt,extra){return '<div class="rtitle">'+esc(tt)+'</div><div class="rbar" id="rbar">'+
 t('<button id="prev" aria-label="الصفحة السابقة">→ السابقة</button><span><input id="pg" type="number" min="1" inputmode="numeric" aria-label="رقم الصفحة"> / <span id="pn">…</span></span><button id="next" aria-label="الصفحة التالية">التالية ←</button>')+
 t('<button id="zo" aria-label="تصغير">−</button><button id="fit" aria-label="ملء العرض">↔</button><button id="zi" aria-label="تكبير">+</button><button id="bm" aria-label="علامة مرجعية">🔖</button>')+(extra||'')+'</div><div class="bms" id="bms"></div><div class="stage" id="stage">'+loaderHtml('rload','rload',false)+'<div class="rmsg" id="rmsg" hidden></div><canvas id="cv" hidden></canvas></div>'+t('<details class="rdorar"><summary>🔎 تحقق من حديث</summary>')+dorarBox()+'</details>'}
function openDoc(src,key,tt,meta){
 if(V&&V.doc){try{V.doc.destroy()}catch(e){}}
 var pos=S.get('pos:'+key,null);V={key:key,t:tt,meta:meta||{},page:pos&&pos.p||(meta&&meta.start)||1,fit:true,zoom:1,doc:null,task:null};var my=V;
 setLoadProgress('rload',0,0);
 return loadPdfjs().then(function(pdfjs){
  var opts={cMapUrl:abs('vendor/pdfjs/cmaps/'),cMapPacked:true,standardFontDataUrl:abs('vendor/pdfjs/standard_fonts/'),isEvalSupported:false,disableRange:true,disableStream:true};
  function attach(task){task.onProgress=function(p){if(V===my)setLoadProgress('rload',p.loaded,p.total||0)};return task.promise}
  if(typeof src==='string'){opts.url=src;return attach(pdfjs.getDocument(opts))}
  return src().then(function(data){if(V!==my)return null;setLoadProgress('rload',data.byteLength||1,data.byteLength||1);opts.data=data;return attach(pdfjs.getDocument(opts))})
 }).then(function(doc){
  if(!doc)return;if(V!==my){doc.destroy();return}
  V.doc=doc;if(V.page>doc.numPages)V.page=1;
  document.getElementById('pn').textContent=ar(doc.numPages);document.getElementById('pg').max=doc.numPages;
  document.getElementById('cv').hidden=false;wire();return render()
 }).then(function(){if(V===my)hideLoader('rload')}).catch(function(e){hideLoader('rload');var m=document.getElementById('rmsg');if(m){m.hidden=false;m.innerHTML=t('تعذّر فتح الملف')+(navigator.onLine?'':t(' (أنت غير متصل، ولم يُحفظ هذا الكتاب على جهازك)'))+'.<br><small>'+esc(e&&e.message||e)+'</small>'}console.warn(e)})}
function render(){if(!V||!V.doc)return Promise.resolve();var my=V,n=V.page;
 var done=V.doc.getPage(n).then(function(page){if(V!==my)return;var st=document.getElementById('stage'),cv=document.getElementById('cv');if(!st||!cv)return;
  var w=st.clientWidth-12,v1=page.getViewport({scale:1}),sc=V.fit?Math.min(w/v1.width,2.2):V.zoom;V.zoom=sc;var dpr=Math.min(window.devicePixelRatio||1,2.5),vp=page.getViewport({scale:sc*dpr});
  cv.width=Math.floor(vp.width);cv.height=Math.floor(vp.height);cv.style.width=Math.floor(vp.width/dpr)+'px';cv.style.height=Math.floor(vp.height/dpr)+'px';
  if(V.task){try{V.task.cancel()}catch(e){}}V.task=page.render({canvasContext:cv.getContext('2d'),viewport:vp});
  return V.task.promise.then(function(){cv.dataset.rendered=n},function(e){if(!e||e.name!=='RenderingCancelledException')console.warn(e)})});
 document.getElementById('pg').value=n;S.set('pos:'+V.key,{p:n,n:V.doc.numPages,t:V.t,id:V.meta.id||null,at:Date.now()});S.set('last',V.key);bmUI();return done}
function go(n){if(!V||!V.doc)return;n=Math.max(1,Math.min(V.doc.numPages,n|0));if(n===V.page)return;V.page=n;render();var st=document.getElementById('stage');if(st)st.scrollTop=0;window.scrollTo(0,0)}
function bmUI(){var b=S.get('bm:'+V.key,[]),btn=document.getElementById('bm'),box=document.getElementById('bms');if(!btn)return;btn.classList.toggle('on',b.indexOf(V.page)>=0);
 box.innerHTML=b.length?t('<span class="small">علاماتك:</span>')+b.sort(function(x,y){return x-y}).map(function(p){return '<button data-p="'+p+t('">ص ')+ar(p)+'</button>'}).join(''):''}
function wire(){var $=function(i){return document.getElementById(i)};
 $('prev').onclick=function(){go(V.page-1)};$('next').onclick=function(){go(V.page+1)};
 $('pg').onchange=function(){go(+this.value)};
 $('zi').onclick=function(){V.fit=false;V.zoom=Math.min(V.zoom*1.2,5);render()};$('zo').onclick=function(){V.fit=false;V.zoom=Math.max(V.zoom/1.2,.3);render()};$('fit').onclick=function(){V.fit=true;render()};
 $('bm').onclick=function(){var b=S.get('bm:'+V.key,[]),i=b.indexOf(V.page);if(i>=0)b.splice(i,1);else b.push(V.page);S.set('bm:'+V.key,b);bmUI()};
 $('bms').onclick=function(e){var t=e.target.closest('button');if(t)go(+t.dataset.p)}}
document.addEventListener('keydown',function(e){if(!V||!V.doc||!document.body.classList.contains('reading')||/INPUT|TEXTAREA/.test(e.target.tagName))return;var nx=EN?'ArrowRight':'ArrowLeft',pv=EN?'ArrowLeft':'ArrowRight';if(e.key===nx)go(V.page+1);else if(e.key===pv)go(V.page-1)});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(V&&V.fit&&document.body.classList.contains('reading'))render()},200)});
function read(id,p){var b=byId[id];if(!b||b.legal!=='hosted')return book(id);setNav('read');title(t('قراءة: ')+bt(b));
 app.innerHTML=readerShell(bt(b),'<a href="'+b.file+'" download="'+esc(b.title)+t('.pdf" aria-label="تحميل">⬇️</a><a href="#/book/')+b.id+t('" aria-label="عن الكتاب">ℹ️</a>'));
 var key='b:'+b.id;if(p)S.set('pos:'+key,Object.assign(S.get('pos:'+key,{}),{p:+p}));
 openDoc(abs(b.file),key,b.title,{id:b.id,start:b.start})}
function local(){setNav('local');title(t('افتح ملفًا من جهازك'));
 app.innerHTML=t('<h1>📂 اقرأ ملف PDF من جهازك</h1><div class="drop"><p>اختر ملف PDF من جهازك ليُعرض هنا مباشرة.<br><b>لا يُرفع الملف إلى أي خادم</b>؛ يُقرأ داخل متصفحك فقط، ويُحفظ موضع قراءتك وعلاماتك على جهازك.</p><input type="file" id="lf" accept="application/pdf,.pdf"><p class="small">لمتابعة القراءة لاحقًا: افتح الملف نفسه مرة أخرى، وسنعيدك إلى آخر صفحة.</p></div><div id="lv"></div>');
 document.getElementById('lf').onchange=function(){var f=this.files&&this.files[0];if(!f)return;setNav('read');title(f.name);
  document.getElementById('lv').innerHTML=readerShell(f.name,t('<a href="#/local" id="lclose" aria-label="إغلاق">✕</a>'));
  document.querySelector('.drop').hidden=true;document.getElementById('lclose').onclick=function(e){e.preventDefault();local()};
  openDoc(function(){return f.arrayBuffer()},'f:'+f.name+':'+f.size,f.name,{local:true})}}
function lastRead(){var k=S.get('last',null);return k?S.get('pos:'+k,null):null}
function mine(){setNav('mine');title(t('قراءاتي'));var items=[];
 try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('pos:')===0){var v=S.get(k,null);if(v)items.push({k:k.slice(4),v:v,bm:S.get('bm:'+k.slice(4),[])})}}}catch(e){}
 items.sort(function(a,b){return(b.v.at||0)-(a.v.at||0)});
 var h=t('<h1>🔖 قراءاتي وعلاماتي</h1><p class="small">كل هذا محفوظ على جهازك فقط (لا حسابات ولا تتبع).</p>');
 h+=items.length?'<ul class="list">'+items.map(function(it){var v=it.v,b=v.id&&byId[v.id];return '<li class="card" style="margin:0"><b>'+esc(ptitle(v))+t('</b><div class="small">آخر صفحة: ')+ar(v.p)+(v.n?t(' من ')+ar(v.n):'')+(it.bm.length?t(' · علامات: ')+it.bm.map(ar).join(t('، ')):'')+'</div>'+(b?'<a class="btn pri" href="#/read/'+b.id+t('">تابع القراءة</a>'):t('<a class="btn sec" href="#/local">افتح الملف من جهازك للمتابعة</a>'))+'</li>'}).join('')+'</ul>':t('<p class="empty">لم تبدأ قراءة أي كتاب بعد. <a href="#/books">تصفح الكتب</a></p>');
 h+=t('<h2>💾 محفوظ للقراءة دون اتصال</h2><div id="sv" class="small">…</div>');app.innerHTML=h;
 var sv=S.get('saved',[]).filter(function(id){return byId[id]});var el=document.getElementById('sv');
 if(!('caches' in window)){el.textContent=t('غير مدعوم في هذا المتصفح.');return}
 Promise.all(sv.map(function(id){return isSaved(byId[id]).then(function(s){return s?id:null})})).then(function(r){r=r.filter(Boolean);el.innerHTML=r.length?'<ul class="shelf">'+r.map(function(id){return card(byId[id])}).join('')+'</ul>':t('لا يوجد. افتح صفحة كتاب متاح هنا واضغط «احفظه للقراءة دون اتصال».')})}
function about(){setNav('');title(t('عن المكتبة'));
 var nh=HOSTED.length,nf=L.books.filter(function(b){return b.legal==='free'}).length,nc=L.books.filter(function(b){return b.legal==='copyright'}).length;
 app.innerHTML=t('<h1>ℹ️ عن ')+SITE+'</h1><div class="card"><p class="ded"><b>'+waqfH()+t('</b></p><p>مكتبة مجانية تجمع كتبًا نافعة موثقة في العقيدة والحديث والتفسير والفقه والسيرة والرقائق واللغة، ليقرأها المسلم ويحمّلها دون حساب ولا إعلانات.</p></div>')+
 t('<div class="card"><h2>🎓 منهج اختيار الكتب</h2><ul><li>لا يدخل كتاب إلا ومعه رابط يثبت أن عالمًا معتبرًا أوصى به أو أثنى عليه أو شرحه (أكثرها من الموقعين الرسميين للشيخ ابن باز والشيخ ابن عثيمين رحمهما الله).</li><li>ما لم نجد له تزكية موثقة لم ندخله، ولو كان مشهورًا.</li><li>نذكر سنة وفاة المؤلف حين تكون معروفة مشهورة، ونتركها عند عدم التثبت.</li></ul></div>')+
 t('<div class="card"><h2>⚖️ حقوق النشر</h2><ul><li><b>متاح هنا (')+ar(nh)+t('):</b> (١) نسخ مصوّرة لطبعات قديمة في الملك العام، (٢) ملفات PDF من «دار الإسلام» IslamHouse، وهي تنشر المواد المفتوحة الحقوق وتجيز لزوّارها نشرها بأي وسيلة دون تغيير المحتوى العلمي مع ذكر المصدر؛ ونعرضها كما هي دون أي تعديل وننسبها إليها في صفحة كل كتاب. لا نستضيف أي طبعة حديثة محققة بغير إذن.</li><li><b>روابط مجانية (')+ar(nf)+t('):</b> كتب نحيل إلى قراءتها أو تحميلها مجانًا من مصدرها: دار الإسلام وموقع تراث وsunnah.com ومواقع العلماء الرسمية والمكتبة الشاملة، ولا نستضيف ملفاتها.</li><li><b>محفوظ الحقوق (')+ar(nc)+t('):</b> لا ننشرها احترامًا لحقوق الحفظ، ونضع الروابط الرسمية للناشر أو الشراء.</li></ul></div>')+
 t('<div class="card"><h2>🔒 الخصوصية والقراءة</h2><ul><li>لا حسابات ولا تعليقات ولا تتبع. موضع القراءة والعلامات تُحفظ على جهازك فقط.</li><li>يمكنك فتح أي ملف PDF من جهازك لقراءته هنا دون رفعه لأي مكان.</li><li>يمكنك حفظ الكتب المتاحة على جهازك لقراءتها دون اتصال.</li><li>قارئ PDF مبني على مكتبة pdf.js مفتوحة المصدر (Apache 2.0) ومستضاف داخل الموقع.</li></ul></div>')+
 t('<div class="notice"><b>تنبيه:</b> هذا جهد فردي قد يقع فيه الخطأ، ويحتاج إلى مراجعة أهل العلم. الملفات المستضافة نسخ مصوّرة من طبعات قديمة فقد تظهر فيها آثار الطباعة. من وجد خطأً أو أراد إضافة كتاب فليراسلنا على: <a href="')+mail(t('مكتبة الوقف: اقتراح أو تصحيح'))+'" dir="ltr">'+EMAIL+t('</a> ويرسل اسم الكتاب (ومصدر تزكيته إن وُجد)، وسننظر فيه بإذن الله.</div>')+
 t('<p class="small">آخر تحديث للفهرس: ')+esc(L.updated)+'</p>'}
function notFound(){setNav('');title(t('غير موجود'));app.innerHTML=t('<p class="empty">الصفحة غير موجودة. <a href="#/">العودة للرئيسية</a></p>')}

// ---------- router ----------
function route(){var h=location.hash.replace(/^#\/?/,''),qs='',i=h.indexOf('?');if(i>=0){qs=h.slice(i+1);h=h.slice(0,i)}
 var p=h.split('/').map(decodeURIComponent),q={};qs.split('&').forEach(function(kv){if(!kv)return;var a=kv.split('=');q[a[0]]=decodeURIComponent((a[1]||'').replace(/\+/g,' '))});
 if(V&&p[0]!=='read'&&p[0]!=='local'){if(V.doc){try{V.doc.destroy()}catch(e){}}V=null}
 if(p[0]==='read'&&V&&V.doc&&V.meta.id===p[1])return;
 switch(p[0]){case'':home();break;case'books':books(p[1],q.q,q.l);break;case'book':book(p[1]);break;case'read':read(p[1],p[2]);break;case'local':local();break;case'mine':mine();break;case'about':about();break;default:notFound()}
 document.documentElement.classList.remove('opening','opening-home');
 if(p[0]!=='books'||!q.q)window.scrollTo(0,0);closeMenu()}
var mb=document.getElementById('menuBtn'),dr=document.getElementById('drawer');
function closeMenu(){dr.hidden=true;mb.setAttribute('aria-expanded','false')}
mb.onclick=function(e){e.stopPropagation();dr.hidden=!dr.hidden;mb.setAttribute('aria-expanded',String(!dr.hidden))};
document.addEventListener('click',function(e){if(!dr.hidden&&!dr.contains(e.target))closeMenu()});
document.getElementById('themeBtn').onclick=function(){var d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;S.set('theme',t);try{localStorage.setItem('theme',t)}catch(e){}};
dr.addEventListener('click',function(e){var b=e.target.closest('[data-fs]');if(!b)return;var cur=parseFloat(getComputedStyle(document.documentElement).fontSize)||17,n=Math.max(14,Math.min(24,cur+(+b.dataset.fs)));document.documentElement.style.setProperty('--fs',n+'px');try{localStorage.setItem('fs',n)}catch(e){}});
function hh(){var t=document.querySelector('.top');if(t)document.documentElement.style.setProperty('--hh',(t.offsetHeight-1)+'px')}addEventListener('resize',hh);hh();
if(EN&&EN.static)EN.static();
var lb=document.getElementById('langBtn');if(lb)lb.onclick=function(){try{localStorage.setItem('lang',EN?'ar':'en')}catch(e){}location.reload()};
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
