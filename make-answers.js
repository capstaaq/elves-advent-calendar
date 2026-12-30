// Builds yana/index.html (the answer key) from the tasks in index.html.
// Run after changing the tasks: node make-answers.js (B2) or node make-answers.js b1 (B1), node make-answers.js a2 (A2)
const fs=require('fs'),path=require('path'),lv=process.argv[2]||'',dir=path.join(__dirname,lv),tag=lv?' '+lv.toUpperCase():'';
const src=fs.readFileSync(path.join(dir,'index.html'),'utf8').replace(/\r\n/g,'\n');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);if(i<0||j<0)throw Error('not found: '+a);return src.slice(i,j)};
const js=cut('/* ---------- drawings','/* ---------- content')+cut('/* ---------- content','/* ---------- state');
const {T,L,MSG,H}=new Function(js+';return {T,L,MSG,H}')();
const defs=cut('<svg width="0"','<header');

const ans=t=>`<mark>${t}</mark>`;
const show={
 quiz:d=>(d.a?`<p class="note"><b>Текст повідомлення:</b> <span lang="en">${d.a}</span></p>`:'')+`<ol lang="en">${d.q.map(([q,o,why])=>`<li><p>${q.includes('___')?q.replace('___',ans(o[0])):q+'<br>'+ans(o[0])}</p><small>${why}</small></li>`).join('')}</ol>`,
 match:d=>`<ul class="pairs" lang="en">${d.p.map(([a,b,u])=>`<li><p>${a} ${ans(b)}</p><small lang="uk">${u}</small></li>`).join('')}</ul>`,
 fill:d=>`<ol lang="en">${d.q.map(([cue,s])=>{const a=s.match(/\[(.+?)\]/)[1].split('|');return `<li><p>${cue?`<span class="cue">${cue}</span>`:''}${s.replace(/\[.+?\]/,ans(a[0]))}</p>${a.length>1?`<small><span lang="uk">Також приймається:</span> ${a.slice(1).join(' / ')}</small>`:''}</li>`}).join('')}</ol>`,
 order:d=>`<ol lang="en">${d.q.map(a=>`<li><p>${ans(a[0])}</p>${a[1]?`<small><span lang="uk">Також приймається:</span> ${a[1]}</small>`:''}</li>`).join('')}</ol>`,
 hunt:d=>`<ol lang="en">${d.q.map(([s,w,why])=>{let hit=0;return `<li><p>${s.split(' ').map(t=>!hit&&t.replace(/[.,!?]/g,'')===w[0]?(hit=1,`<del>${t}</del>`):t).join(' ')}</p><small>${why}</small></li>`}).join('')}</ol>`,
 talk:d=>`<p class="note">Говоріння: правильної відповіді немає. Картки для розмови:</p><ol lang="en">${d.c.map(c=>`<li><p>${c}</p></li>`).join('')}</ol><p class="note"><b>Корисні фрази:</b> <span lang="en">${d.u.join(' / ')}</span></p>`,
 write:d=>`<p class="note">Письмо: ось приклад тексту.</p><blockquote lang="en">${d.x}</blockquote><p class="note"><b>Фрази із завдання:</b> <span lang="en">${d.u.map(u=>u[0]).join(' / ')}</span></p>`
};
const html=`<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<title>Відповіді до адвент-календаря${tag}</title>
<meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#06191f">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grandstander:wght@700;800&family=Nunito:wght@400;600;700;800&display=swap">
<style>
:root{color-scheme:dark;--bg:#06191f;--panel:#0d2c33;--raise:#143c44;--line:#2a5b62;--ink:#effaf7;--soft:#a8cfcb;--red:#d42a46;--ok:#8bebbd;--okbg:#0f4a3c;--rose:#ffb3c0;--disp:Grandstander,Nunito,"Trebuchet MS",sans-serif}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:84px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 Nunito,"Segoe UI",sans-serif;overflow-x:clip}
h1,h2{font-family:var(--disp);line-height:1.1;margin:0;text-wrap:balance}p{margin:0}
a{color:inherit}:focus-visible{outline:3px solid #ffd27a;outline-offset:3px}
header{background:linear-gradient(#04131a,#0a2f3a 45%,#1d6468);border-bottom:10px solid #e3f3f4}
header>div{max-width:1160px;margin:auto;padding:28px max(16px,4vw) 0;display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
h1{font-size:clamp(32px,5vw,50px)}
header p{margin:10px 0 0;max-width:52ch}
.btn{display:inline-flex;align-items:center;min-height:46px;margin:18px 0 28px;padding:9px 20px;border-radius:23px;background:var(--red);color:#fff;font-weight:800;text-decoration:none}
header svg{flex:none;height:clamp(110px,17vw,178px);width:auto;display:block}
@media(max-width:700px){header .deer{display:none}}@media(max-width:480px){header>div{gap:8px}header svg{height:104px}}
nav{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--line)}
nav div{max-width:1160px;margin:auto;display:flex;gap:7px;overflow-x:auto;padding:12px max(16px,4vw)}
nav a{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--raise);font:800 18px/1 var(--disp);padding-top:4px;text-decoration:none}
nav a:hover{background:var(--red)}
@media(min-width:900px){nav div{gap:5px;overflow:visible}nav a{flex:1 1 0}}
main{max-width:1160px;margin:auto;padding:26px max(16px,4vw) 60px;display:grid;gap:20px}
section{background:var(--panel);border-radius:22px;padding:clamp(18px,3vw,30px)}
.t{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px;align-items:center;margin-bottom:16px}
.n,.l{display:grid;place-items:center;width:54px;height:54px;font:800 27px/1 var(--disp);padding-top:5px}
.n{border-radius:14px;background:var(--red)}.l{border-radius:50%;background:#1b7a66}
h2{font-size:clamp(23px,3vw,30px)}.t span{color:var(--soft);font-size:15px}
ol,ul{margin:0;padding-left:26px;display:grid;gap:14px 40px}ul{list-style:none;padding:0}
@media(min-width:900px){ol,.pairs{grid-template-columns:repeat(2,minmax(0,1fr))}}
li::marker{font-weight:800;color:var(--rose)}
small{display:block;font-size:15px;color:var(--soft);margin-top:3px}
mark{background:var(--okbg);color:var(--ok);font-weight:800;border-radius:7px;padding:1px 7px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
del{color:#ffa3b0;font-weight:800;text-decoration-thickness:2px}
.cue{display:block;color:var(--soft)}strong{color:var(--rose)}
.note+*,*+.note{margin-top:14px}blockquote{margin:0;background:var(--raise);border-radius:16px;padding:16px 20px;max-width:75ch}
</style>
</head>
<body>
${defs}<header><div><div><h1>Відповіді до календаря${tag}</h1><p>Усі 24 дверцят. Таємне послання: <b lang="en">${MSG}</b>.</p><a class="btn" href="../">Відкрити календар</a></div>${H[1].draw()}${H[4].draw()}</div></header>
<nav aria-label="Дверцята"><div>${T.map((d,i)=>`<a href="#d${i+1}">${i+1}</a>`).join('')}</div></nav>
<main>
${T.map((d,i)=>`<section id="d${i+1}"><div class="t"><b class="n">${i+1}</b><div lang="en"><h2>${d.t}</h2><span>${d.k}</span></div><b class="l" title="Літера послання">${L[i]}</b></div>
${show[d.type](d)}</section>`).join('\n')}
</main>
</body>
</html>
`;
fs.mkdirSync(path.join(dir,'yana'),{recursive:true});
fs.writeFileSync(path.join(dir,'yana','index.html'),html);
console.log(T.length+' doors, '+(html.match(/<mark>/g)||[]).length+' answers, '+(html.match(/<del>/g)||[]).length+' errors marked');
