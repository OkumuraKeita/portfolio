const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const plane=(y,body)=>`<g transform="matrix(.91 .47 -.91 .47 315 ${y})">${body}</g>`
const square=(r,c,s,w=1)=>`<rect x="-${r}" y="-${r}" width="${2*r}" height="${2*r}" rx="7" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
const sides=f=>repeat(4,i=>`<g transform="rotate(${90*i})">${f(i)}</g>`)
const traces=sides(k=>repeat(15,i=>{
 const x=i*10-70,d=x*.75,y=93+((i*37+k*7)%48)*(1-Math.abs(x)/72)
 return `<path d="M${x} 56v33l${d} ${Math.abs(d)}V${y+Math.abs(d)}" stroke="${i%4?'#277d85':'#59ffe1'}" fill="none" stroke-width="1.6"/><circle cx="${x+d}" cy="${y+Math.abs(d)}" r="3" fill="#102735" stroke="#65dfcf" stroke-width="1.6"/>`
}))
export default `<svg viewBox="0 0 630 490" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="pcb" x2="1" y2="1"><stop stop-color="#17374a"/><stop offset="1" stop-color="#081624"/></linearGradient>
<linearGradient id="ic" x2=".8" y2="1"><stop stop-color="#405369"/><stop offset="1" stop-color="#101927"/></linearGradient>
<filter id="blur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
${plane(300,square(169,'none','#22505a'))}
${repeat(10,i=>plane(279-i,square(160,'#091827',i?'#215560':'#51bfbe')))}
${plane(269,square(160,'url(#pcb)','#69d8d2',2)+square(154,'none','#225565')+traces+sides(()=>`<circle cx="137" cy="137" r="10" fill="#081420" stroke="#87a5a9" stroke-width="4"/>`)+square(85,'#0c2332','#58fddd')+sides(()=>repeat(16,i=>`<rect x="${i*9-70}" y="70" width="5" height="16" fill="#94ffe9"/>`)))}
<ellipse cx="315" cy="260" rx="136" ry="64" fill="#00ffcf" opacity=".55" filter="url(#blur)"/>
${sidesGuides()}
${repeat(5,i=>plane(205-i,sides(()=>repeat(16,j=>`<rect x="${j*9-70}" y="71" width="5" height="27" rx="1" fill="${i===4?'#c3f7ee':'#509999'}"/>`))))}
${repeat(23,i=>plane(202-i,square(81,'#0b1524',i===0||i===8?'#48ffe0':'#142235')))}
${plane(179,square(81,'url(#ic)','#97b9c8',2)+square(72,'none','#556979')+`<circle cx="-62" cy="62" r="3" fill="#66ffe3"/><path d="M-19 -21L-43 0L-19 21M19 -21L43 0L19 21M9 -32L-9 32" stroke="#65ffdc" stroke-width="8" fill="none"/>`)}
<g fill="none" stroke="#549496"><path d="M206 171H131L81 121H30M449 286H517L565 238H606"/><g fill="#62ffda"><circle cx="206" cy="171" r="3"/><circle cx="449" cy="286" r="3"/></g></g>
<g fill="#7fb4bb" font-family="monospace" font-size="12" letter-spacing="2"><text x="30" y="110">MCU</text><text x="575" y="228">PCB</text></g></svg>`
function sidesGuides(){return [-136,0,136].map(x=>`<path d="M${315+x} ${x?203:276}v64" stroke="#72ffdf" stroke-dasharray="4 5"/>`).join('')}
