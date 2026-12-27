import fs from 'node:fs'
import {marked} from 'marked'
fs.rmSync('dist',{force:true,recursive:true})
fs.cpSync('public','dist',{recursive:true})
const github='https://github.com/OkumuraKeita'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const nav={'About me':'/',Product:'/works/',Link:'/link/',Blog:'/blog/'}
function page(path,title,body){
 const dir='dist'+path
 fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+'index.html',`<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | 奥村啓太</title><link rel="stylesheet" href="/style.css">
<header><a class="name" href="/">Keita Okumura</a>
<nav aria-label="メインナビゲーション">${Object.entries(nav).map(([label, url]) => {
 const active = path === url || (url === '/blog/' && path.startsWith(url))
 return `<a href="${url}"${active ? ' aria-current="location"' : ''}>${label}</a>`
}).join('')}</nav></header>
<main>${body}</main><footer>© Keita Okumura</footer></html>`)
}
const posts=(fs.existsSync('posts') ? fs.readdirSync('posts') : []).filter(f=>f.endsWith('.md')).sort().reverse().map(f=>{
 if(!/^\d{4}-\d\d-\d\d-[a-z0-9-]+\.md$/.test(f))throw Error(f)
 const [line,...body]=fs.readFileSync('posts/'+f,'utf8').trim().split(/\r?\n/)
 if(!line.startsWith('# '))throw Error(f)
 const title=esc(line.slice(2)),date=f.slice(0,10),url='/blog/'+f.slice(0,-3)+'/'
 page(url,title,`<article class="wrap"><a href="/blog/">← Blog</a><p><time>${date}</time></p><h1>${title}</h1>${marked.parse(body.join('\n'))}</article>`)
 return `<a class="row" href="${url}"><time>${date}</time><strong>${title}</strong><b>→</b></a>`
})
page('/works/', 'Product', '<h1>Product</h1>')
page('/link/', 'Link', `<h1>Link</h1><a href="${github}">GitHub · OkumuraKeita</a>`)
page('/blog/', 'Blog', `<h1>Blog</h1>${posts.join('')}`)
const profile=[['所属','会津大学 コンピュータ理工学部'],['学年','学部2年（B2）'],['卒業予定','2029年3月'],['専攻','Computer Science and Engineering']]
page('/', 'About me', `<h1>About me</h1><h2>奥村 啓太</h2>
<p>会津大学（University of Aizu）でコンピュータ理工学を学んでいます。</p>
<dl>${profile.map(([label,value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`)
