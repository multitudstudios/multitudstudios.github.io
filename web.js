import {crear,puntos,RECURSO} from './isla.js';
import {crearDados} from './dados.js';
import {TX} from './textos.js';
const $=i=>document.getElementById(i),$$=(s,p=document)=>[...p.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>{x=cl(x);return x*x*(3-2*x)};
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Tiendas. Mientras no haya enlace, la insignia muestra "Pronto" al pasar por encima o tocarla.
// Al salir el juego, poner aquí el enlace. Google Play: https://play.google.com/store/apps/details?id=com.multitudstudios.academy
const TIENDAS=[['gp','Google Play',''],['as','App Store','']];

/* ---------- idioma ---------- */
const base={};$$('[data-t]').forEach(e=>base[e.dataset.t]??=e.textContent.trim());
let LG='es',J=TX.es;const pide=()=>{try{return localStorage.getItem('ca-idioma')}catch{return null}};
// primero lo que eligió la persona; si no, el idioma del navegador; si no es ninguno de los cuatro, inglés
const detecta=()=>{const g=pide();if(TX[g])return g;for(const l of navigator.languages||[navigator.language||'']){const c=l.slice(0,2).toLowerCase();if(TX[c])return c}return'en'};
const t=k=>(LG=='es'?base[k]:TX[LG].h[k])??base[k];
function palabras(e){const s=e.textContent;e.textContent='';s.split(' ').forEach((w,i)=>{if(i)e.append(' ');const x=document.createElement('span');x.style.setProperty('--i',i);x.textContent=w;e.append(x)})}
function idioma(l){LG=TX[l]?l:'es';J=TX[LG];document.documentElement.lang=LG;document.querySelector('meta[name=description]').content=t('p1');pintaIdioma();$$('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t);if(e.classList.contains('pal'))palabras(e)});
 $$('[data-img]').forEach(i=>i.src=`m/${LG}-${i.dataset.img}.webp`);$('priv').href='https://multitudstudios.github.io/privacidad.html#'+LG;
 $$('[data-insig]').forEach(c=>c.replaceChildren(...TIENDAS.map(([f,n,u])=>{const a=document.createElement(u?'a':'button'),i=new Image;i.src=`m/${f}.webp`;i.alt=n;a.append(i);if(u)a.href=u;else{a.className='pronto';const s=document.createElement('span');s.textContent=J.pronto;a.append(s);a.onclick=()=>{a.classList.add('ve');clearTimeout(a.t);a.t=setTimeout(()=>a.classList.remove('ve'),1800);if(!calma)s.animate([{transform:'translate(-50%,-50%) scale(1.25) rotate(-4deg)'},{transform:'translate(-50%,-50%) scale(.95) rotate(2deg)'},{transform:'translate(-50%,-50%)'}],{duration:320,easing:'ease-out'})}}return a})));
 pintaModos();pintaGorros();pintaInstr();pintaHisto();botones();if(jug)pintaRes()}

/* ---------- selector de idioma: planeta y bandera ---------- */
const est5=(x,y,r)=>`<path fill="#fff" d="M${[...Array(10)].map((_,i)=>{const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.42:r;return(x+Math.cos(a)*q).toFixed(2)+' '+(y+Math.sin(a)*q).toFixed(2)}).join('L')}Z"/>`;
const BAN={es:'<path fill="#c60b1e" d="M0 0h30v30H0z"/><path fill="#ffc400" d="M0 7.5h30v15H0z"/><path fill="#c60b1e" d="M8 12h6v4.4a3 3 0 0 1-6 0z"/><path fill="#ad8a00" d="M8 9.6h6V11H8z"/>',de:'<path d="M0 0h30v10H0z"/><path fill="#d00" d="M0 10h30v10H0z"/><path fill="#ffce00" d="M0 20h30v10H0z"/>',en:`<path fill="#fff" d="M0 0h30v30H0z"/>${[0,2,4,6].map(i=>`<path fill="#b22234" d="M0 ${i*4.286}h30v4.286H0z"/>`).join('')}<path fill="#3c3b6e" d="M0 0h16.5v17.2H0z"/>${[[5,6],[10,4.4],[13.6,8.6],[7.4,11],[12,14],[3.2,13.6]].map(([x,y])=>est5(x,y,1.9)).join('')}`,pt:'<path fill="#009b3a" d="M0 0h30v30H0z"/><path fill="#fedf00" d="M15 4l12.5 11L15 26 2.500 15z"/><circle cx="15" cy="15" r="5.600" fill="#002776"/><path fill="none" stroke="#fff" stroke-width="1.300" d="M9.700 13.900c3.600-.8 7.600.2 10.500 2.700"/>'};
const NOM={es:'Español',en:'English',de:'Deutsch',pt:'Português'},ban=l=>`<svg viewBox="0 0 30 30" aria-hidden="true">${BAN[l]}</svg>`;
function pintaIdioma(){$('idf').innerHTML=ban(LG);$('idm').innerHTML=Object.keys(NOM).map(l=>`<button role="menuitemradio" aria-checked="${l==LG}" data-l="${l}" lang="${l}"><span class="ban">${ban(l)}</span>${NOM[l]}</button>`).join('')}
const menu=v=>{$('idm').hidden=!v;$('idb').setAttribute('aria-expanded',v);if(v)$('idm').querySelector('[aria-checked=true]').focus({preventScroll:true})};
$('idb').onclick=()=>menu($('idm').hidden);
$('idm').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.dataset.l;try{localStorage.setItem('ca-idioma',l)}catch{}menu(false);idioma(l);mide();$('idb').focus({preventScroll:true})};
addEventListener('pointerdown',e=>{if(!$('idm').hidden&&!$('idi').contains(e.target))menu(false)});
$('idi').onkeydown=e=>{if($('idm').hidden)return;const L=$$('#idm button'),i=L.indexOf(document.activeElement);if(e.key=='Escape'){menu(false);$('idb').focus({preventScroll:true})}else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();L[(i+(e.key=='ArrowDown'?1:3))%4].focus()}else if(e.key=='Tab')menu(false)};

/* ---------- las nueve situaciones ---------- */
const NM=9,INTRO=.11,RITMO=[1.25,1.25,1.25,.85,.8,.8,1.15,.85,1.1],SUMA=RITMO.reduce((a,b)=>a+b),INI=RITMO.map((_,i)=>INTRO+(1-INTRO)*RITMO.slice(0,i).reduce((a,b)=>a+b,0)/SUMA);
const FIN=i=>INI[i+1]??1;
function pintaModos(){$('pmodos').innerHTML=J.modos.map(([n,d,e])=>`<article><h3>${n}</h3><p class="p">${d}</p><span class="et ${e?'':'g'}">${J.et[e]}</span></article>`).join('');$('lmodos').innerHTML=J.modos.map(([n],i)=>`<a href="#modos" data-i="${i}">${n}</a>`).join('');modoAct=-9}
$('lmodos').onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const s=$('modos'),i=+a.dataset.i;scrollTo({top:s.offsetTop+(s.offsetHeight-innerHeight)*mix(INI[i],FIN(i),.45),behavior:calma?'auto':'smooth'})};
let modoAct=-9,SV=null;
fetch('m/svg.json').then(r=>r.json()).then(s=>{SV=s;const N=['wheat','wood','ore','sheep','brick','wheat','wood','sheep'],k=Object.keys(s.carta),em={wheat:'🌾',wood:'🪵',ore:'🪨',sheep:'🐑',brick:'🧱'},c=n=>s.carta[n]||s.carta[em[n]]||s.carta[k[0]];
 $('cdesc').innerHTML=`<svg viewBox="-500 -300 1000 700" class="dib">${N.map((n,i)=>{const a=i-3.5;return`<g class="ca" data-i="${i}" transform="translate(${a*92} ${a*a*8}) rotate(${a*6}) scale(3.6)">${c(n)}</g>`}).join('')}</svg>`;
 $('ccamb').innerHTML=`<svg viewBox="-520 -330 1040 640" class="dib"><g transform="translate(-250 60) scale(4)">${s.who.Ana}</g><g transform="translate(250 60) scale(4)">${s.who.Beto}</g><g id="x1">${c('ore')}</g><g id="x2">${c('wheat')}</g></svg>`;pintaGorros()});

/* ---------- la jugada ---------- */
let I=null,jug=null;const M4='ABCD';
const nota=v=>{const h=v.h.map(j=>I.hexs[j]).filter(h=>h.n),d=h.reduce((a,h)=>a+puntos(h.n),0),r=[...new Set(h.map(h=>h.e))],n=new Set(h.map(h=>h.n)).size,co=[['w','b'],['t','o']].filter(([a,b])=>r.includes(a)&&r.includes(b)),tot=h.reduce((a,h)=>a+puntos(h.n)*RECURSO[h.e],0)+r.length*1.5+n*.4+co.length,T=Math.round(tot);return{tot,T,f:d,v:Math.max(0,T-d-co.length),c:co.length,co}};   // las mismas reglas de la app
function nueva(primera){I.quita();const all=I.VT.map((v,i)=>i).filter(i=>I.VT[i].h.length>1);for(let z=0;z<4000;z++){const o=primera?[I.H0]:[];while(o.length<4){const i=all[Math.random()*all.length|0];if(o.every(j=>I.VT[j].p.distanceTo(I.VT[i].p)>1.6))o.push(i);else if(Math.random()<.02)break}if(o.length<4)continue;o.sort(()=>Math.random()-.5);const p=o.map(i=>nota(I.VT[i])),b=p.reduce((a,x,i)=>x.tot>p[a].tot?i:a,0);if(p.some((x,i)=>i!=b&&(p[b].tot-x.tot<3||x.f>p[b].f)))continue;if(primera&&o[b]!=I.H0)continue;jug={o,p,b,e:-1};break}
 suave(()=>{$('jugada').querySelector('.txt').classList.remove('chica');$('res').hidden=true;$('pista').hidden=false});$('marcas').replaceChildren(...jug.o.map((_,i)=>{const m=document.createElement('button');m.className='marca';m.textContent=M4[i];m.setAttribute('aria-label',J.opcion(M4[i]));m.s=0;m.t0=performance.now()/1000+(primera?0:.15)+i*.13;m.onclick=()=>elige(i);return m}))}
// el bloque de texto se desliza a su lugar nuevo en vez de saltar
function suave(f){const e=$('jugada').querySelector('.txt'),h=e.querySelector('h2'),a=e.getBoundingClientRect(),fa=parseFloat(getComputedStyle(h).fontSize);f();if(calma||esc!='jugada')return;const b=e.getBoundingClientRect(),k=fa/parseFloat(getComputedStyle(h).fontSize);e.getAnimations().forEach(x=>x.cancel());e.style.transformOrigin='0 0';e.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${k})`},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,1.15,.4,1)'})}
function elige(i){if(jug.e>=0)return;jug.e=i;I.suelta(jug.o[i]);son.clic();$$('.marca').forEach((m,j)=>{m.disabled=true;m.classList.remove('pulso');if(j==i)m.classList.add('sel')});
 setTimeout(()=>{son.golpe();$$('.marca').forEach((m,j)=>{m.classList.remove('sel');if(j==jug.b)m.classList.add('bien');else if(j==i)m.classList.add('mal')})},calma?0:420);setTimeout(()=>{son.nota(jug.e==jug.b);suave(()=>pintaRes(true))},calma?0:900)}
let saliendo=false;function otra(){if(saliendo)return;son.clic();if(calma)return nueva();saliendo=true;I.quita();$$('.marca').forEach((m,i)=>{m.fuera=performance.now()/1000+i*.05});$('res').animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(26px) scale(.96)'}],{duration:260,easing:'ease-in',fill:'forwards'}).onfinish=e=>{nueva();e.target.cancel?.();saliendo=false}}
function pintaRes(entra){if(!jug||jug.e<0)return;const{p,b,e}=jug,mx=Math.max(...p.map(x=>x.T)),B=p[b],otro=b==e?p.reduce((a,x,i)=>i!=b&&(a<0||x.tot>p[a].tot)?i:a,-1):e,O=p[otro],raz=[];if(B.f>O.f)raz.push(J.r1);if(B.v>O.v)raz.push(J.r2);if(B.c>O.c)raz.push(J.r3(B.co.map(c=>J.combo[c.join('')])[0]));
 const r=$('res');r.innerHTML=`<h3>${b==e?J.bien(M4[b]):J.mal(M4[b])}</h3><p>${J.frente(M4[b],M4[otro],raz)}</p>${p.map((x,i)=>`<div class="fila ${i==b?'m':''} ${i==e?'t':''}"><b class="gr">${M4[i]}</b><div class="bar" style="width:${x.T/mx*100}%;--i:${i}"><i class="c1" style="flex:${x.f}"></i><i class="c2" style="flex:${x.v}"></i>${x.c?`<i class="c3" style="flex:${x.c}"></i>`:''}</div><span>${x.T}</span></div>`).join('')}<div class="ley"><span><i class="c1"></i>${t('f1')}</span><span><i class="c2"></i>${t('f2')}</span><span><i class="c3"></i>${t('f3')}</span></div><button class="boton" id="otra">${J.otra}</button>`;r.hidden=false;r.classList.toggle('entra',!!entra&&!calma);if(entra&&!calma){r.getAnimations().forEach(x=>x.cancel());r.animate([{opacity:0,transform:'translateY(40px) scale(.94)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.25,1.25,.4,1)'});$$('.fila>span',r).forEach((s,i)=>{const v=p[i].T,t0=performance.now()+260+i*110,f=()=>{const k=cl((performance.now()-t0)/480);s.textContent=Math.round(v*k);if(k<1&&s.isConnected)requestAnimationFrame(f)};f()})}$('pista').hidden=true;$('jugada').querySelector('.txt').classList.add('chica');$('otra').onclick=otra}

/* ---------- dados ---------- */
const TOPE=1008,cta=Array(13).fill(0),d6=()=>1+(Math.random()*6|0),van=()=>cta.reduce((a,b)=>a+b);   // 1008 = 28 veces 36
let DA=null;const gira=(a,b,r)=>DA?.tira(a,b,r);
function pintaHisto(){const m=Math.max(6,...cta);$('histo').innerHTML=cta.slice(2).map((c,i)=>`<div class="${[6,8].includes(i+2)?'r':i==5?'s':''}"><u style="height:${c/m*100}%"></u>${i+2}</div>`).join('');$('histo').setAttribute('aria-label',J.histo+': '+cta.slice(2).map((c,i)=>`${i+2}: ${c}`).join(', '))}
const cuenta=s=>`<b class="cu">${num(s)}</b>`;
let tl=0,rafaga=false,ladD=false;
function botones(){const s=van(),fin=s>=TOPE;$('tirar').disabled=rafaga;$('tirar36').disabled=rafaga||fin;$('tirar').textContent=fin&&!rafaga?J.denuevo:t('tirar');$('tirar36').hidden=fin&&!rafaga}
const num=n=>n.toLocaleString(LG),alTope=()=>{const s=van();$('dice').innerHTML=J.tope(cuenta(s),num(cta[7]),(cta[7]/s*100).toLocaleString(LG,{maximumFractionDigits:1}))};
function tira(){if(rafaga)return;if(van()>=TOPE){cta.fill(0);ladD=false;pintaHisto();$('dice').textContent=t('dice0');botones();return}const a=d6(),b=d6(),n=a+b;gira(a,b);cta[n]++;clearTimeout(tl);tl=setTimeout(()=>{pintaHisto();ladD=n==7;if(I&&n!=7)I.numero(n);const c=I?I.hexs.filter(h=>h.n==n).length:0;if(van()>=TOPE)alTope();else $('dice').textContent=n==7?J.siete:J.salio(n,c);botones()},calma?0:850)}
$('tirar').onclick=tira;$('tirar36').onclick=()=>{if(rafaga)return;clearTimeout(tl);rafaga=true;botones();$('dice').innerHTML=J.van(cuenta(van()));let i=0;const f=()=>{const a=d6(),b=d6(),fin=van()+1>=TOPE||i==35;cta[a+b]++;if(i%12==0||fin)gira(a,b);if(I&&i%3==0&&a+b!=7)I.numero(a+b);pintaHisto();i++;{const e=$('dice').querySelector('.cu');if(e){e.textContent=num(van());if(!calma&&i%3==1)e.animate([{transform:'translateY(-7px) rotate(-5deg) scale(1.12)'},{transform:'translateY(2px) rotate(3deg)'},{transform:'none'}],{duration:165})}}if(!fin)setTimeout(f,calma?0:50);else{ladD=false;rafaga=false;const s=van();if(s>=TOPE)alTope();else $('dice').innerHTML=J.muchas(cuenta(s),num(cta[6]+cta[7]+cta[8]),num(cta[2]+cta[12]));botones();const e=$('dice').querySelector('.cu');if(e&&!calma)e.animate([{transform:'scale(1.35)'},{transform:'scale(.94)'},{transform:'none'}],{duration:380,easing:'ease-out'})}};f()};
try{DA=crearDados($('cubos'),{calma})}catch(e){$('cubos').hidden=true}

/* ---------- sonidos cortos de la jugada ---------- */
const son={d:{},pre(){for(const n of['clic','canon'])fetch(`m/${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>this.d[n]=b).catch(()=>{})},b:{},
 async cx(){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw 0;const c=audio.cx??=new C;audio.q0=performance.now()/1000;if(c.state!='running')await c.resume();return c},
 async toca(n,v,f=1){try{const c=await this.cx();if(!this.b[n]){const d=this.d[n];if(!d)return;this.b[n]=await new Promise((s,e)=>c.decodeAudioData(d.slice(0),s,e))}const s=c.createBufferSource(),g=c.createGain();s.buffer=this.b[n];s.playbackRate.value=f;g.gain.value=v;s.connect(g);g.connect(c.destination);s.start()}catch{}},
 clic(){this.toca('clic',.8)},golpe(){this.toca('canon',.22,1.25)},
 async nota(ok){try{const c=await this.cx(),t=c.currentTime;(ok?[523.25,659.26,783.99,1046.5]:[392,329.63]).forEach((h,i)=>{const o=c.createOscillator(),g=c.createGain(),x=t+i*(ok?.085:.15);o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(ok?.14:.1,x+.012);g.gain.exponentialRampToValueAtTime(.0005,x+.55);o.connect(g);g.connect(c.destination);o.start(x);o.stop(x+.6)})}catch{}}};
son.pre();

/* ---------- música: los instrumentos reales del juego ---------- */
const INS=['guitarra','bajo','cajon','ocarina','melodia','campana'],COLS=['#e6107a','#4f8df5','#ffc93d','#7c6cf0','#38c6a4','#ff7a4d'],LOOP=8*2.608695652173913;
// Volumen de cada instrumento, medido para que la suma de los seis nunca llegue a saturar.
const GAN=[1.25,.75,.85,.36,1.5,.9],MAESTRO=0.74;
const audio={vivo:[1,1,1,1,1,1],fijo:[0,0,0,0,0,0],suena(i){return!!(this.vivo[i]&&(i<this.n||(this.fijo[i]&&this.n>0)))},quiere:true,listo:false,n:0,sig:0,p:null,
 get on(){return this.listo&&this.quiere&&this.n>0},
 // el navegador solo deja sonar después de un clic o un toque: con el primero, en cualquier parte del sitio, queda listo
 async abre(){if(this.listo||this.abriendo)return this.abriendo;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.cx??=new C;return this.abriendo=(async()=>{try{await Promise.race([this.cx.resume(),new Promise((_,f)=>setTimeout(f,1500))]);if(this.cx.state!='running')throw 0;if(!this.p)await this.carga();this.listo=true;pintaInstr()}catch{}this.abriendo=null})()},
 async carga(){const c=this.cx,b=await Promise.all([...INS,'canon'].map(n=>fetch(`m/${n}.mp3`).then(r=>r.arrayBuffer()).then(a=>new Promise((s,f)=>c.decodeAudioData(a,s,f)))));this.m=c.createGain();this.m.gain.value=MAESTRO;this.m.connect(c.destination);this.bc=b.pop();const t0=this.t0=c.currentTime+.08;
  this.p=b.map((x,i)=>{const s=c.createBufferSource(),v=c.createGain(),g=c.createGain(),a=c.createAnalyser();s.buffer=x;s.loop=true;s.loopStart=.3;s.loopEnd=.3+LOOP;v.gain.value=GAN[i];g.gain.value=0;a.fftSize=1024;let f=v;if(INS[i]=='ocarina'){f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=2400;v.connect(f)}if(INS[i]=='campana'){f=c.createGain();const e=c.createDelay(1),r=c.createGain();e.delayTime.value=LOOP/32*.75;r.gain.value=.52;v.connect(f);v.connect(e);e.connect(r);r.connect(e);r.connect(f);this.cam={b:x,v}}s.connect(v);f.connect(g);g.connect(a);a.connect(this.m);s.start(t0,.3);return{g,a,d:new Float32Array(1024),n:0,v:0}})},
 // según el scroll: los instrumentos entran de a uno al llegar y se van de a uno al seguir bajando
 sigue(T,ap){const meta=$('cine').open||!this.quiere?0:ap<-.5||ap>1.45?0:Math.round(6*Math.min(cl((ap+.5)/.5),cl((1.45-ap)/.5)));if(T>this.sig&&meta!=this.n){this.n+=meta>this.n?1:-1;this.sig=T+(this.n<meta?.55:.3);if(this.n<meta||!this.n);else this.fijo.fill(0);pintaInstr()}
  if(!this.p)return;let hay=0;this.p.forEach((p,i)=>{const v=this.suena(i)?1:0;hay|=v;if(v!=p.v){p.v=v;p.g.gain.cancelScheduledValues(this.cx.currentTime);p.g.gain.setTargetAtTime(v,this.cx.currentTime,v?.22:.4)}});
  if(hay)this.q0=T;if(this.listo&&!document.hidden){if(hay&&this.cx.state=='suspended')this.cx.resume();else if(!hay&&this.cx.state=='running'&&T-(this.q0||0)>3)this.cx.suspend()}},
 // las campanitas tocan poco: al prenderlas suena una altiro, en el acorde del momento
 din(){if(!this.cam||!this.listo)return;const c=this.cx,k=Math.floor(((c.currentTime-this.t0)%LOOP)/(LOOP/8)),s=c.createBufferSource();s.buffer=this.cam.b;s.connect(this.cam.v);s.start(c.currentTime+.02,.3+[0,0,2,2,4,4,2,4][k]*LOOP/8,1.2)},
 canon(n=1){if(!this.p||!this.on)return;const M=LOOP/16,c=this.cx,P=n>1?M:M/2,w=this.t0+Math.ceil((c.currentTime-this.t0)/P)*P;for(let i=0;i<n;i++){const s=c.createBufferSource(),g=c.createGain();s.buffer=this.bc;g.gain.value=.3/MAESTRO;s.connect(g);g.connect(this.m);s.start(w+i*M);setTimeout(()=>I&&esc=='musica'&&I.impacto(I.C0.clone().set(0,0,0),1),Math.max(0,(w+i*M-c.currentTime)*1000))}},
 nivel(i,T){const s=this.suena(i);if(this.p&&this.on){const p=this.p[i];p.a.getFloatTimeDomainData(p.d);let q=0;for(const x of p.d)q+=x*x;const r=Math.sqrt(q/1024);p.mx=Math.max(p.mx||.004,r)*.9995;p.n+=((s?cl(r/p.mx):0)-p.n)*.35;return p.n}return s?(calma?.3:.24+.2*Math.sin(T*1.7+i*1.3)):0}};
for(const e of['click','keydown','touchend'])addEventListener(e,()=>{if(!audio.listo)audio.abre()},{passive:true});
function pintaInstr(){const c=$('instr');if(!$('canon')){INS.forEach((n,i)=>{const b=document.createElement('button');b.dataset.i=i;b.style.setProperty('--c',COLS[i]);if(i==2)b.style.setProperty('--k','#2a1d00');if(i==4||i==5)b.style.setProperty('--k','#17123f');b.onclick=async()=>{const s=audio.suena(i);audio.vivo[i]=s?0:1;audio.fijo[i]=s?0:1;audio.quiere=true;if(!audio.listo)await audio.abre();if(!s){if(audio.n<1)audio.n=1;if(INS[i]=='campana')audio.din()}pintaInstr()};c.append(b)});const k=document.createElement('button');k.id='canon';k.className='boton b';k.onclick=async()=>{audio.quiere=true;if(!audio.listo)await audio.abre();if(audio.n<1)audio.n=1;audio.canon(3)};c.append(k)}
 $('play').textContent=audio.listo&&audio.quiere?J.pausa:t('play');$('canon').textContent=J.canon;$$('[data-i]',c).forEach((b,i)=>{b.textContent=J.ins[i];b.setAttribute('aria-pressed',audio.suena(i))})}
$('play').onclick=async()=>{if(!audio.listo){audio.quiere=true;await audio.abre()}else audio.quiere=!audio.quiere;pintaInstr()};
document.addEventListener('visibilitychange',()=>{if(audio.cx&&document.hidden)audio.cx.suspend()});

/* ---------- gorros ---------- */
const GO=['birrete','pirata','mexicano','chupalla','navidad','fuego','corona'];let gorro='birrete';
function pintaGorros(){if(!SV)return;$('gorros').innerHTML=GO.map(g=>`<button data-g="${g}" aria-label="${J.gorros[g][0]}" aria-pressed="${g==gorro}"><svg viewBox="-25 -36 50 46">${SV.rob[g]}</svg></button>`).join('');$('maniqui').innerHTML=`<g class="mq">${SV.rob[gorro]}</g>`;$('maniqui').setAttribute('viewBox','-34 -36 68 66');$('pgorro').textContent=J.gorros[gorro][1]}
$('gorros').onclick=e=>{const b=e.target.closest('button');if(!b)return;gorro=b.dataset.g;pintaGorros();$$('#gorros button').find(x=>x.dataset.g==gorro).focus({preventScroll:true});if(!calma)$('maniqui').firstChild.animate([{transform:'scale(1.12,.86)'},{transform:'scale(.95,1.08)'},{transform:'none'}],{duration:340,easing:'ease-out'})};

/* ---------- costas de hexágonos ---------- */
function costas(){const W=innerWidth,r=W<821?21:36,w=r*Math.sqrt(3),H=r*3.55,C=['#5eb26e','#f4c543','#df7a58','#aed570','#a0a4c5','#f3daa0'],Z=[0,1,3,2,5,0,4,1,2,3,5],h=(x,y,c)=>`<path d="M${[0,1,2,3,4,5].map(i=>(x+Math.sin(i*Math.PI/3)*r*.96).toFixed(1)+' '+(y+Math.cos(i*Math.PI/3)*r*.96).toFixed(1)).join('L')}Z" fill="${c}"/>`;
 let s=`<rect y="${r*2.52}" width="${W}" height="${r*1.1}" fill="#fff"/>`;for(let i=-1;i<W/w+1;i++){if((i*7+10)%5>1)s+=h(i*w+w/2,r*1.02,C[Z[(i+30)%11]]);s+=h(i*w,r*2.52,C[Z[(i*4+33)%11]])}
 for(const id of['costa1','costa2']){const e=$(id);e.setAttribute('viewBox',`0 0 ${W} ${H}`);e.style.height=H+'px';e.innerHTML=s}}

/* ---------- cámara según el scroll ---------- */
const angosta=matchMedia('(max-width:820px),(max-aspect-ratio:11/10)'),chico=()=>angosta.matches;
// [sección, avance, {punto que mira, distancia, altura, giro, corrimiento, noche}, cambios en pantalla angosta]
function tomas(){const c=I.C0,h11=I.hexs[11],h9=I.hexs[9],L=[];const k=(s,p,o,m)=>L.push({s,p,...{x:0,y:0,z:0,r:16,al:.5,az:0,dx:.2,dy:0,n:0},...o,...(chico()?{dx:0,...m}:{})});
 k('inicio',0,{r:16.5,al:.4,az:-.5,y:.2},{r:27,al:.5,dy:.1});k('inicio',.9,{r:15,al:.62,az:-.2},{r:26,al:.7,dy:.08});
 k('jugada',.12,{r:15.2,al:1.1,az:0,x:0},{r:25.5,al:1.12,dy:.07});k('jugada',.9,{r:15.2,al:1.1,az:.06},{r:25.5,al:1.12,az:.04,dy:.07});
 k('modos',.02,{r:12,al:.24,az:.5,dx:0,n:.75},{r:22,al:.35,n:.75,dy:.1});k('modos',.08,{r:12.5,al:.28,az:.7,dx:0,n:1},{r:22,al:.35,n:1,dy:.1});
 const mo=[[{x:c.x,y:.35,z:c.z,r:4.2,al:.62,az:-.45,dx:.1,dy:-.08},{r:5.6,dy:.12}],[{x:h11.x,y:.5,z:h11.z,r:3.7,al:.13,az:.05,dx:.1,dy:-.1},{r:4.8,dy:.14}],[{x:c.x*.4,y:0,z:c.z*.4,r:9.5,al:.92,az:-.1,dx:.08,dy:-.06},{r:14,dy:.12}],[{x:c.x-.05,y:.42,z:c.z,r:2.9,al:.2,az:.5,dx:.12,dy:-.12},{r:3.7,dy:.14}],[{r:14,al:.5,az:1.1,dx:0},{r:24}],[{r:14,al:.5,az:1.5,dx:0},{r:24}],[{x:.2,y:.45,z:6.2,r:4.4,al:.1,az:-.05,dx:.1,dy:-.1},{r:5.6,dy:.14}],[{r:15,al:1.2,az:.5,dx:.06},{r:25,dy:.1}],[{x:c.x-.1,y:.72,z:c.z,r:3.3,al:.12,az:-.4,dx:.12,dy:-.1},{r:4.3,dy:.13}]];
 mo.forEach(([o,m],i)=>{const a=INI[i],b=FIN(i);k('modos',mix(a,b,.2),{...o,n:1},m);k('modos',mix(a,b,.86),{...o,n:1,az:(o.az||0)+.16,r:o.r*.95},{...m,r:m.r*.95})});
 k('porque',.05,{r:13,al:.34,az:.9,dx:0,n:1},{r:22,al:.4,n:1});k('porque',.95,{r:13,al:.34,az:1.3,dx:0,n:1},{r:22,al:.4,n:1});
 const tu={x:h9.x,y:.72,z:h9.z,r:4.1,al:.1,az:-.12,dx:.2,dy:.04},tm={r:5.4,dy:.18};k('tutorial',.12,tu,tm);k('tutorial',.85,{...tu,az:.12},tm);
 k('dados',.12,{r:15.5,al:.98,az:0},{r:28,al:1.05,dy:.0});k('dados',.88,{r:15.5,al:.98,az:.12},{r:28,al:1.05,az:.1,dy:.0});
 k('musica',.1,{y:.6,r:15.5,al:.42,az:-.6,dx:.14,n:1},{r:23,al:.6,n:1,dy:.05});k('musica',.9,{y:.6,r:14.5,al:.52,az:.1,dx:.14,n:1},{r:22,al:.6,az:0,n:1,dy:.05});
 k('ropa',.15,{r:12,al:.2,az:.4,dx:0,n:.5},{r:21,al:.3,n:.5});k('ropa',.95,{r:12,al:.24,az:.7,dx:0,n:.5},{r:21,al:.3,n:.5});
 k('descarga',.05,{r:28,al:.5,az:-.4,dx:0,dy:.0},{r:34,al:.6});k('descarga',1,{r:25,al:.66,az:0,dx:0,dy:.015},{r:29,al:.7,dy:-.02});
 return L}
let KF=[],POS={},esc='inicio',uni=60;
// Mide el espacio que dejan los textos y encuadra la isla ahí, para que nunca queden encima uno del otro.
function encuadre(){const s=POS[esc]?.e;if(!s||!['inicio','jugada','dados','musica','descarga'].includes(esc))return;const c=chico(),P=s.firstElementChild,W=innerWidth,H=P.offsetHeight,m=c?16:28,caja=q=>{const e=P.querySelector(q);if(!e||e.hidden)return null;let x=0,y=0,n=e;while(n&&n!=P){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{l:x,t:y,r:x+e.offsetWidth,b:y+e.offsetHeight}};let L=m,T=68+m,D=W-m,B=H-m,al=4.75;const x=caja('.txt');
 if(esc=='descarga'){T=caja('.arr').b+14;B=caja('.aba').t-14;al=3.9}
 else if(esc=='musica'){if(!c)return;T=x.b+20;B=caja('.instr').t-16;al=4.6}
 else if(c){T=(esc=='inicio'?caja('#inicio .p')?.b??caja('.p').b:x.b)+(esc=='jugada'?34:14);const a=esc=='inicio'?caja('.abajo'):esc=='dados'?caja('.pie'):caja('#res');B=a?a.t-(esc=='jugada'?20:12):H-m-10;if(esc=='inicio')al=3.7}
 else{L=x.r+m+(esc=='jugada'?22:0);T=68+(esc=='jugada'?44:24);if(esc=='inicio')al=3.7}
 const u=Math.max(9,Math.min((D-L)/2/5.45,(B-T)/2/al)),V=I.alto||H;uni=u;return{r:V/2/(.364*u),dx:((L+D)/2)/W-.5,dy:((T+B)/2)/V-.5}}
function mide(){const y0=scrollY;$$('.esc').forEach(s=>{const r=s.getBoundingClientRect();POS[s.id]={t:r.top+y0,h:s.offsetHeight-innerHeight,e:s}});if(I){KF=tomas().map(o=>({...o,Y:POS[o.s].t+POS[o.s].h*o.p}));I.alto=$('isla').clientHeight;I.tam(innerWidth,I.alto)}DA?.tam();costas()}
const av=id=>{const p=POS[id];return(scrollY-p.t)/p.h};
const VL=$$('.vl').map(e=>[e,e.dataset.de]);let antes=0;
function paso(ms){const dt=Math.min(.1,(ms-antes)/1000||.016);antes=ms;const y=scrollY,T=ms/1000;$('cab').classList.toggle('f',y>innerHeight*.45);
 for(const id in POS){const p=POS[id];if(y>=p.t-innerHeight*.45&&y<p.t+p.h+innerHeight*.55){esc=id;p.e.classList.add('on')}}
 for(const[e,id]of VL){const p=POS[id],v=innerHeight,o=sm((y-p.t+v*.8)/(v*.5))*(1-sm((y-p.t-p.h-v*.02)/(v*.5)));e.style.opacity=id=='modos'?o*sm((av('modos')-INTRO*.8)/.03):o}
 audio.sigue(T,av('musica'));
 // situaciones
 const am=av('modos'),mi=am<INTRO*.94||am>1.12?-1:INI.findLastIndex(a=>am>=a),dentro=am>-.05&&am<1.05;if(mi!=modoAct){modoAct=mi;$$('#pmodos article').forEach((a,i)=>a.classList.toggle('on',i==mi));$$('#lmodos a').forEach((a,i)=>i==mi?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));$('cdesc').classList.toggle('on',mi==4);$('ccamb').classList.toggle('on',mi==5)}
 $('ptit').classList.toggle('on',mi<0&&am>-.03&&am<.5);const q=mi>=0?cl((am-INI[mi])/(FIN(mi)-INI[mi])):0;
 if(mi==4)$$('.ca').forEach((g,i)=>{const a=i-3.5,c=i%2?sm((q-.25)/.45):0;g.setAttribute('transform',`translate(${a*92} ${a*a*8+c*c*620}) rotate(${a*6+c*a*14}) scale(3.6)`)});
 if(mi==5&&$('x1')){const c=sm((q-.2)/.5),s=Math.sin(c*Math.PI)*90;$('x1').setAttribute('transform',`translate(${mix(-250,250,c)} ${-150-s}) rotate(${-12+c*24}) scale(2.7)`);$('x2').setAttribute('transform',`translate(${mix(250,-250,c)} ${-150+s}) rotate(${12-c*24}) scale(2.7)`)}
 // teléfono
 const ap=av('porque');if(ap>-.4&&ap<1.4){const f=$('fono'),e=sm((ap+.35)/.4),v=ap>.3;f.style.transform=calma?'':`perspective(1400px) translateY(${(1-e)*60}vh) rotateY(${mix(-34,10,cl(ap+.1))}deg) rotateX(${mix(16,3,e)}deg)`;f.querySelectorAll('img')[1].style.opacity=v?1:0;const d=f.querySelector('.dedo');d.style.opacity=ap>.16&&ap<.33?1:0;d.style.transform=`scale(${mix(1.5,.8,cl((ap-.16)/.14))})`;$$('.tres div').forEach((x,i)=>x.classList.toggle('on',ap>.36+i*.15))}
 if(I){const cu=y;let i=KF.findIndex(k=>k.Y>cu);const a=KF[i<0?KF.length-1:Math.max(0,i-1)],b=KF[i<0?KF.length-1:i],w=a==b?0:sm((cu-a.Y)/(b.Y-a.Y)),C=I.S.cam;for(const k of['x','y','z','r','al','az','dx','dy'])C[k]=mix(a[k],b[k],w);I.S.noche=mix(a.n,b.n,w);{const f=encuadre();if(f)Object.assign(C,f)}I.S.lejos=esc=='descarga';if(!calma&&(esc=='inicio'||esc=='descarga'))C.az+=.07*Math.sin(T*.22);
  I.S.eq=esc=='musica';for(let j=0;j<6;j++)I.S.niveles[j]=I.S.eq?audio.nivel(j,T):0;
  const m=dentro?mi:-1,todo=esc=='inicio'||esc=='descarga'||(esc=='modos'&&m!=8&&m!=3||false)||esc=='porque'||esc=='ropa',jugando=esc=='jugada';
  if(!jugando&&!(jug&&jug.e>=0&&esc=='x')){I.casaEn(I.C0);I.ver('casa',(todo&&m!=3&&m!=8)||(esc=='tutorial'))}else{if(jug&&jug.e>=0){const p=I.VT[jug.o[jug.e]].p;I.casaEn(p);I.ver('casa',true)}else I.ver('casa',false)}
  I.ver('ciudad',m==3?q>.3:m==8);if(m==3&&q<=.3)I.ver('casa',true);I.ver('corona',m==8);I.ver('lad',m==1||(esc=='dados'&&ladD));I.ver('bir',esc=='tutorial');
  for(let j=0;j<I.nr;j++)I.ver('r'+j,m==2?q>.12+j*.05:todo||m==8||m==3);for(let j=0;j<I.no;j++){I.ver('o'+j,todo||m==3||m==8);I.ver('v'+j,todo||m==3||m==8)}
  I.S.brillo=m==7;I.S.limpio=m==1||(esc=='dados'&&ladD)?[11]:esc=='tutorial'?[9,13,14]:[];
  const tapa=$('planes').getBoundingClientRect(),opaco=tapa.top<=0&&tapa.bottom>=innerHeight;if(!opaco&&!document.hidden)I.cuadro(dt);
  const mv=jug&&av('jugada')>-.35&&av('jugada')<1.1;$('marcas').hidden=!mv;if(mv){const o=$('jugada').firstElementChild.getBoundingClientRect();const aj=av('jugada'),llega=sm((aj+.3)/.36)*(1-sm((aj-.97)/.1));$$('.marca').forEach((e,i)=>{const[X,Y]=I.pantalla(I.VT[jug.o[i]].p);
   // parten como un punto negro y crecen cuando la cámara ya está encima
   let m=T<e.t0?0:e.fuera?(T>e.fuera?0:1):mix(.22,1,cl(llega*1.35-i*.1));e.s+=(m-e.s)*(calma?1:1-Math.exp(-dt*(e.fuera?16:9)));const g=e.s>.62;e.classList.toggle('pt',!g);if(jug.e<0)e.classList.toggle('pulso',e.s>.97);if(jug.e<0)e.disabled=!g;
   e.dy=(e.dy||0)+((jug.e==i&&!e.classList.contains('sel')?(chico()?cl(uni*1.15,20,54):54):0)-(e.dy||0))*(calma?1:1-Math.exp(-dt*10));e.style.transform=`translate(${X-o.left}px,${Y-o.top-e.dy}px) scale(${(e.s*cl(uni/36,.6,1)).toFixed(3)})`})}}
 requestAnimationFrame(paso)}

/* ---------- tráiler ---------- */
const vi=$('cine').querySelector('video');$('ver').onclick=()=>{vi.src=`m/trailer-${LG}.mp4`;$('cine').showModal();vi.play().catch(()=>{})};$('cerrar').onclick=()=>$('cine').close();$('cine').onclose=()=>vi.pause();$('cine').onclick=e=>e.target==$('cine')&&$('cine').close();

idioma(detecta());document.documentElement.classList.remove('espera');mide();requestAnimationFrame(paso);
addEventListener('resize',()=>{clearTimeout(mide.t);mide.t=setTimeout(mide,120)});document.fonts.ready.then(mide);
crear($('isla'),{calma,movil:chico()||matchMedia('(pointer:coarse)').matches}).then(x=>{I=x;window.__I=I;mide();const k=KF[0];Object.assign(I.S.cam,{x:0,y:.6,z:0,r:k.r*1.9,al:.09,az:k.az-.5,dx:0,dy:0});if(!calma)I.salta();nueva(true);document.documentElement.classList.add('viva')}).catch(e=>{console.error(e);document.body.classList.add('sin');$('isla').style.background='linear-gradient(#3f9fdc,#b9e6fa 60%,#3fa5d6)';$('marcas').hidden=true});
