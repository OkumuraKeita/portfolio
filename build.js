import fs from 'node:fs'
import {marked} from 'marked'
import board from './board.js'
fs.rmSync('dist',{force:true,recursive:true})
fs.cpSync('public','dist',{recursive:true})
fs.writeFileSync('dist/board.svg',board)
const github='https://github.com/nanobitt693'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const nav={Home:'/',About:'/#about',Works:'/works/',Blog:'/blog/'}
function page(path,title,body){
 const dir='dist'+path
 fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+'index.html',`<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | 奥村啓太</title><link rel="stylesheet" href="/style.css">
<header><div class="wrap"><a class="logo" href="/"><b>&gt;_</b> Keita Okumura</a><nav>${Object.entries(nav).map(([n,url])=>`<a class="${path===url||url==='/blog/'&&path.startsWith(url)?'current':''}" href="${url}">${n}</a>`).join('')}</nav></div></header>
<main>${body}</main><footer class="wrap">© Keita Okumura <a href="${github}">GitHub ↗</a></footer></html>`)
}
const posts=fs.readdirSync('posts').filter(f=>f.endsWith('.md')).sort().reverse().map(f=>{
 if(!/^\d{4}-\d\d-\d\d-[a-z0-9-]+\.md$/.test(f))throw Error(f)
 const [line,...body]=fs.readFileSync('posts/'+f,'utf8').trim().split(/\r?\n/)
 if(!line.startsWith('# '))throw Error(f)
 const title=esc(line.slice(2)),date=f.slice(0,10),url='/blog/'+f.slice(0,-3)+'/'
 page(url,title,`<article class="wrap"><a href="/blog/">← Blog</a><p><time>${date}</time></p><h1>${title}</h1>${marked.parse(body.join('\n'))}</article>`)
 return `<a class="row" href="${url}"><time>${date}</time><strong>${title}</strong><b>→</b></a>`
})
const heading=(en,ja)=>`<h2><b>//</b> ${en} <small>${ja}</small></h2>`
const work=`<a class="card" href="${github}/english-practice-quiz"><b>↗</b><h3>English Practice</h3><p>単語・熟語・文法を日英両方向で練習し、間違えた問題をセットごとに復習できるクイズアプリ。</p><span>GitHub ↗</span></a>`
page('/works/','Works',`<section class="wrap">${heading('Works','制作物')}${work}</section>`)
page('/blog/','Blog',`<section class="wrap">${heading('Blog','記事一覧')}${posts.join('')}</section>`)
const profile=[['所属','会津大学 コンピュータ理工学部'],['学年','学部2年（B2）'],['卒業予定','2029年3月'],['専攻','Computer Science and Engineering'],['希望職種','ソフトウェアエンジニア・組込みエンジニア']]
page('/','Keita Okumura',`<div class="hero"><div class="wrap">
<div><div class="status">University of Aizu &nbsp; / &nbsp; B2</div>
<h1>奥村 啓太</h1><div class="english">Keita Okumura</div>
<p>会津大学 コンピュータ理工学部の学部2年生です。<br>組込み・自動運転・低レイヤーに関心があります。</p>
<div class="actions"><a href="/works/">制作物を見る <span>→</span></a><a href="${github}">GitHub <span>↗</span></a></div></div>
<img src="/board.svg" alt="マイコンとプリント基板の立体図"></div></div>
<section id="about" class="wrap">${heading('About','プロフィール')}
<div class="grid"><dl>${profile.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
<div class="interests"><h3>関心分野</h3>${['組込みシステム','自動運転','低レイヤー'].map((t,i)=>`<div><b>0${i+1}</b> ${t}</div>`).join('')}</div></div></section>
<section class="wrap">${heading('Works','制作物')}${work}</section>
<section class="wrap">${heading('Blog','最新記事')}${posts.slice(0,3).join('')}<a class="more" href="/blog/">記事一覧を見る →</a></section>`)
