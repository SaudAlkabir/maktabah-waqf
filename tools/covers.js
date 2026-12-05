// Generates original cover images (docs/covers/<id>.webp). Run: node tools/covers.js  (needs puppeteer-core + Chrome)
const puppeteer=require('puppeteer-core');const fs=require('fs');const path=require('path');
const root=path.resolve(__dirname,'..');
const ONLY=process.env.ONLY?process.env.ONLY.split(','):null; // optional: comma-separated ids to (re)generate
const data=JSON.parse(fs.readFileSync(path.join(root,'content/covers.json'),'utf8')).filter(k=>!ONLY||ONLY.includes(k.id));
const PAL={aqeedah:['#0d4a38','#06281f'],hadith:['#6a1f2c','#3a0f18'],tafsir:['#1d3f63','#0e2138'],fiqh:['#6b4a1d','#38250c'],seerah:['#0c5a63','#06323a'],raqaiq:['#512d66','#2b1638'],lugha:['#34495a','#1a2630'],majami:['#4a4a1c','#25250c']};
const star=(c)=>`<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><g fill='none' stroke='${c}' stroke-width='1.2'><rect x='16' y='16' width='40' height='40'/><rect x='16' y='16' width='40' height='40' transform='rotate(45 36 36)'/><circle cx='36' cy='36' r='9'/><circle cx='0' cy='0' r='9'/><circle cx='72' cy='0' r='9'/><circle cx='0' cy='72' r='9'/><circle cx='72' cy='72' r='9'/></g></svg>`;
const html=(b)=>{const [c1,c2]=PAL[b.cat];const pat='data:image/svg+xml;utf8,'+encodeURIComponent(star('#e3c27a'));
return `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:N;src:url(file://${root}/docs/fonts/naskh.woff2);font-weight:400 700}
*{box-sizing:border-box;margin:0}
body{width:360px;height:504px;font-family:N,"Noto Naskh Arabic",serif;color:#f7efd9;position:relative;overflow:hidden;background:radial-gradient(120% 90% at 50% 30%,${c1},${c2})}
.pat{position:absolute;inset:0;background:url("${pat}");opacity:.16}
.fr{position:absolute;inset:14px;border:2px solid #d9b45f;border-radius:6px}
.fr2{position:absolute;inset:22px;border:1px solid rgba(217,180,95,.55);border-radius:3px}
.spine{position:absolute;inset-block:0;inset-inline-end:0;width:16px;background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.07) 60%,rgba(0,0,0,.18))}
.cat{position:absolute;top:38px;left:0;right:0;text-align:center;font-size:17px;color:#e3c27a;letter-spacing:.5px}
.orn{position:absolute;top:70px;left:50%;transform:translateX(-50%);width:54px;height:54px}
.ti{position:absolute;top:140px;bottom:140px;left:44px;right:44px;display:flex;align-items:center;justify-content:center;text-align:center}
.ti div{font-weight:700;line-height:1.5;color:#fff7e0;text-shadow:0 2px 10px rgba(0,0,0,.35)}
.line{position:absolute;left:90px;right:90px;bottom:128px;height:2px;background:linear-gradient(90deg,transparent,#d9b45f,transparent)}
.au{position:absolute;bottom:62px;left:34px;right:34px;text-align:center;font-size:21px;color:#f1dba0;line-height:1.5}
.lib{position:absolute;bottom:34px;left:0;right:0;text-align:center;font-size:12px;color:rgba(247,239,217,.6)}
</style></head><body><div class="pat"></div><div class="fr"></div><div class="fr2"></div><div class="spine"></div>
<div class="cat">${b.catName}</div>
<svg class="orn" viewBox="0 0 54 54"><g fill="none" stroke="#e3c27a" stroke-width="1.6"><rect x="10" y="10" width="34" height="34"/><rect x="10" y="10" width="34" height="34" transform="rotate(45 27 27)"/><circle cx="27" cy="27" r="6" fill="#e3c27a"/></g></svg>
<div class="ti"><div id="t">${b.title}</div></div><div class="line"></div>
<div class="au">${b.author}</div><div class="lib">مكتبة الوقف</div>
<script>var t=document.getElementById('t'),box=t.parentElement,s=46;t.style.fontSize=s+'px';while(s>20&&(t.scrollHeight>box.clientHeight||t.scrollWidth>box.clientWidth)){s-=1;t.style.fontSize=s+'px'}</script>
</body></html>`};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:360,height:504,deviceScaleFactor:1});let tot=0;
for(const k of data){fs.writeFileSync('/tmp/cover.html',html(k));await p.goto('file:///tmp/cover.html');await p.evaluateHandle('document.fonts.ready');await new Promise(r=>setTimeout(r,60));
const out=path.join(root,'docs/covers',k.id+'.webp');await p.screenshot({path:out,type:'webp',quality:80});tot+=fs.statSync(out).size}
console.log(data.length,'covers',Math.round(tot/1024)+'KB');await b.close()})();
