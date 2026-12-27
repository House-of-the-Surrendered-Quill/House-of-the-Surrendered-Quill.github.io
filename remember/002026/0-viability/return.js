// A folding score for the Remember bells. Only the local edition supplies a letter.
const openReturn = (() => {
 const room=document.createElement('dialog'); room.id='returnRoom';room.setAttribute('aria-labelledby','rrTitle')
 const letter=document.querySelector('#keepsake')
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const wheel=(x,y,r,n,reverse=false)=>`<g transform="translate(${x} ${y}) scale(${r/40})"><g class="turn ${reverse?'back':''}">
 ${repeat(n,i=>`<path transform="rotate(${360*i/n})" d="M-4 -36L-3 -44H3L4 -36Z"/>`)}
 <circle r="36" fill="none" stroke="currentColor" stroke-width="6"/>
 ${repeat(6,i=>`<path transform="rotate(${60*i})" d="M-2 0L-4 -34H4L2 0Z"/>`)}
 <circle r="9" fill="url(#rrBrass)"/><circle r="4" fill="#182735"/></g></g>`
 function bird(side,metal,ink){return `<g transform="translate(${side===1?139:501} 245) scale(${side} 1)" color="${metal}" fill="currentColor">
 <path d="M-12 -36L-19 0M6 -37L15 0M-26 0H-8M7 0H24" stroke="currentColor" stroke-width="4"/>
 <g class="nod" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
 <path d="M-21 -43L-104 -11Q-70 -12 -19 -29L-87 4Q-47 1 -8 -29" fill="${ink}"/>
 <path fill="${ink}" d="M-65 -49Q-24 -52 -4 -88Q7 -109 34 -109C66 -107 72 -76 59 -57Q46 -22 8 -21Q-29 -18 -65 -49Z"/>
 <path d="M58 -88L89 -76L59 -73ZM9 -95Q-9 -108 -14 -125Q4 -118 18 -100M14 -104Q3 -126 11 -135L25 -108" fill="url(#rrBrass)"/>
 <path d="M61 -80L85 -76M18 -100Q44 -110 55 -89M29 -68Q35 -52 56 -52M25 -63Q32 -41 50 -44" fill="none"/>
 <circle cx="42" cy="-85" r="10" fill="#121a28"/><circle cx="43" cy="-85" r="4"/><circle cx="45" cy="-87" r="1.6" fill="#fff"/>
 <path d="M19 -62Q-7 -83 -78 -44Q-50 -33 -11 -33Q24 -34 19 -62Z" fill="${ink}"/>
 ${repeat(5,i=>`<path d="M-6 -57Q${-22-i*7} ${-59+i*5} ${-65+i*10} ${-44+i*2}" fill="none" stroke-width="1.25"/>`)}
 <g stroke="none">${wheel(3,-52,19,12,side===1)}${wheel(24,-34,7,8,side!==1)}</g>
 </g></g>`}
 room.innerHTML=`<style>
 #returnRoom{position:fixed;inset:0;margin:auto;width:min(94vw,610px);max-height:94svh;overflow:auto;overscroll-behavior:contain;padding:22px 12px 14px;border:1px solid #b28b60;box-shadow:inset 0 0 0 4px #131421,inset 0 0 0 5px #af855941,0 18px 65px #000b;background:radial-gradient(ellipse at 80% 30%,#66334944,transparent 55%),radial-gradient(ellipse at 10% 24%,#28747b40,transparent 60%),#0d1020;color:#fbe7c9}
 #returnRoom [hidden]{display:none}#returnRoom small{letter-spacing:.19em;font-size:10px}#rrTitle{font:italic normal clamp(29px,5.4vh,43px) Georgia,serif;margin:5px 0 0;letter-spacing:-.025em}
 #rrScene{display:block;width:100%;max-height:35svh;margin:0 auto}#rrScene .turn{animation:rrSpin 45s linear infinite}#rrScene .back{animation:rrSpin 31s linear infinite reverse}#rrScene .nod{transition:transform .44s cubic-bezier(.6,.1,.3,1);transform-origin:0 -26px}
 #returnRoom.bow .nod{transform:rotate(31deg)}@keyframes rrSpin{to{transform:rotate(360deg)}}
 #rrLine{margin:6px auto 15px;max-width:30em;text-wrap:balance;font-size:clamp(15px,3.8vw,18px)}#returnRoom button{margin:3px;padding:10px 18px;min-height:44px}#rrEnter{border:1px solid #ffdc9e;background:#ffdc9e;color:#221c2e;min-width:180px}#returnRoom code{font:16px monospace}#rrClose,#rrAgain{border-color:transparent;background:transparent;color:#f3cf95;font-size:15px;text-decoration:underline dotted #b89c7a;text-underline-offset:4px;padding:8px 13px}
 #rrPaper{text-align:left;max-width:26em;border-top:1px solid #ebc07e70;width:94%;margin:12px auto 4px;padding:4px 5px}#rrPaper p{font-size:17px;margin:13px 0;line-height:1.55}#rrPaper .sign{font-style:italic;text-align:right;color:#fcd699}
 #rrKeys{display:flex;justify-content:center;gap:5px}#rrKeys button{padding:0;margin:0;border-radius:6px 6px 24px 24px;height:56px;width:min(13vw,54px);font-size:20px}#rrKeys button.echo{background:#9ee0e4;color:#152932;box-shadow:0 0 20px #b4faff66}
 #rrNotes{min-height:26px;letter-spacing:.16em;color:#ffe4ae;font-variant-numeric:tabular-nums}#returnRoom button:focus-visible{outline:2px solid #9fe9e3;outline-offset:2px}
 @media(prefers-reduced-motion:reduce){#rrScene .turn{animation:none}#rrScene .nod{transition:none}}
 </style>
 <small>${letter?'At &nbsp; $HOME':'A mechanical nocturne'}</small>
 <h2 id="rrTitle">The way back</h2>
 <svg id="rrScene" viewBox="0 0 640 285" aria-hidden="true">
 <defs><linearGradient id="rrBrass" x2=".8" y2="1"><stop stop-color="#fff2ba"/><stop offset=".48" stop-color="#edb76f"/><stop offset="1" stop-color="#8e5535"/></linearGradient>
 <linearGradient id="rrSky"><stop stop-color="#144351"/><stop offset=".5" stop-color="#14182e"/><stop offset="1" stop-color="#663345"/></linearGradient>
 <radialGradient id="rrGlow"><stop stop-color="#ffe8a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd182" stop-opacity="0"/></radialGradient></defs>
 <g fill="none" stroke="#d1ab77"><circle cx="320" cy="138" r="119" stroke-opacity=".48"/><circle cx="320" cy="138" r="109" fill="url(#rrSky)"/>
 ${repeat(60,i=>`<path transform="rotate(${6*i} 320 138)" d="M320 20v${i%5===0?8:3}"/>`)}
 <path d="M19 245H621M37 251H603M320 29V245M212 138H428" opacity=".4"/>
 <path d="M79 112Q320 -38 561 112" opacity=".42"/><path d="M202 138Q320 190 438 138M202 138Q320 86 438 138" opacity=".5"/></g>
 <g fill="#ffebbe">${repeat(62,i=>`<circle cx="${32+i*113%576}" cy="${18+i*163%194}" r="${i%4*.35+.45}" opacity="${.25+i%7*.1}"/>`)}
 ${repeat(5,i=>`<text x="${244+i*38}" y="149" font-size="29" font-family="Georgia,serif" text-anchor="middle">${'ASTRA'[i]}</text>`)}
 <text x="320" y="196" font-family="Georgia,serif" text-anchor="middle" font-size="18" letter-spacing="5">27872</text>
 <g id="rrStar" transform="translate(320 76)"><circle r="40" fill="url(#rrGlow)"/><path d="M0 -28Q2 -2 20 0Q2 2 0 28Q-2 2 -20 0Q-2 -2 0 -28"/><circle r="4" fill="white"/></g></g>
 ${bird(1,'#9ce1e3','#103343')}${bird(-1,'#f5c17d','#472736')}
 <path d="M68 245H192M448 245H572M270 245H370" stroke="url(#rrBrass)" stroke-width="5"/>
 <g fill="#dfb376" color="#dfb376">${wheel(320,245,19,16)}</g></svg>
 <div id="rrPrelude"><p id="rrLine">One star, seen twice.<br>Once on the way out. Once on the way home.</p>
 <button id="rrEnter" autofocus><code>cd</code> &nbsp; ↵ &nbsp; Return</button></div>
 <div id="rrDuet" hidden><p>Play any three notes. Listen for the other bird.</p>
 <div id="rrKeys">${repeat(5,i=>`<button aria-label="Note ${i+1}">${i+1}</button>`)}</div>
 <p id="rrNotes" role="status"></p><div id="rrPaper" hidden></div>
 <button id="rrAgain">Take another bow</button></div>
 <button id="rrClose">Hang up</button>`
 document.body.append(room)
 const q=s=>room.querySelector(s), keys=Array.from(q('#rrKeys').children)
 if(letter){q('#rrPaper').append(letter.content.cloneNode(true));q('#rrPaper').hidden=false}
 const pending=new Set(), reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let bus, memory=[], answering=false, tick=0
 const later=(ms,fn)=>{let id=setTimeout(()=>{pending.delete(id);if(room.open)fn()},ms);pending.add(id)}
 function reset(){
   pending.forEach(clearTimeout);pending.clear();memory=[];answering=false;tick=0
   room.classList.remove('bow');keys.forEach(k=>k.classList.remove('lit','echo'))
   if(bus){const old=bus;old.gain.setTargetAtTime(0,ac.currentTime,.018);setTimeout(()=>old.disconnect(),125);bus=null}
 }
 function start(){reset();sound();bus=ac.createGain();bus.gain.value=.66;bus.connect(ac.destination)}
 // Sine partials: felt, pin, and a short, slightly sharp tine. Audio-clock scheduling.
 function strike(midi,at,level,pan=0,hold=2.4){
   const out=ac.createStereoPanner();out.pan.value=pan;out.connect(bus)
   for(const [mul,vol,tail] of [[1,1,1],[2.001,.28,.7],[3.012,.08,.4],[5.18,.06,.14]]){
     const o=ac.createOscillator(),g=ac.createGain()
     o.frequency.value=440*2**((midi-69)/12)*mul
     const end=at+hold*tail
     g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(level*vol,at+.013);g.gain.exponentialRampToValueAtTime(.00001,end)
     o.connect(g).connect(out);o.start(at);o.stop(end+.01)
   }
 }
 function star(x){q('#rrStar').setAttribute('transform',`translate(${320+(reduced.matches?0:x*37)} ${76+Math.abs(x)*5})`)}
 function bow(){room.classList.add('bow');later(1080,()=>room.classList.remove('bow'))}
 function motif(){
   const t=ac.currentTime+.08
   ;[64,76,78,76,64].forEach((m,i)=>{
     const at=t+[0,.65,1.19,2.04,2.77][i]
     strike(m,at,.13,(i-2)*.32,3.4);strike([45,52,50,47,40][i],at,.084,0,4.1)
     strike([59,68,69,66,59][i],at+.2,.073,0,3.3)
     later(1000*(at-t+.08),()=>star(i-2))
   })
   later(3680,()=>star(0))
 }
 function encore(){
   start();star(0);q('#rrPrelude').hidden=true;q('#rrDuet').hidden=false;room.scrollTop=0
   q('#rrNotes').textContent='· · · ✦ · ·';keys[0].focus({preventScroll:true})
   const t=ac.currentTime+.03
   ;[40,47,56,59,66,76].forEach((m,i)=>strike(m,t+i*.09,.09,(i-2.5)/4,4.6))
   bow()
 }
 function playKey(i){
   if(answering||q('#rrDuet').hidden)return
   sound();if(!memory.length){tick++;q('#rrNotes').textContent=''}
   const count=tick
   function note(j,reply){
     const css=reply?'echo':'lit';keys[j].classList.add(css);later(270,()=>keys[j].classList.remove(css))
     star(j-2);const at=ac.currentTime+.01
     strike([64,68,71,76,78][j],at,.16,reply ? .62 : -.62)
     if(reply)strike([52,52,47,52,47][j],at,.085,.1,3)
     q('#rrNotes').textContent+=`${j+1} `
   }
   note(i,false);memory.push(i)
   if(memory.length===3){
      answering=true
      later(510,()=>note(memory[1],true));later(1020,()=>{note(memory[0],true);bow()})
      later(1450,()=>{memory=[];answering=false});later(2120,()=>{if(tick===count)star(0)})
   }
 }
 keys.forEach((key,i)=>key.onclick=()=>playKey(i))
 room.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing)return
    if(e.key==='Enter'&&!q('#rrPrelude').hidden&&e.target!==q('#rrClose')){e.preventDefault();if(!e.repeat)encore()}
    if(/^[1-5]$/.test(e.key)){e.preventDefault();if(!e.repeat)playKey(+e.key-1)}
 })
 q('#rrEnter').onclick=encore;q('#rrAgain').onclick=encore;q('#rrClose').onclick=()=>room.close()
 room.onclose=()=>{if(!room.open)reset()}
 return ()=>{
   stop();notes=[];$('#phrase').textContent='✦';start();star(0)
   q('#rrPrelude').hidden=false;q('#rrDuet').hidden=true
   room.showModal();room.scrollTop=0;motif()
 }
})()
