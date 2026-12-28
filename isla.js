// La isla en 3D: escena, piezas y animaciones. web.js le dice qué mostrar según el scroll.
import * as T from './three.min.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-(1-cl(x))**3,back=x=>{x=cl(x);const s=1.9;return 1+(s+1)*(x-1)**3+s*(x-1)**2};
let sem=77;const rnd=()=>(sem=sem*16807%2147483647)/2147483647;
const TIPO={w:0x5eb26e,b:0xdf7a58,s:0xaed570,t:0xf4c543,o:0xa0a4c5,d:0xefd297};
export const RECURSO={w:1,b:1,s:.85,t:1.1,o:1};
const FILAS=['tdw','obwt','tbswo','swtb','oss'],NUMS=[[8,0,11],[5,10,3,9],[4,6,9,8,2],[12,3,10,5],[6,4,11]];
export const puntos=n=>6-Math.abs(7-n);
const AMB={dia:{a:0x3f9fdc,b:0xb9e6fa,m:0x3fa5d6,l:0xfff2d8,li:2.5,h:0xe9f6ff,g:0x8fa6b8,hi:1.55,p:[5,9,5],f:[18,74],e:0},
 tarde:{a:0x3a2f8f,b:0xd98aa8,m:0x4a55b0,l:0xffc39a,li:2.3,h:0xb9a8f0,g:0x5a4a88,hi:1.35,p:[-6,5,4],f:[13,56],e:.35},
 noche:{a:0x120d38,b:0x4b3fa8,m:0x2c2a86,l:0xffd9a0,li:2.6,h:0x9f94f5,g:0x3a2f7a,hi:1.5,p:[-5,6,5],f:[11,48],e:1}};

export async function crear(canvas,{calma=false,movil=false}={}){
 const R=new T.WebGLRenderer({canvas,antialias:!movil,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
 const E=new T.Scene(),K=new T.PerspectiveCamera(40,1,.05,140);E.fog=new T.Fog(0xffffff,10,60);
 const L=new T.DirectionalLight(0xffffff,2);L.castShadow=true;L.shadow.mapSize.setScalar(movil?1024:2048);Object.assign(L.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});L.shadow.bias=-.0006;L.shadow.normalBias=.02;const HL=new T.HemisphereLight(0xffffff,0x889999,1);E.add(L,HL,L.target);
 const mat=(c,o={})=>new T.MeshLambertMaterial({color:c,flatShading:true,...o}),me=(g,m,p,x=0,y=0,z=0)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p&&p.add(a);return a};
 const VC=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
 // une todas las mallas de un grupo en una sola, con el color en los vértices: muchas menos llamadas de dibujo
 function fundir(g,salvo=()=>false,brillo=1){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),P=[],C=[],q=V(0,0,0),fuera=[];
  g.traverse(o=>{if(!o.isMesh||salvo(o))return;const m=inv.clone().multiply(o.matrixWorld),ge=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=ge.attributes.position,c=o.material.color;for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i).applyMatrix4(m);P.push(q.x,q.y,q.z);C.push(c.r*brillo,c.g*brillo,c.b*brillo)}fuera.push(o)});
  fuera.forEach(o=>o.parent.remove(o));const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('color',new T.Float32BufferAttribute(C,3));b.computeVertexNormals();return me(b,VC,g)}

 // cielo y estrellas
 const cie=new T.Mesh(new T.SphereGeometry(100,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.5,p.y)),1.);\n#include <colorspace_fragment>\n}'}));E.add(cie);
 const est=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...Array(260)].flatMap(()=>{const a=rnd()*6.283,h=.06+rnd()*.8,r=90*Math.sqrt(1-h*h);return[Math.cos(a)*r,h*90,Math.sin(a)*r]}),3)),new T.PointsMaterial({color:0xdcd6ff,size:3,sizeAttenuation:false,fog:false,transparent:true}));E.add(est);
 // mar: las olas se mueven en la tarjeta gráfica
 const uT={value:0},mm=new T.MeshPhongMaterial({flatShading:true,shininess:60,specular:0x18222c});mm.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.y+=.075*sin(position.x*1.3+uT*1.5)+.06*sin(position.z*1.7-uT*1.2+position.x*.6)+.03*sin(position.x*3.1+position.z*2.3+uT*2.1);')};
 const mg=new T.PlaneGeometry(110,110,movil?80:120,movil?80:120);mg.rotateX(-Math.PI/2);const mar=new T.Mesh(mg,mm);mar.receiveShadow=true;E.add(mar);
 const espu=new T.Mesh(new T.PlaneGeometry(13,13),new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,map:(()=>{const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d'),g=x.createRadialGradient(128,128,75,128,128,125);g.addColorStop(0,'#ffff');g.addColorStop(.45,'#fff9');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(k)})()}));espu.rotation.x=-Math.PI/2;E.add(espu);

 // terreno
 const pris=(r,h,b=.05)=>{const s=new T.Shape();for(let i=0;i<6;i++)s[i?'lineTo':'moveTo'](Math.sin(i*Math.PI/3)*(r-b),Math.cos(i*Math.PI/3)*(r-b));const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2});g.rotateX(-Math.PI/2);g.translate(0,b,0);return g};
 const isla=new T.Group(),arena=new T.Group(),hexs=[];E.add(isla);isla.add(arena);
 const M={tr:mat(0x8a5a3c),v1:mat(0x228e52),v2:mat(0x32a865),la:mat(0xc2482e),lb:mat(0xd65e3e),ow:mat(0xfffdf6),on:mat(0x4a4058),tg:mat(0xe09818),tg2:mat(0xf8b82b),mo:mat(0x7176a0),mo2:mat(0x848ab5),ni:mat(0xffffff),ca:mat(0x2fa05b),ma:mat(0x9b6a43),neg:mat(0x2a2733,{flatShading:false}),oro:mat(0xffc93d),az:mat(0x4b3fc0)};
 const VT=[];const esqs=(x,z)=>[0,1,2,3,4,5].map(i=>V(x+Math.sin(i*Math.PI/3),0,z+Math.cos(i*Math.PI/3)));
 function deco(e,g,libre){const P=(n,r0,r1)=>[...Array(n)].map((_,i)=>{const a=i/n*6.283+rnd()*.5+.3,r=mix(r0,r1,rnd());return[Math.sin(a)*r,Math.cos(a)*r]}).filter(([x,z])=>libre(x,z)),o=(ge,m,p,x,y,z)=>me(ge,m,p,x,y,z);
  if(e=='w')for(const[x,z]of P(8,.5,.64)){const s=.8+rnd()*.5;o(new T.CylinderGeometry(.03,.04,.12,6),M.tr,g,x,.06,z);o(new T.ConeGeometry(.15*s,.3*s,7),M.v1,g,x,.12+.14*s,z);o(new T.ConeGeometry(.11*s,.25*s,7),M.v2,g,x,.12+.32*s,z)}
  if(e=='b')for(const[x,z]of P(5,.5,.6)){const q=new T.Group();q.position.set(x,0,z);q.rotation.y=rnd()*3;for(const[a,b]of[[-.1,.05],[.1,.05],[0,.15]])o(new T.BoxGeometry(.18,.09,.12),b>.1?M.lb:M.la,q,a,b,0);g.add(q)}
  if(e=='s')for(const[x,z]of P(4,.5,.6)){const q=new T.Group();q.position.set(x,.13,z);q.rotation.y=rnd()*6;o(new T.IcosahedronGeometry(.12,1),M.ow,q,0,0,0).scale.set(1.35,1,1);o(new T.IcosahedronGeometry(.062,1),M.on,q,.17,.03,0);for(const[a,c]of[[-.07,.05],[.07,.05],[-.07,-.05],[.07,-.05]])o(new T.CylinderGeometry(.016,.016,.1,5),M.on,q,a,-.1,c);g.add(q)}
  if(e=='t')for(const[x,z]of P(13,.45,.66)){const s=.8+rnd()*.4;o(new T.CylinderGeometry(.012,.018,.24*s,5),M.tg,g,x,.12*s,z);o(new T.IcosahedronGeometry(.055,0),M.tg2,g,x,.29*s,z).scale.y=2}
  if(e=='o')for(const[x,z]of P(5,.48,.58)){const s=.75+rnd()*.7,a=rnd()*3;o(new T.ConeGeometry(.2*s,.42*s,5),rnd()>.5?M.mo:M.mo2,g,x,.21*s,z).rotation.y=a;o(new T.ConeGeometry(.075*s,.158*s,5),M.ni,g,x,.345*s,z).rotation.y=a}
  if(e=='d')for(const[x,z]of P(3,.45,.55)){o(new T.CapsuleGeometry(.05,.24,3,8),M.ca,g,x,.17,z);o(new T.CapsuleGeometry(.032,.1,3,8),M.ca,g,x+.09,.2,z);o(new T.BoxGeometry(.09,.04,.04),M.ca,g,x+.05,.15,z)}}
 await Promise.all([document.fonts.load('700 100px "Zalando Sans Expanded"'),document.fonts.load('600 40px Inter')]).catch(()=>{});
 const tapa=new T.CircleGeometry(.27,28);tapa.rotateX(-Math.PI/2);
 function ficha(n){const k=document.createElement('canvas');k.width=k.height=movil?128:256;const x=k.getContext('2d');x.scale(k.width/256,k.width/256);x.fillStyle='#fffaf0';x.fillRect(0,0,256,256);x.fillStyle=n==6||n==8?'#d3202c':'#2b2740';x.textAlign='center';x.font='700 122px "Zalando Sans Expanded",sans-serif';x.fillText(n,128,160);const p=puntos(n);for(let i=0;i<p;i++){x.beginPath();x.arc(128+(i-(p-1)/2)*22,196,8,0,7);x.fill()}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const a=new T.Mesh(tapa,new T.MeshLambertMaterial({map:t}));a.receiveShadow=true;a.position.y=.087;return a}
 const Q=Math.sqrt(3),GC=pris(.965,.34),GB=pris(.8,.06,.02),GA=pris(1.16,.2,.06),blanco=new T.Color(0xffffff),pos=[];
 FILAS.forEach((f,r)=>[...f].forEach((e,i)=>pos.push({e,n:NUMS[r][i],x:(i-(f.length-1)/2)*Q,z:(r-2)*1.5})));
 pos.forEach((h,j)=>esqs(h.x,h.z).forEach(p=>{let q=VT.find(q=>q.p.distanceTo(p)<.1);if(!q)VT.push(q={p,h:[]});q.h.push(j)}));
 const C0=esqs(pos[9].x,pos[9].z)[3];
 pos.forEach((h,j)=>{const g=new T.Group();g.position.set(h.x,0,h.z);isla.add(g);const base=new T.Color(TIPO[h.e]),top=base.clone().lerp(blanco,.12),c=me(GC,mat(TIPO[h.e]),g,0,-.34,0),b=me(GB,mat(TIPO[h.e]),g,0,-.045,0);b.castShadow=false;b.material.color.copy(top);
  const d=new T.Group();d.position.y=.012;g.add(d);deco(h.e,d,(x,z)=>{const p=V(h.x+x,0,h.z+z);return p.distanceTo(C0)>.6&&!VT.some(q=>q.p.distanceTo(p)<.3)});if(h.n)me(new T.CylinderGeometry(.27,.27,.07,28),mat(0xe4d8bf),d,0,.038,0);fundir(d);let fi=null;if(h.n){fi=ficha(h.n);g.add(fi)}
  hexs.push({...h,g,c,b,d,fi,base,top,salto:-9});me(GA,mat(0xf3daa0),arena,h.x,-.42,h.z)});fundir(arena);
 const VE=VT.map(a=>VT.map((_,i)=>i).filter(i=>{const d=VT[i].p.distanceTo(a.p);return d>.5&&d<1.1})),H0=VT.findIndex(q=>q.p.distanceTo(C0)<.1);

 // piezas
 const CO={yo:0xe6107a,rojo:0xc9323a,azul:0x2f7fd6,verde:0x2c9a5a},luces=[];
 function casa(c,ciu){const g=new T.Group(),m=mat(c),d=mat(new T.Color(c).multiplyScalar(.72)),te=(w,h,p)=>{const s=new T.Shape([new T.Vector2(-w/2-.03,0),new T.Vector2(w/2+.03,0),new T.Vector2(0,h)]),q=new T.ExtrudeGeometry(s,{depth:p,bevelEnabled:false});q.translate(0,0,-p/2);return q};
  me(new T.BoxGeometry(.3,.24,.36),m,g,0,.12,0);me(te(.3,.2,.42),d,g,0,.24,0);me(new T.BoxGeometry(.06,.14,.06),m,g,.09,.38,-.08);me(new T.BoxGeometry(.08,.13,.01),mat(0x5a2a3e),g,-.05,.065,.182);
  if(ciu){me(new T.BoxGeometry(.24,.46,.26),m,g,-.26,.23,-.04);me(new T.ConeGeometry(.21,.24,4),d,g,-.26,.58,-.04).rotation.y=Math.PI/4}fundir(g,()=>false,1.18);
  const v=new T.Group();[[.075,.075,.012,.075,.14,.182],[.012,.075,.09,.152,.13,.05],[.012,.075,.09,-.152,.13,.05],...(ciu?[[.07,.09,.012,-.26,.33,.092]]:[])].forEach(([a,b,e,x,y,z])=>me(new T.BoxGeometry(a,b,e),mat(0xfff1c9),v,x,y,z));const w=fundir(v);w.material=new T.MeshLambertMaterial({color:0xfff1c9,emissive:0xffc24a,emissiveIntensity:0});w.castShadow=false;luces.push(w.material);g.add(v);return g}
 function via(a,b,c){const g=new T.Group();me(new T.BoxGeometry(a.distanceTo(b)*.62,.12,.15),mat(c,{emissive:c,emissiveIntensity:.18}),g,0,.06,0);g.position.copy(a).add(b).multiplyScalar(.5);g.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x);return g}
 function ladron(bir){const g=new T.Group(),pr=[[0,0],[.21,0],[.215,.03],[.19,.16],[.13,.28],[.1,.33],[.12,.36],[.135,.42],[.125,.5],[.08,.555],[0,.575]].map(([x,y])=>new T.Vector2(x,y));me(new T.LatheGeometry([pr[0],...new T.SplineCurve(pr.slice(1)).getPoints(36)],36),M.neg,g);const v=new T.Mesh(new T.CylinderGeometry(.139,.139,.045,20,1,true,-.62,1.24),new T.MeshBasicMaterial({color:0xffffff}));v.position.set(0,.445,0);g.add(v);
  if(bir){const h=new T.Group();h.position.y=.545;me(new T.CylinderGeometry(.128,.152,.1,32),mat(0x4b3fc0,{flatShading:false}),h);me(new T.BoxGeometry(.4,.024,.4),M.az,h,0,.062,0).rotation.y=Math.PI/4;me(new T.SphereGeometry(.022,14,10),M.oro,h,0,.08,0);const v2=V(.235,.078,.075),c=me(new T.BoxGeometry(v2.length()-.02,.01,.014),M.oro,h,v2.x/2,.079,v2.z/2);c.rotation.y=-Math.atan2(v2.z,v2.x);me(new T.BoxGeometry(.013,.13,.013),M.oro,h,.235,.018,.075);me(new T.ConeGeometry(.026,.06,12),M.oro,h,.235,-.07,.075);h.rotation.z=-.05;g.add(h);g.br=[];
   for(const s of[1,-1]){const b=new T.Group();b.position.set(s*.1,.27,.02);const q=new T.CatmullRomCurve3([V(-s*.03,-.01,0),V(s*.1,-.015,.015),V(s*.2,.05,.03),V(s*.245,.17,.035)]);me(new T.TubeGeometry(q,24,.042,14),M.neg,b);me(new T.SphereGeometry(.0425,18,14),M.neg,b,s*.245,.17,.035);b.s=s;g.add(b);g.br.push(b)}}return g}
 function barco(txt,c){const g=new T.Group(),s=new T.Shape();s.moveTo(-.5,.22);s.quadraticCurveTo(-.42,-.08,-.2,-.1);s.lineTo(.22,-.1);s.quadraticCurveTo(.44,-.06,.58,.26);s.lineTo(-.5,.22);const h=new T.ExtrudeGeometry(s,{depth:.26,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:2});h.translate(0,0,-.13);me(h,M.ma,g);me(new T.CylinderGeometry(.02,.025,.95,6),M.tr,g,0,.6,0);me(new T.BoxGeometry(.2,.09,.01),mat(0xe6107a),g,.1,1.05,0);fundir(g);
  const k=document.createElement('canvas');k.width=512;k.height=448;const x=k.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,512,448);x.fillStyle=c;x.fillRect(0,0,512,44);x.fillRect(0,404,512,44);x.fillStyle='#2f2483';x.font='700 190px "Zalando Sans Expanded",sans-serif';x.textAlign='center';x.fillText(txt,256,292);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const vg=new T.PlaneGeometry(.8,.66,10,6),p=vg.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.13*Math.cos(p.getX(i)/.8*Math.PI)*Math.cos(p.getY(i)/.66*1.6));vg.computeVertexNormals();
  me(vg,new T.MeshLambertMaterial({map:t}),g,0,.68,.03);const w=vg.clone(),q=w.attributes.uv;for(let i=0;i<q.count;i++)q.setX(i,1-q.getX(i));me(w,new T.MeshLambertMaterial({map:t,side:T.BackSide}),g,0,.68,.03).castShadow=false;return g}
 const corona=new T.Group();{const n=7;me(new T.CylinderGeometry(.26,.24,.13,n*2,1,true),new T.MeshLambertMaterial({color:0xffc93d,emissive:0xc88a00,emissiveIntensity:.35,side:T.DoubleSide,flatShading:true}),corona);for(let i=0;i<n;i++){const a=i/n*6.283,m=me(new T.ConeGeometry(.075,.2,4),mat(0xffc93d,{emissive:0xc88a00,emissiveIntensity:.35}),corona,Math.sin(a)*.25,.14,Math.cos(a)*.25);m.rotation.y=a;me(new T.SphereGeometry(.032,10,8),mat(0xe6107a,{flatShading:false}),corona,Math.sin(a)*.25,.26,Math.cos(a)*.25)}}
 // cada pieza aparece y desaparece con un rebote; "ver" dice si debe estar
 const G={};const pon=(k,o)=>{G[k]={o,v:0,ver:false,s:1,t0:0};o.visible=false;isla.add(o)};
 pon('casa',casa(CO.yo));pon('ciudad',casa(CO.yo,1));pon('lad',ladron());pon('bir',ladron(1));pon('corona',corona);
 for(const k of['ciudad'])G[k].o.position.copy(C0),G[k].o.rotation.y=.35;G.casa.o.position.copy(C0);G.casa.o.rotation.y=.35;corona.position.set(C0.x-.12,1.02,C0.z);
 G.lad.o.position.set(hexs[11].x,.05,hexs[11].z);G.lad.o.rotation.y=.25;G.lad.s=1.2;G.bir.o.position.set(hexs[9].x,.05,hexs[9].z);G.bir.s=1.75;
 const ruta=[H0];{let act=H0;const us=new Set([H0]),pref=i=>-Math.abs(Math.hypot(VT[i].p.x,VT[i].p.z)-2.7)+.02*VT[i].p.x;while(ruta.length<13){const c=VE[act].filter(i=>!us.has(i)).sort((a,b)=>pref(b)-pref(a));if(!c.length)break;act=c[0];us.add(act);ruta.push(act)}}
 ruta.slice(1).forEach((b,i)=>pon('r'+i,via(VT[ruta[i]].p,VT[b].p,CO.yo)));const nr=ruta.length-1;
 let no=0;for(const[n,c]of Object.entries(CO).slice(1))for(let k=0;k<2;k++){const oc=[...ruta,...Array(no).keys()].map((x,i)=>i<ruta.length?ruta[i]:G['o'+(i-ruta.length)].i);let v=-1;for(let q=0;q<500&&v<0;q++){const i=rnd()*VT.length|0;if(oc.every(o=>VT[o].p.distanceTo(VT[i].p)>1.5)&&VT[i].p.distanceTo(C0)>1.9)v=i}if(v<0)continue;const e=casa(c,!k&&n=='azul');e.position.copy(VT[v].p);const w=VE[v].find(i=>!oc.includes(i)),j=no++;pon('o'+j,e);G['o'+j].i=v;pon('v'+j,via(VT[v].p,VT[w].p,c))}
 const bar=[barco('3:1','#2f7fd6'),barco('2:1','#e6107a'),barco('3:1','#2c9a5a'),barco('2:1','#f0b93a')];bar.forEach(b=>E.add(b));
 // polvo, onda del golpe y nubes
 const aro=new T.Mesh(new T.RingGeometry(.86,1,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,side:T.DoubleSide}));aro.rotation.x=-Math.PI/2;aro.visible=false;E.add(aro);
 const pg=new T.IcosahedronGeometry(1,0),pol=[...Array(26)].map((_,i)=>{const p=new T.Mesh(pg,new T.MeshLambertMaterial({color:i%4?0xfff3dc:0xffc93d,flatShading:true}));p.a=i/26*6.283+rnd()*.2;p.vv=.8+rnd()*1.4;p.s=.02+rnd()*.035;p.u=.5+rnd()*1.3;p.visible=false;E.add(p);return p});
 const nm=new T.MeshLambertMaterial({color:0xffffff,emissive:0x9fc4e8,emissiveIntensity:.35,transparent:true}),nub=[...Array(9)].map((_,i)=>{const g=new T.Group();for(let j=0;j<4;j++){const s=.5+rnd()*.6,m=new T.Mesh(new T.IcosahedronGeometry(s,2),nm);m.position.set(j*.75-1.1,rnd()*.2,rnd()*.4);m.scale.y=.6;g.add(m)}const a=i/9*6.283;g.position.set(Math.sin(a)*(17+rnd()*7),3+rnd()*3.4,Math.cos(a)*(17+rnd()*7));E.add(g);return g});

 // ambiente: 0 día, 0,5 atardecer, 1 noche
 const cA=new T.Color(),cB=new T.Color(),mc=(a,b,k)=>cA.setHex(a).lerp(cB.setHex(b),k);
 function amb(n){const[a,b,k]=n<.5?[AMB.dia,AMB.tarde,n*2]:[AMB.tarde,AMB.noche,n*2-1],u=cie.material.uniforms;u.a.value.copy(mc(a.a,b.a,k));u.b.value.copy(mc(a.b,b.b,k));E.fog.color.copy(u.b.value);E.fog.near=mix(a.f[0],b.f[0],k);E.fog.far=mix(a.f[1],b.f[1],k);mm.color.copy(mc(a.m,b.m,k));L.color.copy(mc(a.l,b.l,k));L.intensity=mix(a.li,b.li,k);HL.color.copy(mc(a.h,b.h,k));HL.groundColor.copy(mc(a.g,b.g,k));HL.intensity=mix(a.hi,b.hi,k);L.position.set(...a.p.map((v,i)=>mix(v,b.p[i],k)));const e=mix(a.e,b.e,k);est.material.opacity=e;est.visible=e>.02;nm.opacity=1-e;nub.forEach(n=>n.visible=e<.95);luces.forEach(m=>m.emissiveIntensity=e*1.3)}

 let W=1,H=1,dpr=Math.min(devicePixelRatio||1,movil?1.6:1.75),golpe=null,caida=null,temb=-9,ahora=0,eqk=0,lento=0,n0=0;
 const EQC=[0xe6107a,0x4f8df5,0xffc93d,0x7c6cf0,0x38c6a4,0xff7a4d].map(c=>new T.Color(c));
 const cam={x:0,y:0,z:0,r:20,al:.6,az:0,dx:0,dy:0};
 const S={cam:{...cam},noche:0,eq:0,niveles:[0,0,0,0,0,0],limpio:[],brillo:0,calma};      // lo que pide la página
 const impacto=(p,s=1)=>{golpe={p:p.clone(),t:ahora,s};if(!calma)temb=ahora};
 const ver=(k,v)=>{const g=G[k];if(g.ver!==v){g.ver=v;g.t0=ahora}};
 const api={S,VT,hexs,C0,H0,nr,no,ver,impacto,
  tam(w,h){W=w;H=h;R.setPixelRatio(dpr);R.setSize(w,h,false);K.aspect=w/h},
  salta(){Object.assign(cam,S.cam)},
  // suelta una casa desde el aire sobre una esquina
  suelta(i,dur=.42){const g=G.casa;g.o.position.copy(VT[i].p);g.ver=true;g.v=1;caida={i,t:ahora,dur:calma?.01:dur}},
  quita(){G.casa.ver=false;caida=null},
  casaEn(p){G.casa.o.position.x=p.x;G.casa.o.position.z=p.z},
  numero(n){hexs.forEach(h=>{if(h.n===n)h.salto=ahora})},
  pantalla(p){const q=p.clone().project(K);return[(q.x+1)/2*W,(1-q.y)/2*H,q.z<1]},
  cuadro(dt){ahora+=dt;const t=ahora;uT.value=calma?0:t;const f=calma?1:1-Math.exp(-dt*5.5);for(const k in cam)cam[k]+=(S.cam[k]-cam[k])*f;n0+=(S.noche-n0)*(calma?1:1-Math.exp(-dt*4));amb(n0);{const ex=Math.max(0,cam.r-15);E.fog.near+=ex*1.15;E.fog.far+=ex*2}/* la neblina se aleja junto con la cámara: si no, en pantallas angostas tapa la isla */eqk+=((S.eq?1:0)-eqk)*(calma?1:1-Math.exp(-dt*3.2));
   // mar y barcos (en la escena de la música el agua se retira)
   const baja=eqk*7;mar.position.y=-.34-baja;espu.position.y=-.215-baja;arena.position.y=-baja*1.2;arena.visible=mar.visible=eqk<.97;espu.visible=eqk<.5;espu.scale.setScalar(1+.025*Math.sin(t*1.7));espu.material.opacity=(.5+.12*Math.sin(t*1.7+1))*(1-n0*.55);
   bar.forEach((q,i)=>{const m=calma?0:1,a=[.62,.03,3.9,5.3][i]+(i==1?.02*Math.sin(t*.3):t*.012);q.position.set(Math.sin(a)*6.3,-.2+.05*Math.sin(t*1.6*m+i)-baja,Math.cos(a)*6.3);q.rotation.set(.05*Math.sin(t*1.3*m+i),i==1?-.1:a+.3,.05*Math.sin(t*1.7*m+i*2));q.scale.setScalar(i==1?1.3:1);q.visible=eqk<.6&&!(S.lejos&&i<2)});
   nub.forEach((n,i)=>{if(calma)return;const a=dt*.006*(i%2?1:.6),x=n.position.x,z=n.position.z;n.position.x=x*Math.cos(a)+z*Math.sin(a);n.position.z=z*Math.cos(a)-x*Math.sin(a)});
   // terrenos
   hexs.forEach((h,j)=>{let y=0;if(golpe){const d=Math.hypot(h.x-golpe.p.x,h.z-golpe.p.z),w=t-golpe.t-d*.09;if(w>0&&w<1.4)y+=.3*golpe.s*Math.exp(-w*5)*Math.sin(w*15)*Math.exp(-d*.12)}const u=t-h.salto,luz=u<1.1?Math.exp(-u*2.6):0;if(u<.6)y+=.55*Math.sin(u/.6*Math.PI)*(calma?0:1);
    const n=cl(S.niveles[j%6],0,1.2),e=1+eqk*n*4.6;h.g.scale.y=1;h.c.scale.y=e;h.b.position.y=-.045+.34*(e-1);h.c.position.y=-.34;h.g.position.y=y;
    h.oc=(h.oc||0)+((S.limpio.includes(j)?1:0)-(h.oc||0))*Math.min(1,dt*7);const vv=(1-eqk)*(1-h.oc);h.d.scale.setScalar(Math.max(.001,vv));h.d.visible=vv>.02;if(h.fi){h.fi.visible=vv>.5;h.fi.scale.setScalar(Math.max(.01,vv*2-1))}
    const br=mix(.24,1,cl(n)),c=EQC[j%6];h.c.material.color.copy(h.base).lerp(cA.copy(c).multiplyScalar(br),eqk);h.b.material.color.copy(h.top).lerp(cA.copy(c).lerp(blanco,.22).multiplyScalar(br),eqk);h.b.material.emissive.copy(c).multiplyScalar(eqk*.4*cl(n));if(luz>.02)h.b.material.emissive.lerp(cB.setHex(0xffd75a),luz*.8)});
   // piezas
   for(const k in G){const g=G[k];g.v=cl(g.v+(g.ver?1:-1)*dt/(g.ver?.32:.18));g.o.visible=g.v>.01&&eqk<.4;if(g.o.visible)g.o.scale.setScalar(Math.max(.01,g.s*(calma?g.v:g.ver?back(g.v):sm(g.v))))}
   {const g=G.lad,u=t-g.t0;if(g.ver&&g.o.visible){const c=cl(u/.24);g.o.position.y=.05+(calma?0:(1-c*c)*3);if(!calma){const q=u>.24?Math.exp(-(u-.24)*8)*Math.cos((u-.24)*24)*.35:0;g.o.scale.set(g.s*(1+q*.5),g.s*(1-q*.9),g.s*(1+q*.5));if(u>.24&&!g.hecho){g.hecho=true;impacto(g.o.position,.55)}}}if(!g.ver)g.hecho=false}
   if(caida){const u=(t-caida.t)/caida.dur,o=G.casa.o;if(u<1)o.position.y=5*(1-u*u);else{o.position.y=0;const w=(u-1)*caida.dur;if(!caida.ok){caida.ok=true;impacto(VT[caida.i].p,1.1);caida.fin?.()}const q=calma?0:Math.exp(-w*7)*Math.cos(w*22)*.42;o.scale.set(1+q*.6,1-q,1+q*.6);if(w>1.5)caida=null}}else G.casa.o.position.y=0;
   if(G.bir.o.visible&&!calma){const o=G.bir.o;o.position.y=.05+.05*Math.abs(Math.sin(t*4.8));o.rotation.y=.12+.1*Math.sin(t*2.4);o.br.forEach(q=>q.rotation.z=q.s>0?-.12+.24*Math.sin(t*9.6):-.05*Math.sin(t*4.8))}
   corona.rotation.y=calma?0:t*.9;if(G.corona.o.visible)corona.position.y=1.0+.04*Math.sin(t*2.2);
   for(let i=0;i<nr;i++){const m=G['r'+i].o.children[0].material;m.emissiveIntensity=.18+(S.brillo?1.1*cl(1-Math.abs(((t*9)%(nr+5))-i)/3):0)}
   if(golpe){const u=t-golpe.t,s=golpe.s;if(u<1.4){aro.visible=true;aro.position.set(golpe.p.x,.1,golpe.p.z);aro.scale.setScalar(.3+out(u/.8)*4*s);aro.material.opacity=.6*(1-cl(u/.75));pol.forEach(p=>{const l=out(u/.9)*p.vv*s;p.visible=u<1.2&&!calma;p.position.set(golpe.p.x+Math.cos(p.a)*l,Math.max(.03,p.u*s*u*1.7-2.4*u*u),golpe.p.z+Math.sin(p.a)*l);p.scale.setScalar(Math.max(.001,p.s*(1+u)*(1-cl(u/1.2))))})}else{golpe=null;aro.visible=false;pol.forEach(p=>p.visible=false)}}
   // cámara
   const tb=t-temb,q=tb<1?Math.exp(-tb*6)*.1:0,c=cam;K.position.set(c.x+Math.sin(c.az)*c.r*Math.cos(c.al)+Math.sin(tb*71)*q,c.y+c.r*Math.sin(c.al)+Math.sin(tb*93+1)*q,c.z+Math.cos(c.az)*c.r*Math.cos(c.al));K.setViewOffset(W,H,-c.dx*W,-c.dy*H,W,H);K.lookAt(c.x,c.y,c.z);K.updateMatrixWorld();cie.position.copy(K.position);R.render(E,K);
   // si el teléfono no alcanza, baja la resolución y después las sombras
   if(dt>.03&&dt<.2)lento++;else if(lento)lento-=.25;if(lento>45){lento=0;if(dpr>1){dpr=Math.max(1,dpr-.35);api.tam(W,H)}else if(R.shadowMap.enabled){R.shadowMap.enabled=false;E.traverse(o=>o.material&&(o.material.needsUpdate=true))}}}};
 amb(0);return api}
