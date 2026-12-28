// Los dos dados en 3D de verdad, con esquinas redondeadas. Usan su propio lienzo y solo se dibujan cuando se mueven.
import * as T from './three.min.js';
export function crearDados(canvas,{calma=false}={}){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true});R.setClearColor(0,0);
 const E=new T.Scene(),K=new T.PerspectiveCamera(26,2,.1,50);K.position.set(0,5.1,3);K.lookAt(0,.05,.04);
 E.add(new T.HemisphereLight(0xffffff,0xb3abe6,2.1));const l=new T.DirectionalLight(0xffffff,1.7);l.position.set(-3,6,5);E.add(l);
 const r=.17,g=new T.BoxGeometry(1,1,1,14,14,14),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3,c=new T.Vector3;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.copy(v).clampScalar(-.5+r,.5-r);v.sub(c).normalize();n.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(c);p.setXYZ(i,v.x,v.y,v.z)}
 const blanco=new T.MeshStandardMaterial({color:0xffffff,roughness:.45}),punto=new T.MeshStandardMaterial({color:0x4b3fc0,roughness:.6}),pg=new T.SphereGeometry(.088,20,12);pg.scale(1,1,.16);
 const PT={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};
 // cara de cada número; las opuestas suman 7
 const N={1:[0,1,0],6:[0,-1,0],2:[0,0,1],5:[0,0,-1],3:[1,0,0],4:[-1,0,0]},Z=new T.Vector3(0,0,1),Y=new T.Vector3(0,1,0);
 const sg=new T.CircleGeometry(.72,32),sm=(()=>{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d'),q=x.createRadialGradient(64,64,16,64,64,64);q.addColorStop(0,'rgba(23,18,63,.5)');q.addColorStop(1,'rgba(23,18,63,0)');x.fillStyle=q;x.fillRect(0,0,128,128);return new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false})})();
 const D=[-.86,.86].map((x,i)=>{const o=new T.Group();o.add(new T.Mesh(g,blanco));for(const k in N){const d=new T.Vector3(...N[k]),q=new T.Quaternion().setFromUnitVectors(Z,d);for(const[a,b]of PT[k]){const m=new T.Mesh(pg,punto);m.position.set(a*.235,b*.235,.5).applyQuaternion(q);m.quaternion.copy(q);o.add(m)}}
  const s=new T.Mesh(sg,sm.clone());s.rotation.x=-Math.PI/2;s.position.set(x,-.51,0);E.add(o,s);return{o,s,x,q0:new T.Quaternion,q1:new T.Quaternion,eje:new T.Vector3(1,0,0),t:9,giro:i?-.38:.42}});
 const meta=(d,n)=>new T.Quaternion().setFromAxisAngle(Y,d.giro).multiply(new T.Quaternion().setFromUnitVectors(new T.Vector3(...N[n]),Y));
 let id=0,ant=0;const DUR=.85,q=new T.Quaternion;
 function dibuja(){for(const d of D){const k=Math.min(1,d.t/DUR),e=1-(1-k)**3;d.o.quaternion.copy(d.q1);if(k<1){q.setFromAxisAngle(d.eje,(1-e)*Math.PI*4);d.o.quaternion.premultiply(q)}const h=k<1?Math.abs(Math.cos(k*Math.PI*1.5))*(1-k)*1.05:0;d.o.position.set(d.x,h,0);d.s.material.opacity=1-h*.6;d.s.scale.setScalar(1+h*.3)}R.render(E,K)}
 function sigue(ms){const dt=Math.min(.05,(ms-ant)/1000);ant=ms;D.forEach(d=>d.t+=dt);dibuja();id=D.some(d=>d.t<DUR)?requestAnimationFrame(sigue):0}
 const api={tam(){const b=canvas.getBoundingClientRect();if(!canvas.clientWidth)return;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(canvas.clientWidth,canvas.clientHeight,false);K.aspect=canvas.clientWidth/canvas.clientHeight;K.updateProjectionMatrix();dibuja()},
  tira(a,b,quieto){[a,b].forEach((n,i)=>{const d=D[i];d.q1=meta(d,n);d.eje.set(1,(Math.random()-.5)*.8,(Math.random()-.5)*1.4).normalize();d.t=quieto||calma?9:i*-.06});if(!id){ant=performance.now();id=requestAnimationFrame(sigue)}}};
 api.tam();api.tira(5,4,true);return api}
