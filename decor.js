/* ---------- rendu et décor ---------- */
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
ren.outputEncoding=THREE.LinearEncoding;ren.toneMapping=THREE.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,2,70);
const M=(c,r=.6,m=0,o={})=>new THREE.MeshStandardMaterial({color:LIN(c),roughness:r,metalness:m,...o});
{const e=new THREE.Scene();e.add(new THREE.Mesh(new THREE.BoxGeometry(20,12,20),new THREE.MeshBasicMaterial({color:new THREE.Color(.34,.28,.29),side:THREE.BackSide})));
 for(const[x,y,z,w,h,i]of[[0,5.8,0,7,7,3.4],[-9.8,1.5,2,3,8,3.6],[-9.8,1.5,-3,3,8,3.6],[9.8,2,3,4,6,1.7],[2,2,9.8,4,6,2.2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i*.97,i*.92),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}
 const g=new THREE.PMREMGenerator(ren);scene.environment=g.fromScene(e,.04).texture;g.dispose()}
scene.add(new THREE.HemisphereLight(0xfff1ea,0xc79a94,.26));
const key=new THREE.DirectionalLight(0xffe9d2,.86);key.position.set(5.5,9,10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=3;Object.assign(key.shadow.camera,{left:-8,right:8,top:7,bottom:-13,near:1,far:40});key.shadow.bias=-.0008;key.shadow.normalBias=.05;scene.add(key,key.target);{const f=new THREE.DirectionalLight(0xffe4e6,.24);f.position.set(-5,1,10);const r=new THREE.DirectionalLight(0xffd9f0,.5);r.position.set(-7,6,-8);scene.add(f,r)}
const mesh=(g,m,p,x=0,y=0,z=0,sh=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;p&&p.add(o);return o};
const cyl=(a,b,h,s=28)=>new THREE.CylinderGeometry(a,b,h,s),sph=(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b);
function rbox(w,h,d,r=.1){const s=new THREE.Shape(),x=w/2-r,y=h/2-r;s.moveTo(-x,-y-r);s.lineTo(x,-y-r);s.quadraticCurveTo(x+r,-y-r,x+r,-y);s.lineTo(x+r,y);s.quadraticCurveTo(x+r,y+r,x,y+r);s.lineTo(-x,y+r);s.quadraticCurveTo(-x-r,y+r,-x-r,y);s.lineTo(-x-r,-y);s.quadraticCurveTo(-x-r,-y-r,-x,-y-r);
  const b=min(r,d/3),g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b*.8,bevelSegments:3,curveSegments:6});g.translate(0,0,-d/2+b);return g}
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function loft(rows,seg=40,fold=0,nf=9){const R2=[];for(let i=0;i<rows.length-1;i++)for(let j=0;j<6;j++){const g=n=>rows[clamp(i+n,0,rows.length-1)],t=j/6;R2.push([0,1,2,3].map(q=>cr(g(-1)[q]||0,g(0)[q]||0,g(1)[q]||0,g(2)[q]||0,t)))}R2.push(rows[rows.length-1]);
  const p=[],u=[],ix=[],n=R2.length;R2.forEach(([y,rx,rz,cz=0],i)=>{for(let j=0;j<=seg;j++){const a=j/seg*2*PI,f=1+fold*sin(a*nf)*ss(.15,1,i/n);p.push(sin(a)*rx*f,y,cos(a)*rz*f+cz);u.push(j/seg,i/n)}});
  for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,b,a+1,a+1,b,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
  const N2=g.attributes.normal;for(let i=0;i<n;i++){const a=i*(seg+1),b=a+seg,x=N2.getX(a)+N2.getX(b),y=N2.getY(a)+N2.getY(b),z=N2.getZ(a)+N2.getZ(b),l=Math.hypot(x,y,z)||1;N2.setXYZ(a,x/l,y/l,z/l);N2.setXYZ(b,x/l,y/l,z/l)}return g}
function limb(pts,rad,seg=16){const c=new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),n=24,f=c.computeFrenetFrames(n),p=[],ix=[];
  for(let i=0;i<=n;i++){const q=c.getPointAt(i/n),t=i/n*(rad.length-1),k=min(rad.length-2,t|0),r=rad[k]+(rad[k+1]-rad[k])*ss(0,1,t-k);for(let j=0;j<=seg;j++){const a=j/seg*2*PI;p.push(q.x+(f.normals[i].x*cos(a)+f.binormals[i].x*sin(a))*r,q.y+(f.normals[i].y*cos(a)+f.binormals[i].y*sin(a))*r,q.z+(f.normals[i].z*cos(a)+f.binormals[i].z*sin(a))*r)}}
  for(let i=0;i<n;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,a+1,b,a+1,b+1,b)}const uu=[];for(let i=0;i<=n;i++)for(let j=0;j<=seg;j++)uu.push(j/seg*.4,i/n*.18);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uu,2));g.setIndex(ix);g.computeVertexNormals();return g}
function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.redraw=g=>{(g||f)(x,w,h);t.needsUpdate=true};return t}

/* --- cliente --- */
const body=new THREE.Group(),turn=new THREE.Group();turn.add(body);scene.add(turn);
const peau=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight','float nv=1.-saturate(dot(normal,normalize(vViewPosition)));outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.08,.98,1.0),.6)+diffuseColor.rgb*vec3(1.,.42,.34)*(pow(nv,2.6)*.42+.05);gl_FragColor = vec4( outgoingLight')};return m};
const corps=new THREE.Group();corps.scale.setScalar(.88);corps.position.y=-.06;body.add(corps);
const skinM=peau(M('#f0c0a0',.5)),capM=M('#333',1,0,{envMapIntensity:0}),faceT=ctex(1024,1024,()=>{}),glossT=ctex(512,512,c=>{c.fillStyle='#808080';c.fillRect(0,0,512,512);c.setTransform(256,0,0,-213,256,256);c.fillStyle='#101010';for(const s of[-1,1]){c.beginPath();c.ellipse(s*.33,.0,.2,.13,0,0,7);c.fill()}c.fillStyle='#383838';c.beginPath();c.ellipse(0,-.57,.17,.06,0,0,7);c.fill()}),faceM=peau(new THREE.MeshStandardMaterial({map:faceT,roughness:1,roughnessMap:glossT}));
const ga=(x,y,cx,cy,sx,sy)=>exp(-(((x-cx)/sx)**2)-(((y-cy)/sy)**2));
{const g=new THREE.SphereGeometry(1,168,140),p=g.attributes.position,uv=g.attributes.uv,q=[];
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);q.push(zone(x,y,z));const dz=z;
  const j=max(0,-y-.05);let X=x*EX*(1-.34*j**1.9),Y=y*EY*(y<0?1.0:1),Z=z*EZ;if(z<0)Z*=1-.3*j;else Z*=1-.10*j*j;
  if(dz>.1){const a=abs(X);Z+=.115*ga(X,Y,0,-.27,.08,.075)+.045*ga(X,Y,0,-.10,.06,.2)+.04*(ga(a,Y,.09,-.30,.05,.05))-.05*ga(a,Y,.33,0,.2,.13)+.03*ga(a,Y,.31,.18,.22,.06)+.034*ga(X,Y,0,-.522,.13,.035)+.046*ga(X,Y,0,-.606,.11,.04)+.02*ga(X,Y,0,-.56,.2,.1)-.022*ga(X,Y,0,-.72,.12,.04)+.06*ga(X,Y,0,-.87,.17,.10)+.05*ga(a,Y,.44,-.32,.2,.17)}
  p.setXYZ(i,X,Y,Z);uv.setXY(i,X/2+.5,dz<-.1?.004:Y/2.4+.5)}
 g.computeVertexNormals();mesh(g,faceM,body);
 const c=g.clone(),ix=g.index.array,o=[];for(let i=0;i<ix.length;i+=3)if(q[ix[i]]&&q[ix[i+1]]&&q[ix[i+2]])o.push(ix[i],ix[i+1],ix[i+2]);c.setIndex(o);const cp=c.attributes.position;for(let i=0;i<cp.count;i++)cp.setXYZ(i,cp.getX(i)*1.045,cp.getY(i)*1.045,cp.getZ(i)*1.045);mesh(c,capM,body)}
const boul=M('#c8152f',.15),citM=M('#f0761e',.45),rosM=M('#ff9dbb',.7),ongM=M('#ff3f7f',.15),gold=M('#e9b44c',.25,1),silver=M('#dfe3ea',.18,1);
const BIJ=new THREE.Group(),BIJ2=new THREE.Group();body.add(BIJ);corps.add(BIJ2);
for(const s of[-1,1]){const e=mesh(sph(.16),skinM,body,s*.79,-.12,-.04);e.scale.set(.45,1.1,.75);mesh(new THREE.TorusGeometry(.085,.017,8,24),gold,BIJ,s*.82,-.36,-.02)}
mesh(loft([[-.55,.42,.42,-.16],[-1.1,.33,.33,-.14],[-1.45,.35,.34,-.12],[-1.66,.52,.40,-.08],[-1.86,.98,.45,-.05],[-2.12,1.11,.49,-.02],[-2.5,1.02,.5]]),skinM,corps);
{const n=mesh(new THREE.TorusGeometry(.56,.018,8,60),gold,BIJ2,0,-1.72,.02);n.rotation.x=PI/2-.42;n.scale.y=.95;mesh(sph(.06),gold,BIJ2,0,-1.97,.53)}
body.add(hair);
/* tenue de ville */
const ville=new THREE.Group(),robT=ctex(512,512,()=>{}),robM=new THREE.MeshStandardMaterial({map:robT,roughness:.6}),shoeM=M('#3b1230',.3);robT.wrapS=robT.wrapT=THREE.RepeatWrapping;corps.add(ville);
/* cinq tenues de poupée mannequin : patineuse, sirène, pantalon évasé, tailleur, robe de bal */
const TEN=[],JAM=new THREE.Group(),FEM=new THREE.Group(),HOM=new THREE.Group(),COST=new THREE.Group(),panH=M('#2b3350',.7),rob2M=M('#ffffff',.5),paiT=ctex(512,512,(c,w)=>{c.fillStyle='#8c8c8c';c.fillRect(0,0,w,w);sd=9;for(let i=0;i<2600;i++){const v=90+rnd()*165|0;c.fillStyle=`rgb(${v},${v},${v})`;c.beginPath();c.arc(rnd()*w,rnd()*w,5,0,7);c.fill()}}),paiM=new THREE.MeshStandardMaterial({color:0xffffff,map:paiT,roughness:.28,metalness:.55});paiT.wrapS=paiT.wrapT=THREE.RepeatWrapping;paiT.repeat.set(4,4);
{const B=[[-2.10,1.0,.50,-.02],[-2.28,1.10,.60,.03],[-2.62,1.07,.78,.11],[-3.0,.93,.72,.09],[-3.5,.68,.52,.02],[-3.95,.575,.44,0],[-4.2,.60,.46,0]],H1=[[-4.6,.82,.62,-.02],[-5.1,1.03,.80,-.04]],
 T=(m,g)=>mesh(loft([[-2.0,1.0,.49,-.03],[-2.07,1.04,.525,-.02],[-2.15,1.075,.56,0]],64),m,g),ceint=(m,g)=>mesh(loft([[-3.80,.66,.525],[-3.95,.655,.52],[-4.12,.67,.53]],48),m,g),bouf=(m,g)=>{for(const s of[-1,1]){mesh(limb([[s*.92,-2.04,0],[s*1.16,-2.18,0],[s*1.33,-2.52,-.01],[s*1.40,-2.86,-.03]],[.2,.38,.40,.23],24),m,g);mesh(new THREE.TorusGeometry(.22,.03,8,30),gold,g,s*1.405,-2.88,-.03).rotation.set(PI/2,s*.18,0)}},
 G=f=>{const g=new THREE.Group();f(g);ville.add(g);TEN.push(g)};
 G(g=>{mesh(loft([...B,[-4.7,1.12,.92],[-5.5,1.72,1.48],[-6.5,2.2,1.95]],96,.08,12),robM,g);mesh(loft([[-6.05,2.12,1.88],[-6.4,2.34,2.1],[-6.72,2.46,2.22]],96,.12,18),rob2M,g);T(rob2M,g);ceint(gold,g);bouf(robM,g)});
 G(g=>{mesh(loft([...B,...H1,[-6.2,.97,.80,-.02],[-7.8,.78,.70],[-9.2,.84,.82],[-10.4,1.4,1.45],[-12.3,2.5,2.6]],96,.05,11),paiM,g);T(paiM,g);for(const s of[-1,1])mesh(limb([[s*.72,-2.12,.42],[s*.62,-1.75,.30],[s*.60,-1.56,-.05],[s*.66,-1.9,-.42],[s*.72,-2.12,-.44]],[.035,.035,.035,.035,.035],8),gold,g)});
 G(g=>{mesh(loft([...B.slice(0,6),[-4.1,.5,.38]],64),rob2M,g);T(rob2M,g);bouf(rob2M,g);mesh(loft([[-3.86,.64,.505],[-4.2,.66,.52],[-4.6,.86,.66,-.02],[-5.1,1.05,.82,-.04],[-5.45,1.0,.78,-.03],[-5.8,.6,.55]],64),robM,g);ceint(gold,g);for(const s of[-1,1])mesh(limb([[s*.50,-5.2,-.02],[s*.52,-6.6,0],[s*.46,-8.6,.04],[s*.48,-10.4,-.02],[s*.54,-12.3,.12]],[.52,.44,.33,.48,.78],28),robM,g)});
 G(g=>{mesh(loft([[-2.02,1.03,.53,-.02],[-2.28,1.14,.64,.03],[-2.62,1.11,.82,.11],[-3.0,.97,.76,.09],[-3.5,.73,.57,.02],[-3.95,.625,.49,0],[-4.3,.74,.58],[-4.75,1.06,.84,-.02],[-4.9,1.12,.89,-.03]],80),robM,g);mesh(loft([[-4.62,.80,.60,-.02],[-5.1,1.02,.79,-.04],[-6.0,1.04,.82,-.03],[-6.75,1.0,.80,0]],64),rob2M,g);ceint(rob2M,g);
  for(const s of[-1,1]){const p=s>0?[[1.02,-2.1,0],[1.32,-2.55,-.06],[1.72,-3.45,-.32],[1.42,-4.05,.05],[1.18,-4.36,.24]]:[[-1.02,-2.1,0],[-1.28,-2.6,-.02],[-1.47,-3.7,-.12],[-1.5,-4.6,.08],[-1.42,-5.3,.34]];mesh(limb(p,[.29,.27,.235,.2,.2],20),robM,g);mesh(limb([[s*.52,-2.03,.42],[s*.40,-2.5,.80],[s*.05,-3.15,.86]],[.05,.15,.05],10),rob2M,g)}for(let i=0;i<3;i++)mesh(sph(.06,14,10),gold,g,.02,-3.32-i*.24,.73-i*.09)});
 G(g=>{mesh(loft([...B],64),paiM,g);T(paiM,g);mesh(loft([[-4.05,.60,.46],[-4.4,.85,.7],[-5.1,1.75,1.47],[-7,2.68,2.34],[-10,3.2,2.9],[-12.35,3.45,3.1]],120,.055,16),robM,g);mesh(loft([[-4.05,.63,.49],[-4.4,1.08,.93],[-5.1,2.1,1.82],[-6.2,2.72,2.41],[-6.9,3.02,2.7]],120,.055,16),rob2M,g);ceint(gold,g);bouf(robM,g)});}
ville.add(JAM);
/* bras (main droite sur la hanche), jambes et escarpins */
ville.add(FEM,HOM);HOM.add(COST);let HM=null;
{const L=[[-1.02,-2.08,0],[-1.28,-2.65,-.02],[-1.47,-3.75,-.12],[-1.5,-4.65,.1],[-1.38,-5.6,.46]],D=[[1.02,-2.08,0],[1.32,-2.6,-.06],[1.72,-3.45,-.32],[1.36,-4.1,.1],[1.06,-4.5,.34]];for(const p of[L,D])mesh(limb(p,[.23,.205,.165,.145,.088]),skinM,FEM);
 const main=(x,y,z,r)=>{const g=new THREE.Group();g.position.set(x,y,z);r(g.rotation);(HM||FEM).add(g);mesh(sph(.145),skinM,g,0,-.12,0).scale.set(.5,1.15,.85);for(let i=0;i<4;i++){const f=-.105+i*.07,l=.36-.035*abs(i-1.4);mesh(limb([[0,-.2,f],[.01,-.2-l*.55,f*1.1],[.05,-.2-l,f*1.05]],[.043,.037,.024],8),skinM,g);const o=mesh(sph(.03,8,6),ongM,g,.055,-.205-l,f*1.05);o.scale.y=1.6}mesh(limb([[0,-.08,.1],[.03,-.24,.21],[.05,-.36,.22]],[.047,.042,.028],8),skinM,g)};
 main(-1.37,-5.62,.47,r=>r.set(-.35,0,0));main(1.05,-4.5,.35,r=>r.set(-.5,.3,-.95));for(const[x,y,z]of[[-1.41,-5.45,.40],[1.12,-4.42,.28]]){const b=mesh(new THREE.TorusGeometry(.125,.025,8,24),gold,ville,x,y,z);b.rotation.set(PI/2-.3,x>0?.6:0,0)}
 for(const s of[-1,1]){const a=s>0?.10:0;mesh(limb([[s*.46,-5.6,0],[s*.45,-7.2,.05+a],[s*.42,-8.7,.10+a*2],[s*.40,-10,-.02+a],[s*.38,-11.75,-.10+a]],[.46,.37,.255,.265,.125],20),skinM,JAM);
  const X=s*.38,z=-.12+a;mesh(limb([[X,-11.66,z],[X,-11.95,z+.14],[X,-12.26,z+.46],[X,-12.33,z+.80]],[.135,.155,.165,.07],16),shoeM,FEM);mesh(sph(.12),skinM,JAM,X,-11.74,z+.06);const t=mesh(cyl(.075,.028,.62,14),shoeM,ville,X,-12.07,z-.10);t.rotation.x=-.06;mesh(new THREE.TorusGeometry(.13,.022,8,24),shoeM,ville,X,-11.55,z+.0).rotation.x=PI/2}
 /* silhouette homme */
 mesh(loft([[-.6,.46,.44,-.14],[-1.3,.45,.43,-.12],[-1.75,.66,.48,-.08],[-1.95,.9,.5,-.05]],40),skinM,HOM);
 mesh(loft([[-1.70,.60,.50,-.06],[-1.86,1.0,.56,-.05],[-2.12,1.46,.64],[-2.75,1.47,.76,.04],[-3.6,1.25,.70,.02],[-4.6,1.10,.64],[-5.05,1.12,.66]],64),robM,HOM);mesh(new THREE.TorusGeometry(.56,.075,10,40),robM,HOM,0,-1.70,-.06).rotation.x=PI/2-.12;
 mesh(loft([[-4.9,1.06,.62],[-5.4,1.07,.68],[-5.9,.72,.55]],48),panH,HOM);mesh(loft([[-4.92,1.10,.66],[-5.02,1.11,.67],[-5.14,1.10,.67]],48),shoeM,HOM);mesh(rbox(.26,.2,.06,.03),gold,HOM,0,-5.03,.68);
 for(const s of[-1,1]){mesh(limb([[s*.52,-5.3,0],[s*.54,-7,.03],[s*.52,-9,.04],[s*.52,-10.8,0],[s*.52,-12.15,.04]],[.56,.47,.40,.36,.37],22),panH,HOM);const f=mesh(sph(.33),shoeM,HOM,s*.53,-12.24,.26);f.scale.set(.72,.5,1.65);
  mesh(limb([[s*.80,-2.16,0],[s*1.28,-2.30,0],[s*1.58,-2.75,-.03],[s*1.74,-3.7,-.08],[s*1.78,-4.6,.08],[s*1.74,-5.35,.34]],[.30,.42,.41,.33,.27,.20],24),robM,HOM)}
 HM=HOM;main(-1.74,-5.42,.36,r=>r.set(-.35,0,0));main(1.74,-5.42,.36,r=>r.set(-.35,PI,0));HM=null;
 {const b=M('#fbf6f0',.6);mesh(loft([[-1.74,.30,.30,.28],[-2.3,.34,.30,.46],[-3.2,.20,.22,.58],[-3.7,.04,.1,.62]],24),b,COST);mesh(limb([[0,-1.80,.60],[0,-2.4,.80],[0,-3.45,.84]],[.07,.10,.13],10),panH,COST);for(const s of[-1,1])mesh(limb([[s*.34,-1.80,.42],[s*.44,-2.5,.74],[s*.08,-3.6,.80]],[.06,.17,.05],10),panH,COST)}}

/* cape */
const cape=new THREE.Group(),capeM=M('#ffffff',.38);corps.add(cape);
mesh(loft([[-1.28,.46,.45,-.12],[-1.5,.56,.52,-.1],[-1.75,.95,.66,-.06],[-2.1,1.5,.82],[-2.6,1.78,.98,.04],[-3.8,1.92,1.3,.2],[-5.4,2.1,1.9,.6],[-7.2,2.35,2.3,.85],[-8.2,2.45,2.4,.9]],120,.045,15),capeM,cape);
const colM=M('#e8356d',.5);mesh(new THREE.TorusGeometry(.47,.07,10,40),colM,cape,0,-1.32,-.12).rotation.x=PI/2;
/* fauteuil */
const chair=new THREE.Group(),cuir=M('#5a2b4a',.45),chrome=M('#e6e8ee',.15,1);corps.add(chair);
mesh(rbox(3.3,3.5,.55,.35),cuir,chair,0,-6.0,-1.5);mesh(rbox(2.9,.12,.6,.05),chrome,chair,0,-4.2,-1.5);mesh(rbox(3.6,.7,3.2,.3),cuir,chair,0,-7.3,.1);mesh(cyl(.28,.28,2.4),chrome,chair,0,-8.4,0);mesh(cyl(1.5,1.6,.18,48),chrome,chair,0,-9.45,0);for(const x of[-1,0,1])for(const y of[-5.1,-6.1,-7.1])mesh(sph(.07,12,8),gold,chair,x*.95,y,-1.79);
/* visage dessiné */
let P0=null;
function face(p,e){P0=p;faceT.redraw((c,w)=>{
  const sk=new THREE.Color(p.skin),mix=(h,a)=>'#'+sk.clone().lerp(new THREE.Color(h),a).getHexString();
  c.setTransform(1,0,0,1,0,0);c.fillStyle=p.skin;c.fillRect(0,0,w,w);c.setTransform(512,0,0,-427,512,512);c.lineCap=c.lineJoin='round';
  const bl=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);const k=new THREE.Color(col),q=`${k.r*255|0},${k.g*255|0},${k.b*255|0}`;g.addColorStop(0,`rgba(${q},${a})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  const mk=p.mk||{},am=z=>mk[z]?mk[z].a:0,cm=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString(),fdc=mk.fard?cm(p.fard,mk.fard.c,am('fard')):p.fard,jc=mk.joue?cm('#f2556a',mk.joue.c,am('joue')):'#f2556a',HO=!!p.h;
  const barbe=(t,o)=>{if(!t||t==='ras'||o<=.01)return;const z=cm(p.base,'#140a08',.35),q=new THREE.Color(z),rg=a=>`rgba(${q.r*255|0},${q.g*255|0},${q.b*255|0},${a})`;c.save();c.beginPath();
    if(t==='moust'||t==='bouc'){c.moveTo(-.24,-.53);c.quadraticCurveTo(-.16,-.405,0,-.43);c.quadraticCurveTo(.16,-.405,.24,-.53);c.quadraticCurveTo(.12,-.485,0,-.492);c.quadraticCurveTo(-.12,-.485,-.24,-.53);if(t==='bouc'){c.moveTo(-.17,-.69);c.quadraticCurveTo(0,-.66,.17,-.69);c.lineTo(.15,-1.05);c.lineTo(-.15,-1.05);c.closePath()}}
    else{c.moveTo(-.80,.02);c.lineTo(-.66,.0);c.quadraticCurveTo(-.60,-.34,-.40,-.47);c.quadraticCurveTo(-.16,-.40,0,-.43);c.quadraticCurveTo(.16,-.40,.40,-.47);c.quadraticCurveTo(.60,-.34,.66,0);c.lineTo(.80,.02);c.lineTo(.80,-1.2);c.lineTo(-.80,-1.2);c.closePath();c.moveTo(.20,-.555);c.ellipse(0,-.565,.20,.082,0,0,-6.2832,true)}
    c.clip('evenodd');const den=t==='trois'?.30:.80;c.fillStyle=rg(den*o);c.fillRect(-1,-1.2,2,1.4);sd=17;c.lineWidth=.007;for(let i=0;i<(t==='trois'?1500:2200);i++){const x=rnd()*1.7-.85,y=.05-rnd()*1.2;c.strokeStyle=rg((.35+rnd()*.5)*o);c.beginPath();c.moveTo(x,y);c.lineTo(x+x*.03,y-(t==='trois'?.012:.045));c.stroke()}c.restore()};
  for(const s of[-1,1]){bl(s*.47,-.33,.23,jc,HO?.07:.20+.26*am('joue'));bl(s*.33,.1,.25,fdc,HO?.05:.30+.35*am('fard'));if(am('fard')>.1)bl(s*.36,.09,.17,fdc,.45*am('fard'));bl(s*.062,-.345,.028,'#6a2018',.32);bl(s*.6,.1,.2,'#ffffff',.05)}
  bl(0,-.20,.05,'#ffffff',.14);bl(0,-.70,.1,'#6a2018',.12);
  const hb='#'+new THREE.Color(p.base).lerp(new THREE.Color('#2a1614'),.5).getHexString();
  const D=()=>{c.beginPath();c.moveTo(-.17,-.035);c.bezierCurveTo(-.13,.115,.07,.165,.18,.045);c.bezierCurveTo(.13,-.115,-.10,-.135,-.17,-.035)};
  for(const s of[-1,1]){c.save();c.translate(s*.335,-.005);c.scale(s*(HO?1.02:1.16),HO?.96:1.16);
    c.fillStyle=hb;{const B={ouch:[.03,.0],joie:[.015,.02],triste:[.055,-.045],fache:[-.075,.055],doute:s>0?[.05,.06]:[-.045,.0]}[e]||[0,0],a=B[0],b=B[1];c.beginPath();c.moveTo(-.17,.215+a);c.quadraticCurveTo(-.02,.292+(a+b)*.5,.215,.225+b);c.quadraticCurveTo(-.0,.262+(a+b)*.5,-.165,.255+a);c.quadraticCurveTo(-.185,.235+a,-.17,.215+a);c.fill();if(HO){c.strokeStyle=hb;c.lineWidth=.045;c.stroke()}}
    const lash=(dn)=>{if(HO)return;c.fillStyle='#1c0c12';for(let i=0;i<9;i++){const q=i/8,x=-.09+q*.27,y=dn>0?.108-((q-.38)**2)*.17:-.055+((q-.45)**2)*.17,l=(.035+.055*q)*(dn>0?1:.85),X=x+(.01+.055*q),Y=y+dn*l;c.beginPath();c.moveTo(x-.009,y);c.quadraticCurveTo(x+.008+q*.03,y+dn*l*.35,X,Y);c.quadraticCurveTo(x+.022+q*.03,y+dn*l*.25,x+.011,y);c.fill()}};
    if(e==='zen'||e==='clin'||e==='ouch'){const b=e==='ouch'?1:-1;c.strokeStyle='#1c0c12';c.lineWidth=.026;c.beginPath();c.moveTo(-.16,.01);c.quadraticCurveTo(0,b*.1,.18,.02);c.stroke();lash(-1);c.strokeStyle=mix('#5a2318',.45);c.lineWidth=.011;c.beginPath();c.moveTo(-.14,.08);c.quadraticCurveTo(0,.14,.16,.085);c.stroke()}
    else{D();c.fillStyle='#fdfaf8';c.fill();c.save();D();c.clip();
      const g=c.createRadialGradient(.005,-.02,.015,.005,.01,.112),ic=new THREE.Color(p.eye),li='#'+ic.clone().lerp(new THREE.Color('#ffe9c0'),.45).getHexString(),dk='#'+ic.clone().multiplyScalar(.35).getHexString();
      c.fillStyle=dk;c.beginPath();c.arc(.005,.012,.114,0,7);c.fill();const g2=c.createLinearGradient(0,.11,0,-.1);g2.addColorStop(0,dk);g2.addColorStop(.45,p.eye);g2.addColorStop(1,li);c.fillStyle=g2;c.beginPath();c.arc(.005,.01,.102,0,7);c.fill();
      c.lineWidth=.004;for(let i=0;i<30;i++){const a=i/30*6.283;c.strokeStyle=i%2?li+'66':dk+'66';c.beginPath();c.moveTo(.005+cos(a)*.05,.01+sin(a)*.05);c.lineTo(.005+cos(a)*.096,.01+sin(a)*.096);c.stroke()}
      c.fillStyle='#0b0507';c.beginPath();c.arc(.005,.012,.052,0,7);c.fill();const sh=c.createLinearGradient(0,.14,0,.02);sh.addColorStop(0,'#1a080fb0');sh.addColorStop(1,'#1a080f00');c.fillStyle=sh;c.fillRect(-.2,.0,.4,.16);c.restore();
      c.fillStyle='#fff';c.beginPath();c.ellipse(.005+s*.04,.055,.030,.026,0,0,7);c.fill();c.fillStyle='#ffffffcc';c.beginPath();c.arc(.005-s*.038,-.038,.014,0,7);c.fill();
      c.fillStyle='#1c0c12';c.beginPath();c.moveTo(-.175,-.04);c.bezierCurveTo(-.135,.115,.07,.165,.18,.045);c.lineTo(HO?.185:.235,HO?.055:.088);c.bezierCurveTo(HO?.08:.10,HO?.182:.205,-.13,HO?.13:.15,-.175,-.04);c.fill();lash(1);
      c.strokeStyle=mix('#5a2318',.5);c.lineWidth=.008;c.beginPath();c.moveTo(-.14,-.075);c.bezierCurveTo(-.08,-.135,.11,-.125,.165,.02);c.stroke();c.lineWidth=.010;c.beginPath();c.moveTo(-.14,.105);c.bezierCurveTo(-.07,.205,.08,.215,.185,.13);c.stroke()}
    if(e==='triste'){c.fillStyle='#bfe6ff';c.beginPath();c.moveTo(.09,-.10);c.quadraticCurveTo(.145,-.215,.09,-.235);c.quadraticCurveTo(.035,-.215,.09,-.10);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(.075,-.195,.012,0,7);c.fill()}
    if(e==='fache'||e==='doute'&&s<0){c.fillStyle=mix(p.fard,.25);c.beginPath();c.moveTo(-.2,.16);c.lineTo(-.18,.035);c.quadraticCurveTo(0,e==='fache'?.055:.075,.19,.09);c.lineTo(.22,.17);c.quadraticCurveTo(0,.2,-.2,.16);c.fill();c.strokeStyle='#1c0c12';c.lineWidth=.022;c.beginPath();c.moveTo(-.18,.03);c.quadraticCurveTo(0,e==='fache'?.055:.075,.21,.092);c.stroke()}
    c.restore()}
  barbe(p.barbe,p.bb?1-p.bb.a:1);if(p.bb)barbe(p.bb.k,p.bb.a);
  const lp=mk.lev?cm(p.levres,mk.lev.c,am('lev')):HO?'#'+sk.clone().lerp(new THREE.Color('#a8443f'),.38).getHexString():p.levres;c.fillStyle=lp;
  const LC=new THREE.Color(lp).lerp(sk,.12),lh=(o,a)=>'#'+LC.clone().lerp(new THREE.Color(o),a).getHexString(),lo=lh('#2a0610',.34),li2=lh('#ffd9dc',.26),
  haut=(xl,yl,xr,yr,p,dip)=>{c.moveTo(xl,yl);c.bezierCurveTo(xl*.62,yl+(p-yl)*.75,-.085,p+.004,-.045,p);c.quadraticCurveTo(-.02,p-.001,0,dip);c.quadraticCurveTo(.02,p-.001,.045,p);c.bezierCurveTo(.085,p+.004,xr*.62,yr+(p-yr)*.75,xr,yr)},
  ferme=(w,yl,yr,m,p,b,ep)=>{/* bouche fermée : lèvre du haut, lèvre du bas, ligne, reflet */
    const g=c.createLinearGradient(0,p,0,m);g.addColorStop(0,lh('#2a0610',.10));g.addColorStop(1,lo);c.fillStyle=g;c.beginPath();haut(-w,yl,w,yr,p,p-.014);c.bezierCurveTo(w*.6,m+.004,.05,m-.006,0,m);c.bezierCurveTo(-.05,m-.006,-w*.6,m+.004,-w,yl);c.fill();
    const h=c.createLinearGradient(0,m,0,b);h.addColorStop(0,lh('#2a0610',.12));h.addColorStop(.45,li2);h.addColorStop(1,lh('#2a0610',.16));c.fillStyle=h;c.beginPath();c.moveTo(-w,yl);c.bezierCurveTo(-w*.6,m+.004,-.05,m-.006,0,m);c.bezierCurveTo(.05,m-.006,w*.6,m+.004,w,yr);c.bezierCurveTo(w*.72,b+.02,w*.36,b,0,b);c.bezierCurveTo(-w*.36,b,-w*.72,b+.02,-w,yl);c.fill();
    c.strokeStyle=lh('#1c0309',.72);c.lineWidth=.009;c.beginPath();c.moveTo(-w-.008,yl+(yl>m?.006:-.006));c.bezierCurveTo(-w*.6,m+.004,-.05,m-.006,0,m);c.bezierCurveTo(.05,m-.006,w*.6,m+.004,w+.008,yr+(yr>m?.006:-.006));c.stroke();
    for(const x of[-.045,.035]){c.fillStyle='rgba(255,255,255,.30)';c.beginPath();c.ellipse(x,m+(b-m)*.45,.022,.009,0,0,7);c.fill()}};
  /* ombres douces autour de la bouche */
  c.save();c.translate(0,-.565);c.scale(1.12,1.12);c.translate(0,.565);
  bl(0,-.445,.035,'#5a1a14',.14);bl(0,-.672,.09,'#5a1a14',.16);for(const q of[-1,1])bl(q*.045,-.42,.03,'#ffffff',.06);
  if(e==='joie'){const X=.205,Y=-.512;for(const q of[-1,1]){bl(q*(X+.02),Y,.045,'#5a1a14',.26);bl(q*.255,-.49,.04,'#5a1a14',.07)}
    const dents=()=>{c.beginPath();c.moveTo(-X+.012,Y-.004);c.bezierCurveTo(-.10,-.538,.10,-.538,X-.012,Y-.004);c.bezierCurveTo(.13,-.622,.06,-.633,0,-.633);c.bezierCurveTo(-.06,-.633,-.13,-.622,-X+.012,Y-.004)};
    dents();c.fillStyle='#4a0d1a';c.fill();c.save();dents();c.clip();const g=c.createLinearGradient(-X,0,X,0);g.addColorStop(0,'#b99a96');g.addColorStop(.25,'#fffdfa');g.addColorStop(.75,'#fffdfa');g.addColorStop(1,'#b99a96');c.fillStyle=g;c.beginPath();c.moveTo(-X,-.50);c.lineTo(X,-.50);c.bezierCurveTo(.13,-.600,.06,-.611,0,-.611);c.bezierCurveTo(-.06,-.611,-.13,-.600,-X,-.50);c.fill();c.strokeStyle='rgba(120,80,80,.16)';c.lineWidth=.003;for(const x of[-.105,-.068,-.034,0,.034,.068,.105]){c.beginPath();c.moveTo(x,-.51);c.lineTo(x*.97,-.62);c.stroke()}c.fillStyle='rgba(70,10,25,.22)';c.beginPath();c.moveTo(-X,-.50);c.lineTo(X,-.50);c.bezierCurveTo(.10,-.548,-.10,-.548,-X,-.50);c.fill();c.restore();
    let h=c.createLinearGradient(0,-.478,0,-.54);h.addColorStop(0,li2);h.addColorStop(1,lo);c.fillStyle=h;c.beginPath();haut(-X,Y,X,Y,-.480,-.491);c.bezierCurveTo(.10,-.541,.05,-.538,0,-.541);c.bezierCurveTo(-.05,-.538,-.10,-.541,-X,Y);c.fill();
    h=c.createLinearGradient(0,-.625,0,-.692);h.addColorStop(0,lh('#2a0610',.05));h.addColorStop(.5,li2);h.addColorStop(1,lh('#2a0610',.18));c.fillStyle=h;c.beginPath();c.moveTo(-X,Y);c.bezierCurveTo(-.13,-.620,-.06,-.631,0,-.631);c.bezierCurveTo(.06,-.631,.13,-.620,X,Y);c.bezierCurveTo(.155,-.655,.08,-.690,0,-.690);c.bezierCurveTo(-.08,-.690,-.155,-.655,-X,Y);c.fill();
    c.fillStyle='rgba(255,255,255,.32)';c.beginPath();c.ellipse(-.03,-.660,.034,.008,0,0,7);c.fill()}
  else if(e==='ouch'){c.fillStyle=lo;c.beginPath();c.ellipse(0,-.572,.078,.066,0,0,7);c.fill();c.fillStyle=li2;c.beginPath();c.ellipse(0,-.592,.070,.044,0,0,7);c.fill();c.fillStyle='#4a0d1a';c.beginPath();c.ellipse(0,-.570,.046,.036,0,0,7);c.fill()}
  else if(e==='triste')ferme(.135,-.592,-.592,-.556,-.508,-.622);
  else if(e==='fache')ferme(.125,-.586,-.586,-.562,-.522,-.612);
  else if(e==='doute')ferme(.14,-.576,-.540,-.562,-.505,-.632);
  else if(e==='zen')ferme(.15,-.540,-.540,-.560,-.502,-.634);
  else ferme(.158,-.538,-.538,-.561,-.498,-.642);
  c.restore();
  c.setTransform(1,0,0,1,0,0)})}
function robe(p){const h=!!p.h,tn=p.ten||0;TEN.forEach((g,i)=>g.visible=!h&&i===tn);JAM.visible=!h&&(tn===0||tn===3);FEM.visible=BIJ.visible=BIJ2.visible=!h;HOM.visible=h;COST.visible=h&&tn===1;panH.color.copy(LIN(p.pan||'#2b3350'));rob2M.color.copy(LIN(tn===4||tn===0?new THREE.Color(p.rob).lerp(new THREE.Color('#ffffff'),.45):p.rob2));paiM.color.copy(LIN(new THREE.Color(p.rob).lerp(new THREE.Color('#ffffff'),.18))).multiplyScalar(1.5);robT.redraw((c,w)=>{c.fillStyle=p.rob;c.fillRect(0,0,w,w);c.fillStyle=p.rob2;
  if(p.mot===1)for(let i=0;i<8;i++)for(let j=0;j<12;j++){c.beginPath();c.arc((i+(j%2)/2)*64+16,j*43+20,9,0,7);c.fill()}
  if(p.mot===2)for(let i=0;i<16;i+=2)c.fillRect(i*32,0,18,w);
  if(p.mot===3)for(let i=0;i<6;i++)for(let j=0;j<8;j++){const x=(i+(j%2)/2)*85+30,y=j*64+30;c.fillStyle=p.rob2;for(let q=0;q<5;q++){c.beginPath();c.arc(x+cos(q*1.257)*11,y+sin(q*1.257)*9,8,0,7);c.fill()}c.fillStyle='#ffc93c';c.beginPath();c.arc(x,y,6,0,7);c.fill()}})}

/* --- accessoires --- */
const acc=new THREE.Group();body.add(acc);const rubM=M('#e0213c',.38,0,{side:THREE.DoubleSide}),perM=M('#fbf3ea',.18,.05);
const bowG=(()=>{const g=new THREE.SphereGeometry(1,28,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getX(i)+1)/2,w=.12+.88*ss(0,.75,t),y=p.getY(i),f=1+.12*sin(y*7)*(1-t*.6);p.setXYZ(i,t*.62,y*.33*w,p.getZ(i)*.17*w*f)}g.computeVertexNormals();return g})();
function orn(t){const g=new THREE.Group();
  if(t==='noeud'){for(const s of[-1,1]){const l=mesh(bowG,rubM,g,0,0,0);l.scale.x=s;l.rotation.z=s*.12;const q=mesh(rbox(.17,.62,.05,.03),rubM,g,s*.17,-.36,0);q.rotation.z=s*.35}mesh(rbox(.2,.24,.3,.08),rubM,g)}
  if(t==='fleur'){for(let i=0;i<7;i++){const a=i/7*6.283,l=mesh(sph(.17),rubM,g,cos(a)*.21,sin(a)*.21,0);l.scale.set(1.15,.75,.35);l.rotation.z=a}mesh(sph(.12),gold,g,0,0,.05)}
  if(t==='perles')for(let i=0;i<7;i++){const l=mesh(sph(.1-.012*abs(i-3)),i%2?perM:rubM,g,(i-3)*.17,-.02*(i-3)**2,0)}
  if(t==='papillon'){for(const s of[-1,1]){const l=mesh(sph(.26),rubM,g,s*.24,.12,0);l.scale.set(1,.8,.14);l.rotation.set(0,s*-.5,s*.5);const q=mesh(sph(.18),rubM,g,s*.18,-.17,0);q.scale.set(1,.85,.14);q.rotation.set(0,s*-.5,s*-.4);mesh(sph(.05),perM,g,s*.27,.14,.05)}mesh(limb([[0,.24,.03],[0,0,.05],[0,-.28,.03]],[.03,.05,.03],8),gold,g)}
  if(t==='etoiles'){const S1=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*6.283+PI/2,r=i%2?.10:.23;S1[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}const G=new THREE.ExtrudeGeometry(S1,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});[[-.34,-.08,.8],[0,.08,1.15],[.36,-.05,.7]].forEach(([x,y,q])=>{const m=mesh(G,rubM,g,x,y,0);m.scale.setScalar(q)})}
  return g}
function accUI(p){acc.clear();rubM.color.copy(LIN(p.rub||'#ffffff'));const s=H.sty,at=[];if(H.mode==='bac'||s==='lache'&&!p.orn||p.h)return;
  const an={queue:['queue'],couettes:['couettesL','couettesR'],tresse:['tresse'],tresses:['tressesL','tressesR'],demi:['demi'],chignon:[],flou:[],buns:['bunL','bunR'],afro:[],box:[],couronne:[],hnat:[],africaine:['africaine']}[s]||[];
  for(const a of an){const c=cl[a],q=A[a];if(s==='africaine'){const e=[0,0,0];clat(c,(1.35+brL())*.915,e);mesh(new THREE.TorusGeometry(.1,.05,8,20),p.rub?rubM:perM,acc,e[0],e[1],e[2]-.05).rotation.x=PI/2;at.push([e[0],e[1]+.05,e[2]-.28,0,0,-1]);continue}const r=mesh(new THREE.TorusGeometry(.17,.06,10,24),p.rub?rubM:perM,acc,c[1][0],c[1][1],c[1][2]);r.lookAt(body.localToWorld(V3(c[3][0],c[3][1],c[3][2])));
    if(s==='tresse'||s==='tresses'){const e=[0,0,0];clat(c,max(.35,avgLen*LMAX*.86*(1-.22*H.st[0].curl)+.25)*.89,e);const b=mesh(new THREE.TorusGeometry(.1,.05,8,20),p.rub?rubM:perM,acc,e[0],e[1],e[2]-.06);b.rotation.x=PI/2;at.push([e[0],e[1]+.05,e[2]-.28,0,0,-1])}
    else at.push([q[0]*EX*1.1+q[0]*.18,q[1]*EY*1.1+(s==='queue'?.12:.12),q[2]*EZ*1.1-(s==='queue'?.62:.38),q[0]*.5,0,-1])}
  if(s==='afro')at.push([.95,.95,.35,.8,0,.7]);if(s==='box')at.push([0,.25,-1.2,0,.1,-1]);if(s==='couronne')at.push([0,.42,-1.3,0,0,-1]);if(s==='flou')at.push([0,.52,-1.22,0,.1,-1]);if(s==='chignon')at.push([0,.42,-1.12,0,-.1,-1]);if(s==='lache')at.push([0,.2,-1.32,0,.1,-1]);
  if(!p.orn)return;
  if(p.orn==='bandeau'){const b=mesh(new THREE.TorusGeometry(1,.085,12,60,PI*1.06),rubM,acc,0,-.04,.2);b.rotation.z=-PI*.03;b.scale.set(.93,1.17,1.4);const o=orn('noeud');o.position.set(.5,1.08,.24);o.rotation.set(-.2,.2,-.45);o.scale.setScalar(.7);acc.add(o);return}
  if(p.orn==='diademe'){const g=new THREE.Group();g.position.set(0,.70,.05);g.rotation.x=-.32;acc.add(g);for(let i=0;i<=16;i++){const a=(i/16-.5)*2.3,h=.10+.30*cos(a*1.15)**2,x=sin(a)*.86,z=cos(a)*.98;const c=mesh(new THREE.ConeGeometry(.065,h,8),gold,g,x,.10+h/2,z);mesh(sph(i%4===0?.075:.045,12,8),i%4===0?rubM:perM,g,x,.12+h,z)}const r=mesh(new THREE.TorusGeometry(1,.045,10,60,2.3),gold,g,0,.08,0);r.rotation.set(PI/2,0,PI/2-1.15);r.scale.set(.98,.86,1);r.rotation.order='YXZ';return}
  for(const a of at){const o=orn(p.orn);o.position.set(a[0],a[1],a[2]);o.rotation.y=Math.atan2(a[3],a[5]);o.scale.setScalar(s==='tresses'||s==='tresse'||s==='africaine'?.75:1.15);acc.add(o)}}

const O=new THREE.Object3D(),inst=(g,m,n,sh=0)=>{const i=new THREE.InstancedMesh(g,m,n);i.frustumCulled=false;i.castShadow=!!sh;return i};
/* --- salon --- */
const salon=new THREE.Group(),bac=new THREE.Group(),hall=new THREE.Group();scene.add(salon,bac,hall);
const tex=(m,t)=>{m.map=t;m.color.set(0xffffff);return m},FL=-11.5,murT=ctex(1024,1024,()=>{}),mur2T=ctex(512,512,()=>{}),wallM=tex(M('#fff',.92),murT),wall2=M('#e58ba1',.7),panM=M('#e58ba1',.6),blanc=M('#f3e8df',.4),bois=M('#b9773f',.45),floorT=ctex(1024,1024,()=>{}),floorM=new THREE.MeshStandardMaterial({map:floorT,roughness:.32});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(5,5);
const marbM=tex(M('#fff',.16),ctex(1024,512,(c,w,h)=>{c.fillStyle='#ece4de';c.fillRect(0,0,w,h);sd=11;for(let i=0;i<46;i++){let x=rnd()*w,y=rnd()*h,a=.5+rnd()*.7;c.strokeStyle=['#b9a8a4','#cbbab3','#d8b98c'][i%3]+(i%4?'40':'90');c.lineWidth=i%4?6:1.6;c.beginPath();c.moveTo(x,y);for(let j=0;j<16;j++){a+=(rnd()-.5)*.9;x+=cos(a)*30;y+=sin(a)*30;c.lineTo(x,y)}c.stroke()}}));
const ombT=ctex(256,256,(c)=>{const g=c.createRadialGradient(128,128,8,128,128,128);g.addColorStop(0,'rgba(30,8,20,.62)');g.addColorStop(.55,'rgba(30,8,20,.28)');g.addColorStop(1,'rgba(30,8,20,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}),ombM=new THREE.MeshBasicMaterial({map:ombT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const ombre=(p,x,y,z,w,d,v)=>{const o=mesh(new THREE.PlaneGeometry(w,d),ombM,p,x,y,z,0);if(!v)o.rotation.x=-PI/2;o.receiveShadow=false;o.renderOrder=1;return o};
const leafG=(()=>{const p=[],ix=[],n=12;for(let i=0;i<=n;i++){const t=i/n,w=.30*sin(PI*min(1,t*.93+.07))**.8*(1-t*.35),y=sin(t*1.75)*.92,z=(1-cos(t*1.75))*.62;for(const s of[-1,-.5,0,.5,1])p.push(s*w,y-abs(s)*-.02,z-abs(s)*w*.42)}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*5+j;ix.push(a,a+1,a+5,a+1,a+6,a+5)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g})(),feu=['#2f7d4c','#3f9a5c','#256b46','#5bb06c'].map(c=>M(c,.38,0,{side:THREE.DoubleSide}));
const plante=(g,x,y,z,s=1)=>{const q=new THREE.Group();q.position.set(x,y,z);q.scale.setScalar(s);g.add(q);ombre(q,0,.03,0,3.6,3.6);mesh(loft([[0,.55,.55],[.08,.62,.62],[.7,.82,.82],[1.25,.86,.86],[1.36,.9,.9],[1.4,.82,.82],[1.2,.76,.76]],48),marbM,q);mesh(new THREE.TorusGeometry(.86,.035,8,48),gold,q,0,1.1,0).rotation.x=PI/2;
  for(let i=0;i<20;i++){const a=i*2.4,h=1.7+((i*7)%6)*.33-(i>13?.5:0),l=mesh(leafG,feu[i%4],q,cos(a)*.2,1.2,sin(a)*.2);l.scale.set(h*.62,h,h*(i>12?1.25:.7));l.rotation.y=PI/2-a+PI*0}return q};
const flac=(g,x,y,z,c,h,r=.24)=>{const m=M(c,.08,0);mesh(loft([[0,r*.94,r*.94],[.04,r,r],[h*.70,r,r],[h*.82,r*.5,r*.5],[h*.88,r*.36,r*.36],[h,r*.36,r*.36]],28),m,g,x,y,z);mesh(cyl(r*1.012,r*1.012,h*.3,28),blanc,g,x,y+h*.35,z);mesh(cyl(r*.42,r*.42,.22,20),gold,g,x,y+h+.09,z);ombre(g,x,y+.012,z,r*4,r*4)};
const wallS=new THREE.Group();salon.add(wallS);
mesh(new THREE.PlaneGeometry(26,18),wallM,wallS,0,-3,-6,0);
for(let i=-7;i<8;i++){mesh(rbox(1.5,4.9,.12,.08),wall2,wallS,i*1.7,-8.5,-5.93,0);mesh(rbox(1.15,4.5,.12,.06),panM,wallS,i*1.7,-8.5,-5.87,0)}mesh(rbox(26,.26,.5,.1),blanc,wallS,0,-5.75,-5.85);
const MY=-1.95,MR=2.95,mirM=new THREE.ShaderMaterial({uniforms:{t:{value:null},m:{value:new THREE.Matrix4()}},vertexShader:'uniform mat4 m;varying vec4 q;varying vec2 u0;void main(){u0=uv;vec4 w=modelMatrix*vec4(position,1.);q=m*w;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform sampler2D t;varying vec4 q;varying vec2 u0;void main(){vec2 u=q.xy/q.w*.5+.5;vec3 c=texture2D(t,u).rgb;float r=length(u0-.5)*2.;c*=1.-.35*smoothstep(.82,1.,r);float b=smoothstep(.02,.0,abs(u0.x+u0.y*.6-1.12))*.05+smoothstep(.06,.0,abs(u0.x+u0.y*.6-1.02))*.05;gl_FragColor=vec4(c*.96+b,1.);}'});
{const h=mesh(new THREE.PlaneGeometry(13,13),new THREE.MeshBasicMaterial({map:ctex(256,256,c=>{const g=c.createRadialGradient(128,128,50,128,128,128);g.addColorStop(0,'rgba(255,214,160,.75)');g.addColorStop(.45,'rgba(255,200,150,.35)');g.addColorStop(1,'rgba(255,190,150,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),wallS,0,MY,-5.96,0);h.receiveShadow=false}
const mir=mesh(new THREE.CircleGeometry(MR,96),mirM,wallS,0,MY,-5.7,0);mir.receiveShadow=false;
const cad1=mesh(new THREE.TorusGeometry(MR+.12,.2,24,110),gold,wallS,0,MY,-5.72),cad2=mesh(new THREE.TorusGeometry(MR-.08,.05,10,110),gold,wallS,0,MY,-5.6);
const bulbM=new THREE.MeshBasicMaterial({color:new THREE.Color(3.4,2.5,1.5)}),AMP=[];for(let i=0;i<16;i++)AMP.push([mesh(cyl(.13,.17,.16,20),gold,wallS,0,0,-5.86),mesh(sph(.17,20,14),bulbM,wallS,0,0,-5.68,0)]);AMP.forEach(a=>a[0].rotation.x=PI/2);
function miroir(k){const F={coeur:t=>[16*sin(t)**3/15.2,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/14.6+.12],fleur:t=>[sin(t)*(.97+.075*cos(8*t)),cos(t)*(.97+.075*cos(8*t))],ovale:t=>[sin(t)*.80,cos(t)*1.08],etoile:t=>{const r=.86+.17*cos(5*t);return[sin(t)*r,cos(t)*r]}}[k]||(t=>[sin(t),cos(t)]),n=160,P2=[];for(let i=0;i<n;i++){const[x,y]=F(i/n*2*PI);P2.push([x*MR,y*MR])}
  const sh=new THREE.Shape(P2.map(q=>new THREE.Vector2(q[0],q[1]))),g=new THREE.ShapeGeometry(sh),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/MR/2.2+.5,uv.getY(i)/MR/2.2+.5);mir.geometry.dispose();mir.geometry=g;
  const tu=(f,r)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P2.map(q=>V3(q[0]*f,q[1]*f,0)),true),220,r,14,true);cad1.geometry.dispose();cad2.geometry.dispose();cad1.geometry=tu(1.035,.2);cad2.geometry=tu(.97,.05);
  let L=[0];for(let i=1;i<=n;i++)L.push(L[i-1]+Math.hypot(P2[i%n][0]-P2[i-1][0],P2[i%n][1]-P2[i-1][1]));AMP.forEach((a,q)=>{const d=(q+.5)/16*L[n];let i=0;while(L[i+1]<d)i++;const x=P2[i%n][0]*1.215,y=P2[i%n][1]*1.215+MY;a[0].position.set(x,y,-5.86);a[1].position.set(x,y,-5.68)})}
for(const s of[-1,1])for(const y of[-3.6,-1.1]){mesh(rbox(2.5,.13,1,.05),bois,wallS,s*5.4,y,-5.45);ombre(wallS,s*5.4,y-.5,-5.94,3.4,1.3,1);for(const d of[-.9,.9])mesh(limb([[s*5.4+d,y-.06,-5.9],[s*5.4+d,y-.45,-5.85],[s*5.4+d,y-.07,-5.2]],[.03,.03,.03],8),gold,wallS);['#f3b53a','#ef7fa9','#69b7cf','#e9ded4'].forEach((c,i)=>flac(wallS,s*5.4-.8+i*.53,y+.07,-5.4,c,.85+(i*7%3)*.22))}
mesh(rbox(9,.34,1.9,.12),marbM,salon,0,-6.4,-4.85);mesh(rbox(8.6,3.7,1.4,.1),panM,salon,0,-8.45,-4.95);mesh(rbox(8.6,.1,1.45,.04),gold,salon,0,-6.63,-4.94);for(const x of[-2.85,0,2.85]){for(const y of[-7.5,-9.0]){mesh(rbox(2.55,1.25,.16,.08),wall2,salon,x,y,-4.24);mesh(limb([[x-.35,y+.1,-4.15],[x-.3,y+.08,-4.02],[x+.3,y+.08,-4.02],[x+.35,y+.1,-4.15]],[.035,.035,.035,.035],8),gold,salon)}}
[['#ef7fa9',-3.4,1.15],['#e9ded4',-2.75,.85],['#f3b53a',2.6,1.2],['#69b7cf',3.25,.9]].forEach(([c,x,h])=>flac(salon,x,-6.22,-4.7,c,h,.27));
{const v=new THREE.Group();v.position.set(4.05,-6.22,-4.7);salon.add(v);mesh(loft([[0,.2,.2],[.3,.3,.3],[.6,.2,.2],[.75,.24,.24]],28),marbM,v);for(let i=0;i<9;i++){const a=i*2.4,r=.1+.045*i;for(let q=0;q<5;q++){const l=mesh(sph(.13,10,8),i%2?tm0():rosM,v,cos(a)*r+cos(q*1.257)*.09,1.15+.2*cos(i)*.6+.1*(9-i)*.12,sin(a)*r+sin(q*1.257)*.09);l.scale.y=.75}mesh(limb([[0,.6,0],[cos(a)*r,1.1,sin(a)*r]],[.02,.02],6),feu[1],v)}}
function tm0(){return blanc}
for(const s of[-1,1]){const x=s*4.15;mesh(cyl(.02,.02,9,8),gold,salon,x,5.35,-3.2);mesh(cyl(.12,.3,.3,24),gold,salon,x,.98,-3.2);mesh(sph(.52,28,20),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.6,1.15)}),salon,x,.45,-3.2,0)}
ombre(salon,0,FL+.03,.0,7,7);ombre(salon,0,FL+.02,-4.2,13,5);
const jun=[plante(salon,-5.7,FL,-3.0,1.75)],junX=new THREE.Group();salon.add(junX);[[5.7,-3.2,1.8],[-7.2,-1.2,1.4],[7.2,-.8,1.5]].forEach(a=>plante(junX,a[0],FL,a[1],a[2]));
const sol=mesh(new THREE.PlaneGeometry(46,46),floorM,scene,0,FL,0,0);sol.rotation.x=-PI/2;
/* le fond du salon, vu dans le miroir : baies vitrées et rideaux */
const fondT=ctex(1024,768,()=>{}),fond=mesh(new THREE.PlaneGeometry(32,24),new THREE.MeshBasicMaterial({map:fondT}),salon,0,-2,17,0);fond.rotation.y=PI;fond.receiveShadow=false;
const dessinFond=t=>fondT.redraw((c,w,h)=>{const T=new THREE.Color(t),m=(a,b)=>'#'+T.clone().lerp(new THREE.Color(a),b).getHexString();const g0=c.createLinearGradient(0,0,0,h);g0.addColorStop(0,m('#ffffff',.42));g0.addColorStop(1,m('#5a2036',.35));c.fillStyle=g0;c.fillRect(0,0,w,h);
  for(const x of[150,400,650,900]){c.save();c.beginPath();c.moveTo(x-88,560);c.lineTo(x-88,190);c.arc(x,190,88,PI,0);c.lineTo(x+88,560);c.closePath();c.strokeStyle='#fff3e6';c.lineWidth=16;c.stroke();c.clip();const g=c.createLinearGradient(0,90,0,560);g.addColorStop(0,'#bfe4fb');g.addColorStop(.6,'#fff1dc');g.addColorStop(1,'#ffd9b8');c.fillStyle=g;c.fillRect(x-90,90,180,480);c.fillStyle='#8cc3a0aa';for(let i=0;i<9;i++){c.beginPath();c.arc(x-90+i*24,560-((i*37)%50),36,0,7);c.fill()}c.fillStyle='#fff3e6';c.fillRect(x-4,90,8,480);c.fillRect(x-90,300,180,7);c.restore();for(const s of[-1,1]){const g3=c.createLinearGradient(x+s*82,0,x+s*122,0);g3.addColorStop(0,m('#ffffff',.55));g3.addColorStop(1,m('#ffffff',.1));c.fillStyle=g3;c.beginPath();c.moveTo(x+s*124,85);c.lineTo(x+s*60,85);c.quadraticCurveTo(x+s*72,330,x+s*104,410);c.quadraticCurveTo(x+s*88,500,x+s*84,600);c.lineTo(x+s*124,600);c.fill()}}});
/* hall */
{const g=new THREE.PlaneGeometry(26,30,260,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,(sin(x*5.2)+.45*sin(x*11.3+1))*.17)}g.computeVertexNormals();mesh(g,wall2,hall,0,-3,-5.2,0)}
{const f=(r,z)=>{const s=new THREE.Shape();s.moveTo(-r,-8.5);s.lineTo(-r,0);s.absarc(0,0,r,PI,0,true);s.lineTo(r,-8.5);return new THREE.ExtrudeGeometry(s,{depth:z,bevelEnabled:false,curveSegments:60})};mesh(f(3.75,.3),blanc,hall,0,-1.7,-5);
 const g=f(3.5,.36),m=tex(M('#fff',.9),mur2T);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/7+.5,(uv.getY(i)+8.5)/12);mesh(g,m,hall,0,-1.7,-5);
 const pts=[];for(let i=0;i<=10;i++)pts.push(V3(-3.62,-11+i*.93,-4.6));for(let i=1;i<40;i++){const a=PI-i/40*PI;pts.push(V3(cos(a)*3.62,-1.7+sin(a)*3.62,-4.6))}for(let i=10;i>=0;i--)pts.push(V3(3.62,-11+i*.93,-4.6));mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),200,.055,8),new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.1,1.5)}),hall,0,0,0,0)}
for(const s of[-1,1]){plante(hall,s*4.0,FL,-2.6,1.65);mesh(cyl(.02,.02,7,8),gold,hall,s*3.0,6.7,-3.4);mesh(sph(.42,24,18),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.6,1.15)}),hall,s*3.0,2.9,-3.4,0);mesh(cyl(.1,.24,.25,20),gold,hall,s*3,3.34,-3.4)}
mesh(cyl(3.6,3.7,.34,96),marbM,hall,0,FL-.0,0);{const t=mesh(new THREE.TorusGeometry(3.66,.04,8,96),gold,hall,0,FL+.08,0);t.rotation.x=PI/2}ombre(hall,0,FL+.18,.1,4.6,3.6);
hall.position.y=.36;
const neonT=ctex(1024,400,()=>{}),neonM=new THREE.MeshBasicMaterial({map:neonT,color:new THREE.Color(1.7,1.7,1.7),transparent:true,depthWrite:false});const neon=mesh(new THREE.PlaneGeometry(6.2,2.42),neonM,hall,0,2.5,-4.3,0);neon.receiveShadow=false;
const FET=[];{const mk=(par,cx,cy,r,z,a0,a1,n)=>{const m=inst(sph(1,20,14),new THREE.MeshStandardMaterial({roughness:.16,color:0xffffff}),n,1);sd=21;const col=[];for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n,w=.17+rnd()*.24,rr=r+(rnd()-.5)*.5;O.position.set(cx+cos(a)*rr,cy+sin(a)*rr,z+rnd()*.45);O.rotation.set(0,0,0);O.scale.set(w,w*1.08,w);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,new THREE.Color(1,1,1))}par.add(m);FET.push(m)};
 mk(hall,0,-1.7,3.85,-4.5,-.25,PI+.25,110);mk(salon,0,MY,3.85,-5.55,.15,PI-.15,64);
 var sapins=new THREE.Group(),citr=new THREE.Group();hall.add(sapins,citr);
 for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*2.55,FL+.1,-2.9);sapins.add(g);mesh(cyl(.18,.22,1.2),bois,g,0,.6,0);for(let i=0;i<4;i++)mesh(new THREE.ConeGeometry(1.45-i*.3,1.9,28),feu[2],g,0,1.8+i*1.05,0);for(let i=0;i<34;i++){const y=1.2+i*.12,r=1.32*(1-(y-1)/5.2),a=i*2.4;mesh(sph(.12,12,8),i%3?(i%2?gold:boul):perM,g,cos(a)*r,y,sin(a)*r)}mesh(new THREE.OctahedronGeometry(.3),new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.3,1)}),g,0,6.15,0)}
 for(const[x,z,q]of[[-2.3,1.1,1],[2.4,1.0,.85],[1.75,1.9,.55],[-1.6,2.0,.6]]){const g=new THREE.Group();g.position.set(x,FL+.2+.5*q,z);g.scale.setScalar(q);citr.add(g);for(let i=0;i<9;i++){const a=i/9*6.283,m=mesh(sph(.42,16,12),citM,g,cos(a)*.34,0,sin(a)*.34);m.scale.set(.75,1.05,.75)}mesh(cyl(.06,.1,.35),feu[2],g,0,.55,0);for(const s of[-1,1]){const t=mesh(new THREE.ConeGeometry(.13,.2,3),bulbM,g,s*.2,.1,.70,0);t.rotation.x=.1}mesh(rbox(.42,.09,.06,.03),bulbM,g,0,-.18,.72,0)}}
function fete(k){const E=EVT[k];FET.forEach((m,q)=>{m.visible=!!E;if(E){sd=5;for(let i=0;i<m.count;i++)m.setColorAt(i,LIN(E.pal[(rnd()*E.pal.length)|0]));m.instanceColor.needsUpdate=true}});sapins.visible=k==='noel';citr.visible=k==='halloween'}
function sign(){const dr=im=>neonT.redraw((c,w,h)=>{c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';const t=S.nom||"Coiff'Hair";let z=170,tw;do{c.font=`400 ${z-=6}px "Lilita One",sans-serif`;tw=c.measureText(t).width}while(tw>790);const x0=w/2+z*.5;
  c.lineJoin='round';c.shadowColor=THEMES[S.th][1];for(const b of[50,26]){c.shadowBlur=b;c.strokeStyle=THEMES[S.th][1];c.lineWidth=20;c.strokeText(t,x0,h/2)}c.shadowBlur=0;c.fillStyle='#fff';c.fillText(t,x0,h/2);if(im){c.shadowBlur=24;c.drawImage(im,x0-tw/2-z*1.12,h/2-z*.5,z*.9,z*.9)}});
  dr();const im=new Image;im.onload=()=>dr(im);im.src='data:image/svg+xml,'+encodeURIComponent(I[S.logo].replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"').replace('currentColor','#ffffff'))}
/* bac à shampoing : la cliente est allongée, tête vers nous */
{const b=mesh(loft([[-1.95,.3,.3],[-1.9,1.5,1.5],[-1.5,2.55,2.55],[-.85,2.85,2.85],[-.6,3.0,3.0],[-.5,3.15,3.15],[-.62,3.25,3.25],[-1.2,3.2,3.2],[-3,2.4,2.4]],64),new THREE.MeshStandardMaterial({color:LIN('#efe6e1'),roughness:.08,side:THREE.DoubleSide}),bac,0,0,-2.9);
 mesh(cyl(1.4,1.8,9),blanc,bac,0,-7,-2.9);mesh(cyl(.28,.28,.06),chrome,bac,0,-1.84,-3.6);
 mesh(rbox(4.6,.9,9,.35),cuir,bac,0,-1.9,5.4);const s=mesh(cyl(.40,.40,1.9,30),M('#f4e9e2',.95),bac,0,-.66,1.12);s.rotation.z=PI/2;
 mesh(rbox(1.1,.12,.9,.05),chrome,bac,3.9,-.55,-3.9);flac(bac,3.7,-.5,-4,'#ff7fb4',1,.22);flac(bac,4.15,-.5,-3.8,'#6fc7de',.8,.22);flac(bac,-3.9,-.5,-3.9,'#ffc52e',.9,.25);mesh(rbox(1.1,.12,.9,.05),chrome,bac,-3.9,-.55,-3.9)}
const eau=mesh(new THREE.CircleGeometry(2.4,48),new THREE.MeshStandardMaterial({color:LIN('#8fd4ec'),transparent:true,opacity:.55,roughness:.05}),bac,0,-1.6,-2.9,0);eau.rotation.x=-PI/2;

/* --- outils 3D --- */
const TO=new THREE.Group();scene.add(TO);const tm=M('#e8356d',.35),tk=M('#2b1a26',.4),pinM=M('#ff5fa2',.6),T3={};
const outil=(k,f)=>{const g=new THREE.Group();f(g);g.visible=false;TO.add(g);T3[k]=g};
outil('demeler',g=>{mesh(rbox(.75,1.15,.22,.2),tm,g,0,0,0);const q=mesh(limb([[0,-.5,0],[0,-1.1,.06],[0,-1.9,.02]],[.13,.17,.13]),tm,g);mesh(rbox(.6,1,.1,.15),M('#fff',.6),g,0,0,-.14);for(let i=0;i<4;i++)for(let j=0;j<6;j++)mesh(cyl(.014,.014,.24,5),tk,g,(i-1.5)*.14,(j-2.5)*.15,-.28,0).rotation.x=PI/2});
outil('mousse',g=>{mesh(loft([[-.7,.34,.34],[-.65,.38,.38],[.25,.38,.38],[.42,.2,.2],[.5,.16,.16]]),tm,g);mesh(cyl(.17,.17,.2),M('#fff',.4),g,0,.58,0);mesh(rbox(.5,.35,.05,.04),M('#fff',.5),g,0,-.2,.37);g.rotation.z=2.3});
outil('massage',g=>{for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*.75,-.1,.1);h.scale.x=s;g.add(h);const m=mesh(sph(.33),pinM,h);m.scale.set(1,1.15,.55);for(let i=0;i<4;i++)mesh(limb([[-.22+i*.15,.25,0],[-.24+i*.15,.6,-.05],[-.22+i*.14,.82-abs(i-1.5)*.06,-.2]],[.085,.08,.065],8),pinM,h);mesh(limb([[-.25,.0,0],[-.45,.25,-.05],[-.5,.45,-.12]],[.09,.085,.07],8),pinM,h);mesh(cyl(.24,.27,.7),pinM,h,0,-.6,0)}g.userData.m=1});
outil('rincer',g=>{const h=mesh(cyl(.42,.2,.3),chrome,g,0,0,0);h.rotation.x=-PI/2;mesh(limb([[0,0,.1],[0,-.5,.35],[0,-1.7,.35]],[.17,.14,.13]),chrome,g)});
outil('masque',g=>{mesh(rbox(.6,.4,.16,.06),tk,g,0,-.15,0);mesh(rbox(.56,.42,.1,.05),pinM,g,0,.2,0);mesh(limb([[0,-.3,0],[0,-.9,0],[0,-1.8,0]],[.1,.12,.08]),tk,g);g.rotation.z=.4});
outil('secher',g=>{const c=mesh(cyl(.42,.36,1.1),tm,g,0,0,.1);c.rotation.x=PI/2;const b=mesh(cyl(.36,.26,.4),tk,g,0,0,-.6);b.rotation.x=PI/2;mesh(limb([[0,-.2,.3],[0,-.9,.38],[0,-1.6,.36]],[.2,.17,.17]),tm,g);mesh(cyl(.43,.43,.08),chrome,g,0,0,.66).rotation.x=PI/2});
outil('couper',g=>{g.userData.l=[];for(const s of[-1,1]){const a=new THREE.Group();g.add(a);const b=mesh(rbox(.11,1.25,.05,.02),silver,a,0,.6,s*.03);mesh(limb([[0,0,0],[-s*.13,-.35,0],[-s*.2,-.6,0]],[.05,.055,.055],8),silver,a);const r=mesh(new THREE.TorusGeometry(.19,.055,10,24),tm,a,-s*.24,-.8,0);g.userData.l.push([a,s])}mesh(cyl(.07,.07,.16),gold,g).rotation.x=PI/2;g.rotation.z=1.5});
outil('lisser',g=>{for(const s of[-1,1]){mesh(rbox(.3,2.1,.12,.05),tm,g,0,-.4,s*.11);mesh(rbox(.24,.9,.05,.02),gold,g,0,.15,s*.04)}g.rotation.z=1.1});
outil('bigoudis',g=>{const c=mesh(cyl(.24,.24,.95),pinM,g);c.rotation.z=PI/2;for(const s of[-1,1])mesh(new THREE.TorusGeometry(.25,.04,8,24),tm,g,s*.47,0,0).rotation.y=PI/2});
outil('gomme',g=>{mesh(rbox(.62,.62,.62,.12),new THREE.MeshStandardMaterial({color:LIN('#bfeaff'),roughness:.05,transparent:true,opacity:.75}),g)});outil('maquillage',g=>{mesh(limb([[0,-.2,0],[0,-.8,0],[0,-1.7,0]],[.07,.09,.05]),tk,g);mesh(cyl(.085,.075,.2,16),gold,g,0,-.12,0);const p=mesh(sph(.15),pinM,g,0,.10,0);p.scale.set(.8,1.4,.6);g.rotation.z=-.5;g.scale.setScalar(.62)});T3.ongles=T3.maquillage;
outil('barbe',g=>{mesh(limb([[0,-.1,0],[0,-.8,.05],[0,-1.5,0]],[.07,.10,.08]),tm,g);mesh(rbox(.62,.2,.14,.05),chrome,g,0,.05,0);mesh(rbox(.56,.05,.16,.02),silver,g,0,.11,0);g.rotation.z=-.35;g.scale.setScalar(.7)});T3.wavy=T3.lisser;T3.rincer2=T3.rincer;T3.brushing=T3.secher;T3.couleur=T3.masque;

/* --- table de manucure --- */
const ongS=new THREE.Group(),ON=[],ONF=[];ongS.visible=false;scene.add(ongS);
{mesh(rbox(20,.6,16,.2),bois,ongS,0,-.75,0);const c=mesh(rbox(4.6,.7,3.6,.34),rosM,ongS,0,-.2,1.5);mesh(limb([[0,.28,1.4],[0,.24,3.0],[0,.1,6.5]],[.92,.56,.74],24),skinM,ongS);const pa=mesh(sph(1,36,24),skinM,ongS,0,.30,1.15);pa.scale.set(1.22,.44,1.22);
 [[-.94,-1.05,.255],[-.32,-1.55,.275],[.31,-1.40,.27],[.90,-.78,.235]].forEach(([x,z,r])=>{mesh(limb([[x*.80,.40,.95],[x*.95,.55,.10],[x*1.03,.42,z+.25],[x*1.06,.30,z]],[r*1.32,r*1.18,r*1.02,r*.88],18),skinM,ongS);const e=mesh(sph(r*.86,18,14),skinM,ongS,x*1.06,.30,z);ON.push([x*1.06,.40,z-.04,r])});
 mesh(limb([[-.85,.32,1.5],[-1.55,.36,.95],[-1.95,.28,.15]],[.52,.36,.27],18),skinM,ongS);mesh(sph(.265,18,14),skinM,ongS,-1.95,.28,.15);ON.push([-2.0,.38,.06,.25]);
 ON.forEach((o,i)=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.12}),n=mesh(sph(1,28,18),m,ongS,o[0],o[1],o[2]);n.scale.set(o[3]*.80,.10,o[3]*1.45);n.rotation.x=-.25;if(i===4)n.rotation.y=.5;const f=mesh(sph(1,28,18),M('#ffffff',.12),ongS,o[0]+(i===4?-.07:0),o[1]-.03,o[2]-o[3]*.98);f.scale.set(o[3]*.72,.095,o[3]*.62);f.rotation.copy(n.rotation);ONF.push([m,f])});
 [['#e8356d',-3,-2.2],['#8a5bc9',-2.3,-2.7],['#5b8fe0',2.4,-2.6],['#ffc52e',3.1,-2.1]].forEach(([c,x,z])=>flac(ongS,x,-.44,z,c,.8,.27));for(const s of[-1,1])ombre(ongS,s*2.7,-.43,-2.4,2.6,2.2)}
function vernis(p){const o=p.ong;ONF.forEach(([m,f],i)=>{const a=o?o.a[i]:0;m.color.copy(LIN('#f3c3b6').lerp(LIN(o?(o.m==='french'?'#f7c9cf':o.c):'#f3c3b6'),a));const pl=o&&o.m==='paillettes'&&a>.5;if(!!m.map!==!!pl){m.map=pl?paiT:null;m.needsUpdate=true}m.metalness=pl?.5:0;if(pl)m.color.multiplyScalar(1.6);f.visible=!!o&&o.m==='french'&&a>.6;f.material.color.copy(LIN(o&&o.m==='french'?(o.c||'#ffffff'):'#ffffff'))});ongM.color.copy(LIN(o&&o.a[1]>.5?o.c:'#efb5aa'))}

/* --- effets --- */
const NB=N*3,bul=inst(new THREE.SphereGeometry(1,12,9),(()=>{const m=M('#f1eef4',.16);m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('gl_FragColor = vec4( outgoingLight','float nv=1.-saturate(dot(normal,normalize(vViewPosition)));outgoingLight=outgoingLight*(1.-.25*nv)+pow(nv,2.)*vec3(.16,.22,.34)+.05;gl_FragColor = vec4( outgoingLight')};return m})(),NB);body.add(bul);const bs=new Float32Array(NB);
const kno=inst(new THREE.TorusKnotGeometry(.10,.013,90,4,5,7),M('#777',.7),N,1);body.add(kno);
const rolI=inst(cyl(.18,.18,.8,20),M('#ffffff',.5),ROL.length,1);body.add(rolI);{const c=['#ff7fb4','#ffc52e','#6fc7de'];ROL.forEach((r,i)=>{rolI.setColorAt(i,LIN(c[i%3]))})}
const ptN=170,pt=inst(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.4}),ptN),ps=[];scene.add(pt);for(let i=0;i<ptN;i++)pt.setColorAt(i,new THREE.Color(1,1,1));
function part(o){if(ps.length>=ptN)ps.shift();ps.push({r:R()*6,w:R()*8-4,g:-14,t:1.2,sx:.05,sy:.05,sz:.05,...o})}
const gumI=inst(sph(.17,14,10),M('#ff6fa8',.25),8,1);body.add(gumI);
function tickGum(){const G=CUR&&CUR.gom;for(let q=0;q<8;q++){const g=G&&G[q],on=g&&g.h>0&&H.mode!=='bac';if(on){const w=(g.i*SN+g.j)*3;O.position.set(P[w],P[w+1],P[w+2]-.06);O.rotation.set(q,q*2,0);const z=.35+.75*g.h;O.scale.set(z*1.15,z,z*.75)}else O.scale.setScalar(0);O.updateMatrix();gumI.setMatrixAt(q,O.matrix)}gumI.instanceMatrix.needsUpdate=true}
function setFx(){ /* mousse, nœuds et bigoudis suivent les cheveux */
  let r=0;ROL.forEach((q,i)=>{const on=H.st.some((s,j)=>s.rol&&K[j].ro===i)&&H.mode!=='bac';O.position.set(q[0]*EX*1.28,q[1]*EY*1.28,q[2]*EZ*1.28);const ax=V3(-q[2],0,q[0]);if(ax.length()<.01)ax.set(1,0,0);O.quaternion.setFromUnitVectors(V3(0,1,0),ax.normalize());O.scale.setScalar(on?1:0);O.updateMatrix();rolI.setMatrixAt(i,O.matrix)});rolI.instanceMatrix.needsUpdate=true}
function tickFx(dt,t){
  for(let i=0;i<N;i++){const s=H.st[i],o=i*SN*3;
    for(let j=0;j<3;j++){const q=i*3+j,fo=H.mode==='bac'?ring(s,'foam',(3+j*7+i%6)/(SN-1)*7):0,g=fo>.04?fo*(.085+((i*7+j*13)%11)**2*.0019):0;if(!g&&bs[q]<.002){if(bs[q]){bs[q]=0;O.scale.setScalar(0);O.updateMatrix();bul.setMatrixAt(q,O.matrix)}continue}bs[q]+=(g-bs[q])*min(1,dt*9);const w=o+((3+j*7+i%6)%SN)*3;O.position.set(P[w]+sin(q*7.1)*.13,P[w+1]+cos(q*3.7)*.13,P[w+2]+.1+sin(q)*.1);O.rotation.set(0,0,0);O.scale.setScalar(bs[q]);O.updateMatrix();bul.setMatrixAt(q,O.matrix)}
    const on=s.kn&&i%5===0,w=o+(9+i%12)*3;if(on||kno.userData[i]){kno.userData[i]=on;O.position.set(P[w],P[w+1],P[w+2]);O.rotation.set(i,i*2,0);O.scale.setScalar(on?1.05:0);O.updateMatrix();kno.setMatrixAt(i,O.matrix)}}
  bul.instanceMatrix.needsUpdate=kno.instanceMatrix.needsUpdate=true;
  for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.t-=dt;if(p.t<0){ps.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.w*dt}
  for(let i=0;i<ptN;i++){const p=ps[i];if(p){O.position.set(p.x,p.y,p.z);O.rotation.set(p.r,p.r*.7,p.r*.4);const f=min(1,p.t*3);O.scale.set(p.sx*f,p.sy*f,p.sz*f);pt.setColorAt(i,p.c)}else O.scale.setScalar(0);O.updateMatrix();pt.setMatrixAt(i,O.matrix)}pt.instanceMatrix.needsUpdate=true;pt.instanceColor.needsUpdate=true}

/* --- bonus à attraper --- */
const bon=[];const bonG={piece:g=>{const c=mesh(cyl(.34,.34,.1,32),gold,g);c.rotation.x=PI/2;mesh(new THREE.TorusGeometry(.26,.03,8,28),M('#fff0b0',.3,.6),g,0,0,.06)},gemme:g=>{const m=mesh(new THREE.OctahedronGeometry(.38),new THREE.MeshStandardMaterial({color:LIN('#48b8ff'),roughness:.05,metalness:.3,flatShading:true}),g);m.scale.y=1.2},coeur:g=>{const s=new THREE.Shape();s.moveTo(0,-.35);s.bezierCurveTo(-.65,.05,-.35,.5,0,.2);s.bezierCurveTo(.35,.5,.65,.05,0,-.35);const e=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3});mesh(e,M('#ff2e5f',.2),g)}};
function spawn(){const k=pick(['piece','piece','piece','coeur','gemme']),g=new THREE.Group();bonG[k](g);scene.add(g);const s=R()<.5?-1:1;bon.push({g,k,s,u:-s*1.25,v:.25+R()*.5,t:0,val:{piece:2,coeur:5,gemme:10}[k]})}

/* --- caméras --- */
const CAMS={hall:[[0,-1.75,0],[0,.02,1],8.4,4.9],plein:[[0,-4.05,0],[0,.07,1],15.8,6.2],dos:[[0,-4.55,0],[0,.38,1],9.4,5.2],coif:[[0,-4.25,0],[0,.36,1],8.4,4.7],bac:[[0,-.7,-2.0],[0,1,-.42],7.8,6.7],bacm:[[0,-.2,-.9],[0,1,-.6],4.9,4.6],vis:[[0,-3.25,0],[0,.10,1],3.9,3.0],ong:[[0,0,-.35],[0,1,.42],6.6,5.6],av:[[0,-1.0,0],[0,.03,1],4.9,3.6]};
let camK='hall',cA={p:V3(0,0,20),l:V3(0,-3,0)},panB=200,panT=130;
function goal(k){const[l,d,h,w]=CAMS[k],W=innerWidth,Hh=innerHeight,uh=max(.35,(Hh-panB-panT)/Hh),t=Math.tan(16*PI/180),D=max(h/(2*t*uh),w/(2*t*W/Hh)),v=V3(...d).normalize();return{p:V3(...l).addScaledVector(v,D),l:V3(...l)}}
function setCam(k,now){camK=k;if(now)cA=goal(k)}
let stCur='';function stage(k){stCur=k;ongS.visible=k==='ong';turn.visible=sol.visible=k!=='ong';salon.visible=k==='salon';bac.visible=k==='bac';hall.visible=k==='hall';H.mode=k==='bac'?'bac':'dos';const seat=k==='salon';chair.visible=seat;cape.visible=k!=='hall';ville.visible=k==='hall';H.cape=k!=='hall'?1:0;
  body.rotation.x=k==='bac'?-PI/2:0;body.position.set(0,k==='salon'?-3:0,0);sol.position.y=k==='hall'?FL+.36:FL}
let miK='';const leoT=ctex(512,512,(c,w)=>{c.fillStyle='#d9a25c';c.fillRect(0,0,w,w);sd=31;for(let i=0;i<150;i++){const x=rnd()*w,y=rnd()*w,r=11+rnd()*10;c.fillStyle='#a96a30';c.beginPath();c.ellipse(x,y,r,r*.75,rnd()*3,0,7);c.fill();c.strokeStyle='#2b1712';c.lineWidth=6;for(let q=0;q<3;q++){const a=rnd()*6.28;c.beginPath();c.arc(x,y,r,a,a+1.3);c.stroke()}}});leoT.wrapS=leoT.wrapT=THREE.RepeatWrapping;leoT.repeat.set(.5,.5);
const motif=(x,W,k,u)=>{x.save();x.globalAlpha=.5;const n=W/u;if(k==='rayures'){x.fillStyle='#ffffff';for(let i=0;i<n;i+=2)x.fillRect(i*u,0,u*.8,W)}
  if(k==='pois'){x.fillStyle='#fff';for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.beginPath();x.arc((i+(j%2)/2)*u+u/2,j*u+u/2,u*.2,0,7);x.fill()}}
  if(k==='fleurs')for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=(i+(j%2)/2)*u+u/2,b=j*u+u/2;x.fillStyle='#fff';for(let q=0;q<5;q++){x.beginPath();x.arc(a+cos(q*1.257)*u*.15,b+sin(q*1.257)*u*.15,u*.11,0,7);x.fill()}x.fillStyle='#ffc52e';x.beginPath();x.arc(a,b,u*.08,0,7);x.fill()}
  if(k==='etoiles'||k==='coeurs'){x.fillStyle=k==='coeurs'?'#ffffff':'#ffd76a';x.globalAlpha=.75;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=(i+(j%2)/2)*u+u/2,b=j*u+u/2,r=u*.2;x.beginPath();if(k==='coeurs'){x.moveTo(a,b+r);x.bezierCurveTo(a-r*1.9,b-r*.2,a-r,b-r*1.3,a,b-r*.4);x.bezierCurveTo(a+r,b-r*1.3,a+r*1.9,b-r*.2,a,b+r)}else for(let q=0;q<10;q++){const t=q/10*6.283-PI/2,z=q%2?r*.45:r;x[q?'lineTo':'moveTo'](a+cos(t)*z,b+sin(t)*z)}x.fill()}}x.restore()};
function theme(){const D=S.deco||(S.deco={}),t=THEMES[S.th],r=document.documentElement.style;r.setProperty('--main',t[1]);r.setProperty('--soft',t[2]);const c=new THREE.Color(t[1]),w=new THREE.Color('#ffffff');
const mx=(a,b)=>'#'+c.clone().lerp(new THREE.Color(a),b).getHexString();
  murT.redraw((x,W)=>{const g=x.createLinearGradient(0,0,0,W);g.addColorStop(0,mx('#4a1c30',.30));g.addColorStop(.32,mx('#ffffff',.40));g.addColorStop(.62,mx('#ffffff',.34));g.addColorStop(1,mx('#4a1c30',.25));x.fillStyle=g;x.fillRect(0,0,W,W);sd=3;for(let i=0;i<2600;i++){x.fillStyle=i%2?'#ffffff09':'#3b123008';x.beginPath();x.ellipse(rnd()*W,rnd()*W,6+rnd()*34,3+rnd()*9,rnd()*3,0,7);x.fill()}motif(x,W,D.mur,W/20);for(const s of[0,1]){const q=x.createLinearGradient(s*W,0,W/2,0);q.addColorStop(0,'rgba(50,10,35,.42)');q.addColorStop(.8,'rgba(50,10,35,0)');x.fillStyle=q;x.fillRect(0,0,W,W)}});
  mur2T.redraw((x,W)=>{const g=x.createRadialGradient(W/2,W*.38,20,W/2,W*.45,W*.72);g.addColorStop(0,mx('#ffffff',.66));g.addColorStop(.6,mx('#ffffff',.36));g.addColorStop(1,mx('#3a1228',.18));x.fillStyle=g;x.fillRect(0,0,W,W);motif(x,W,D.mur,W/8)});dessinFond(t[1]);
  wall2.color.copy(LIN(mx('#ffffff',.12))).multiplyScalar(.85);panM.color.copy(LIN(mx('#ffffff',.24))).multiplyScalar(.9);capeM.color.copy(LIN(mx('#ffffff',.70)));rosM.color.copy(LIN(mx('#ffffff',.35)));colM.color.copy(LIN(t[1]));tm.color.copy(LIN(t[1]));scene.background=LIN(mx('#4a1c30',.3));/**/
  const fa=D.fau;cuir.map=fa==='leopard'?leoT:null;cuir.needsUpdate=true;cuir.color.copy(LIN({or:'#e2ab3c',rose:'#ea6f9d',blanc:'#efe6de',leopard:'#ffffff',menthe:'#58bfa2'}[fa]||'#5a2b4a'));cuir.metalness=fa==='or'?.75:0;cuir.roughness=fa==='or'?.3:.45;junX.visible=S.own.includes('plantes');if(miK!==(D.mir||'rond'))miroir(miK=D.mir||'rond');
  floorT.redraw((x,W)=>{motifSol:if(D.sol==='marbre'){x.drawImage(marbM.map.image,0,0,W,W/2);x.drawImage(marbM.map.image,0,W/2,W,W/2);x.strokeStyle='#cdb9ad';x.lineWidth=5;for(let i=0;i<3;i++){x.strokeRect(i*W/2-W/2,-5,W/2,W+10);x.strokeRect(-5,i*W/2-W/2,W+10,W/2)}}else if(D.sol==='terrazzo'){x.fillStyle='#f0e6df';x.fillRect(0,0,W,W);sd=5;for(let i=0;i<420;i++){x.fillStyle=['#d98f7c','#c9705f','#b7aeb4','#e5b45f',t[1]][i%5];const a=rnd()*W,b=rnd()*W,z=5+rnd()*13;x.beginPath();x.moveTo(a+z,b);x.lineTo(a+z*.3,b+z);x.lineTo(a-z,b+z*.4);x.lineTo(a-z*.4,b-z);x.fill()}}else if(D.sol==='coeurs'){x.fillStyle=mx('#ffffff',.55);x.fillRect(0,0,W,W);motif(x,W,'coeurs',W/8)}else if(D.sol==='damier'){x.fillStyle='#fffaf5';x.fillRect(0,0,W,W);x.fillStyle=t[1];x.fillRect(0,0,W/2,W/2);x.fillRect(W/2,W/2,W/2,W/2)}else{sd=5;x.fillStyle='#7a4a2c';x.fillRect(0,0,W,W);const w=64,l=256;x.lineWidth=2;for(let a=-6;a<22;a++)for(let b=-3;b<6;b++)for(const d of[0,1]){x.save();x.translate((a*w)+b*l*0,a*w*0);const px=a*w+(d?0:0),py=b*l*2+a*w;const cc=['#c08a5c','#b57d50','#ca9869','#aa7347','#bd8557'][(rnd()*5)|0];x.setTransform(1,0,0,1,0,0);x.fillStyle=cc;const X=d?px+w:px-l+w,Y=d?py:py;const rw=d?w:l,rh=d?l:w;for(const ox of[-W,0,W])for(const oy of[-W,0,W]){x.fillRect(X+ox,Y+oy,rw-2,rh-2);x.strokeStyle='#8a583533';for(let q=1;q<5;q++){x.beginPath();if(d){x.moveTo(X+ox+q*w/5,Y+oy);x.lineTo(X+ox+q*w/5+2,Y+oy+l-3)}else{x.moveTo(X+ox,Y+oy+q*w/5);x.lineTo(X+ox+l-3,Y+oy+q*w/5+2)}x.stroke()}}x.restore()}}});sign()}
ren.extensions.get('EXT_color_buffer_float');ren.extensions.get('EXT_color_buffer_half_float');
const W2=ren.capabilities.isWebGL2;let HF=W2?THREE.HalfFloatType:THREE.UnsignedByteType;
{const t=new THREE.WebGLRenderTarget(8,8,{type:HF}),g=ren.getContext();ren.setRenderTarget(t);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)HF=THREE.UnsignedByteType;ren.setRenderTarget(null);t.dispose()}
const HDR=HF===THREE.HalfFloatType,RT=new THREE.WebGLRenderTarget(768,768,{type:HF,stencilBuffer:true});mirM.uniforms.t.value=RT.texture;const vc=new THREE.PerspectiveCamera();
const mainRT=W2?new THREE.WebGLMultisampleRenderTarget(4,4,{type:HF,stencilBuffer:true}):new THREE.WebGLRenderTarget(4,4,{type:HF,stencilBuffer:true}),bA=[0,1,2].map(()=>[0,1].map(()=>new THREE.WebGLRenderTarget(4,4,{type:HF,depthBuffer:false})));
const qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qs=new THREE.Scene(),qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
const QV='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',pass=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:QV,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false});
const pB=pass({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i-(i/2)*2)-.5,float(i/2)-.5)*2.*d;vec3 s=min(texture2D(t,v+o).rgb,vec3(6.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(1.75,3.,l);}gl_FragColor=vec4(c*.25,1.);}'),
pG=pass({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}'),
pF=pass({t:{value:null},a:{value:null},b:{value:null},c:{value:null},vg:{value:1}},`uniform sampler2D t,a,b,c;uniform float vg;
vec3 tm(vec3 x){x*=.60;vec3 y=(x*(2.51*x*.62+.03))/(x*(2.43*x*.62+.42)+.14);return clamp(y,0.,1.);}
void main(){vec3 k=texture2D(t,v).rgb;k+=texture2D(a,v).rgb*.16+texture2D(b,v).rgb*.18+texture2D(c,v).rgb*.20;
k=tm(k);float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,1.14);k=mix(k,k*vec3(1.03,.99,.985),.8);k+=vec3(.012,.0,.014)*(1.-l);
vec2 p=(v-.5)*vec2(1.,.85);k*=1.-vg*dot(p,p)*.62;k=clamp(k,0.,1.);k=mix(12.92*k,1.055*pow(k,vec3(1./2.4))-.055,step(.0031308,k));
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5);gl_FragColor=vec4(k+(n-.5)/255.,1.);}`);
function draw(cm,w,h,target=null){if(FH){FH.pret(cm!==cam);FH.regle(cm,h)}if(mainRT.width!==w||mainRT.height!==h){mainRT.setSize(w,h);bA.forEach((p,i)=>p.forEach(r=>r.setSize(max(2,w>>(2+i)),max(2,h>>(2+i)))))}
  ren.setRenderTarget(mainRT);ren.clear();ren.render(scene,cm);const go=(m,r)=>{qm.material=m;ren.setRenderTarget(r);ren.render(qs,qc)};const sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;
  let src=mainRT;bA.forEach(([x,y],i)=>{if(!i){pB.uniforms.t.value=src.texture;pB.uniforms.d.value.set(1/w,1/h);go(pB,x)}else{pG.uniforms.t.value=src.texture;pG.uniforms.d.value.set(.5/x.width,0);go(pG,x)}
    pG.uniforms.t.value=x.texture;pG.uniforms.d.value.set(1.3/x.width,0);go(pG,y);pG.uniforms.t.value=y.texture;pG.uniforms.d.value.set(0,1.3/x.height);go(pG,x);src=x});
  const u=pF.uniforms;u.t.value=mainRT.texture;u.a.value=bA[0][0].texture;u.b.value=bA[1][0].texture;u.c.value=bA[2][0].texture;go(pF,target);ren.setRenderTarget(null);ren.shadowMap.autoUpdate=sh}
function mirror(){const z=-5.7;vc.fov=36;vc.aspect=1;const p=cam.position;vc.position.set(p.x,p.y,2*z-p.z);vc.up.set(0,1,0);vc.lookAt(0,MY,z);const d=p.z-z;vc.fov=2*Math.atan((MR+.3)/d*1.12)*180/PI;vc.near=3;vc.far=60;vc.updateProjectionMatrix();vc.updateMatrixWorld();mirM.uniforms.m.value.multiplyMatrices(vc.projectionMatrix,vc.matrixWorldInverse);
  wallS.visible=false;const v=TO.visible;TO.visible=false;const s=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;if(FH){FH.pret();FH.regle(vc,RT.height,.45)}ren.setRenderTarget(RT);ren.clear();ren.render(scene,vc);ren.setRenderTarget(null);wallS.visible=true;TO.visible=v;ren.shadowMap.autoUpdate=s}

/* ---------- cheveux fins ----------
   Les mèches de cheveux.js servent de guides. La carte graphique place autour de chacune
   des milliers de cheveux, et une petite grille calcule l'ombre qu'ils se font entre eux. */
const NF=20000,FW=SN*2-1,TW=FW+2,NIVF=[20000,14000,9500,6000],voileM=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
let FH=null,NQ=0;try{NQ=clamp((localStorage.getItem('coiffhair-nq')|0)-1,0,3)}catch(e){}
if(ren.capabilities.isWebGL2&&ren.capabilities.maxVertexTextures>=4){
 const T=(w,h)=>{const t=new THREE.DataTexture(new Float32Array(w*h*4),w,h,THREE.RGBAFormat,THREE.FloatType);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;return t},tP=T(TW,N),tC=T(SN,N),dP=tP.image.data,dC=tC.image.data;
 /* racines : réparties sur le crâne, plus rares et plus fines au bord du front */
 const iA=new Float32Array(NF*4),iB=new Float32Array(NF*4),iC=new Float32Array(NF*4),iD=new Float32Array(NF*4);{let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,gs=()=>sqrt(-2*Math.log(rn()+1e-6))*cos(6.283*rn());let n=0,e=0;
  while(n<NF&&e++<NF*12){const y=1-2*rn(),an=rn()*6.2832,r=sqrt(1-y*y),x=sin(an)*r,z=cos(an)*r,bo=[.03,.07,.12].filter(d=>zone(x,y-d,z)).length/3;if(!zone(x,y+.028*gs(),z)||rn()>.45+.55*bo)continue;
   let a=9,b=9,c=9,ia=0,ib=0,ic=0;for(let i=0;i<N;i++){const k=K[i],d=(k.x-x)**2+(k.y-y)**2+(k.z-z)**2+(k.x*x<0?.03:0);if(d<a){c=b;ic=ib;b=a;ib=ia;a=d;ia=i}else if(d<b){c=b;ic=ib;b=d;ib=i}else if(d<c){c=d;ic=i}}
   const w=[a,b,c].map(d=>1/(d+.0012)),q=n*4;if(K[ib].x*K[ia].x<0)w[1]=0;if(K[ic].x*K[ia].x<0)w[2]=0;
   iA.set([x,y,z,ia],q);iB.set([ib,ic,w[1]/w[0],w[2]/w[0]],q);iC.set([gs()*.75,gs()*.75,gs()*.75,rn()],q);const fl=rn()<.03?1:0;iD.set([1-Math.pow(rn(),2.5)*.17-(fl?rn()*.25:0),fl,bo,1+gs()*.13+(K[ia].r-.5)*.16],q);n++}}
 const geo=M=>{const g=new THREE.InstancedBufferGeometry(),v=new Float32Array(M*2*3),ix=[];for(let j=0;j<M;j++){v[j*6]=v[j*6+3]=j/(M-1);v[j*6+1]=-1;v[j*6+4]=1;if(j<M-1){const a=j*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setIndex(ix);
  [['iA',iA],['iB',iB],['iC',iC],['iD',iD]].forEach(([n,a])=>g.setAttribute(n,new THREE.InstancedBufferAttribute(a,4)));g.instanceCount=NF;return g};
 const gL=geo(30),gB=geo(56);
 /* grille d'ombre : x,y,z par pas de .16 */
 const cs=.16,X0=-3.1,Y0=-7.4,Z0=-3.1,GX=39,GY=82,GZ=39,D=new Float32Array(GX*GY*GZ),B=new Float32Array(D.length),vo=new Uint8Array(D.length*4).fill(255),tV=new THREE.DataTexture3D(vo,GX,GY,GZ);tV.format=THREE.RGBAFormat;tV.type=THREE.UnsignedByteType;tV.minFilter=tV.magFilter=THREE.LinearFilter;tV.unpackAlignment=1;
 const U={uP:{value:tP},uC:{value:tC},uV:{value:tV},uT:{value:0},uSw:{value:1},uG:{value:0},uPx:{value:.001},uW:{value:1},uMax:{value:FW-1}};
 const mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:U,vertexShader:`precision highp sampler3D;uniform highp sampler2D uP,uC;uniform sampler3D uV;uniform float uT,uSw,uPx,uW,uMax;attribute vec4 iA,iB,iC,iD;varying vec3 vT,vC,vP,vN;varying vec3 vE;varying vec4 vS;
void main(){int g=int(iA.w+.5),g1=int(iB.x+.5),g2=int(iB.y+.5);vec4 A=texelFetch(uP,ivec2(${FW},g),0),E=texelFetch(uP,ivec2(${FW+1},g),0);
float w1=iB.z,w2=iB.w,keep=A.z;if(A.w>.99){w1=0.;w2=0.;}if(w1>0.){vec4 q=texelFetch(uP,ivec2(${FW},g1),0);if(abs(q.x-A.x)>.8||floor(q.y)!=floor(A.y))w1=0.;}if(w2>0.){vec4 q=texelFetch(uP,ivec2(${FW},g2),0);if(abs(q.x-A.x)>.8||floor(q.y)!=floor(A.y))w2=0.;}
float sw=1.+w1+w2,tj=position.x,t=tj*iD.x,f=min(t*uMax,uMax-.001),u=fract(f);int j=int(f);float L=A.x,ql=t*L,ring=fract(A.y)*1.02;
vec3 m0=texelFetch(uP,ivec2(j,g),0).xyz,m1=texelFetch(uP,ivec2(j+1,g),0).xyz,r0=texelFetch(uP,ivec2(0,g),0).xyz,M=mix(m0,m1,u),I=M,T=m1-m0,Ti=T,R=r0;
if(w1>0.){vec3 a=texelFetch(uP,ivec2(j,g1),0).xyz,b=texelFetch(uP,ivec2(j+1,g1),0).xyz;I+=mix(a,b,u)*w1;Ti+=(b-a)*w1;R+=texelFetch(uP,ivec2(0,g1),0).xyz*w1;}
if(w2>0.){vec3 a=texelFetch(uP,ivec2(j,g2),0).xyz,b=texelFetch(uP,ivec2(j+1,g2),0).xyz;I+=mix(a,b,u)*w2;Ti+=(b-a)*w2;R+=texelFetch(uP,ivec2(0,g2),0).xyz*w2;}
I/=sw;Ti/=sw;R/=sw;float c=A.w*smoothstep(.02,.35,t);vec3 sc=vec3(${EX.toFixed(2)},${EY.toFixed(2)},${EZ.toFixed(2)})*1.012,p0=iA.xyz*sc,p=mix(I,M,c);
vec3 tc=texelFetch(uC,ivec2(int(t*${SN-1}.+.5),g),0).xyz;float pk=texelFetch(uC,ivec2(int(t*${SN-1}.+.5),g),0).w,cr=fract(pk),wt=floor(pk)/100.;
p+=(p0-R)*(keep+(1.-keep)*exp(-ql*(3.+2.*ring)))+iC.xyz*E.x*smoothstep(0.,.12,t)*(1.-.35*t*(1.-ring))*(1.-.4*wt);
float am=E.y*(.6+iC.w)*(1.+iD.y*1.4*(1.-wt))*smoothstep(.1,1.2,ql)*(1.+ql*.25),f1=1.6+fract(iC.w*7.)*1.5,f2=4.+fract(iC.w*13.)*4.,a0=iC.w*6.28,a1=iC.w*39.,a2=iC.w*71.;
p.x+=am*(sin(ql*f1+a0)+.22*sin(ql*f2+a1));p.y+=am*.4*sin(ql*f2+a2);p.z+=am*(cos(ql*f1*.9+a1)+.22*sin(ql*f2*1.1+a0));
p+=iD.y*(1.-wt)*step(.01,keep)*vec3(p0.x*.10,.05*sin(t*3.1),p0.z*.10)*smoothstep(0.,.5,t);
float l=length(p/sc);if(l<1.)p/=l;
vC=tc*iD.w*(.70+.30*smoothstep(0.,.6,ql)+.14*t);vS=vec4(wt,cr,texture(uV,(p-vec3(${X0},${Y0},${Z0}))/vec3(${(GX*cs).toFixed(3)},${(GY*cs).toFixed(3)},${(GZ*cs).toFixed(3)})).rg);
float lw=t*t*L*E.w;p.x+=sin(uT*1.3+iC.w*2.+p.y*.35)*.012*lw*uSw;p.z+=cos(uT*1.05+iC.w*3.)*.006*lw*uSw;
vec4 W=modelMatrix*vec4(p,1.);vT=normalize(mat3(modelMatrix)*(mix(Ti,T,c)+vec3(0.,1e-5,0.)));vec3 V=cameraPosition-W.xyz;float dv=length(V);V/=dv;vec3 S=cross(vT,V);S/=max(length(S),.05);
float w=E.z*uW*(.75+.5*fract(iC.w*17.))*(1.-.72*pow(tj,4.))*mix(1.,.7,iD.y)*(1.-(1.-smoothstep(0.,.16,ql))*(.86-.40*iD.z))*(.72+.28*iD.z)*(1.-.25*wt);w=w<1e-5?0.:max(w,uPx*dv*(.55+.45*iD.z)*(1.-.4*tj));
W.xyz+=S*position.y*w;vP=W.xyz;vE=vec3(position.y,iC.w,t);vec3 q=p;q.y*=smoothstep(-2.,.2,p.y);vN=normalize(mat3(modelMatrix)*(q+vec3(0.,.0001,0.)));gl_Position=projectionMatrix*viewMatrix*W;}`,
fragmentShader:`varying vec3 vT,vC,vP,vN;varying vec3 vE;varying vec4 vS;uniform float uG;
float ga(float x,float b){return exp(-x*x/(2.*b*b))/b;}
vec3 lob(vec3 T,vec3 V,vec3 L,vec3 c,float lu,vec3 t,float se){float tl=dot(T,L),tv=dot(T,V),h=(asin(clamp(tl,-1.,1.))+asin(clamp(tv,-1.,1.)))*.5;float cf=dot(normalize(L-T*tl),normalize(V-T*tv)),ch=sqrt(max(0.,.5+.5*cf)),j=(vE.y-.5)*.10;
 return mix(t,vec3(1.),.35)*(ga(h+.09+j,se)*.25*ch*(.022+.10*lu))+mix(c,t*lu,.12)*(ga(h-.13+j,.17)*(.25+.75*ch*ch*ch)*.15)+mix(c,t*lu,.12)*t*(ga(h-.03,.13)*pow(max(0.,-cf),2.)*.20);}
void main(){vec3 T=normalize(vT),V=normalize(cameraPosition-vP),N=normalize(vN);float wt=vS.x,cr=vS.y,s=vS.z,am=vS.w;vec3 c=max(vC,vec3(.004));c=mix(c,vec3(dot(c,vec3(.35,.5,.15))),.16*(1.-cr)*(1.-smoothstep(.25,.7,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))));c*=(1.-.5*wt);
 float mx=max(c.r,max(c.g,c.b)),lu=sqrt(mx);vec3 t=c/(mx+.03);
 vec3 L=vec3(.3843,.7206,.5765),L2=vec3(-.5534,.3522,.7547),L3=vec3(-.5542,.4619,-.6928);
 float a=dot(T,L),b=dot(T,L2),d1=sqrt(max(0.,1.-a*a))*(.45+.55*smoothstep(-.3,.9,dot(N,L))),d2=sqrt(max(0.,1.-b*b))*(.45+.55*smoothstep(-.3,.9,dot(N,L2)));
 vec3 col=c*(vec3(1.34,1.22,1.08)*d1*s+vec3(.50,.45,.49)*d2*am+vec3(.50,.43,.46)*am+vec3(.035,.025,.03));
 float g=(1.+uG*.55+wt*1.5)*(1.-.8*cr),se=mix(.085,.06,max(uG,wt));
 col+=(lob(T,V,L,c,lu,t,se)*vec3(2.83,2.63,2.36)*s+lob(T,V,L2,c,lu,t,se)*vec3(1.15,1.05,1.1)*am+lob(T,V,L3,c,lu,t,se)*vec3(1.1,.95,1.1)*am*am)*g;
 col*=1.-.18*vE.x*vE.x;gl_FragColor=vec4(col,1.);}`});
 const m=new THREE.Mesh(gL,mat);m.frustumCulled=false;hair.parent.add(m);hair.material=voileM;
 const ids={},idc=k=>ids[k]??(ids[k]=Object.keys(ids).length);let sale=1,quand=-9,yv=9;
 /* recopie une mèche guide (position lissée, couleur, façon de se tenir) */
 const row=(i,st,L,s)=>{const o=i*SN*3,r=i*TW*4;for(let j=0;j<SN;j++){const b=o+j*3,q=r+j*8;dP[q]=P[b];dP[q+1]=P[b+1];dP[q+2]=P[b+2];if(j<SN-1){const a=j?b-3:b,c=b+3,d=j<SN-2?b+6:c;for(let h=0;h<3;h++)dP[q+4+h]=(9*(P[b+h]+P[c+h])-P[a+h]-P[d+h])/16}}
  const lib=st==='lache'||st==='fr'||st==='meche'||st==='hom',rol=s.rol&&st!=='fr',cu=s.curl,ri=lib&&!rol?ss(.3,.75,cu):0,wa=lib&&!rol?ss(.05,.4,cu)*(1-ri):0,q=r+FW*4,kn=s.kn?1:0;
  dP[q]=L;dP[q+1]=idc(rol?'rol'+K[i].ro:styleOf(K[i]).join())+min(.98,ri);dP[q+2]=lib&&!rol?(1-ri)*(.62-.25*wa):0;dP[q+3]=lib&&!rol?min(.98,ri+wa*.45):1;
  dP[q+4]=rol?.07:st==='afro'?.085:st==='box'?.018:st==='bun'?.05:lib?.030+.012*ri+.02*wa:.040;dP[q+5]=(st==='afro'?.05:st==='box'?.002:.007+.005*ri+.004*wa)+kn*.022;dP[q+6]=st==='hom'&&L<.115?0:.0082*(st==='hom'&&L<.2?.8:1);dP[q+7]=lib&&st!=='hom'&&st!=='fr'&&!rol?1:st==='braid'||st==='afr'?.5:st==='tail'?1:0;sale=1};
 const colr=(i,j,r,g,b,w,c)=>{const q=(i*SN+j)*4;dC[q]=r;dC[q+1]=g;dC[q+2]=b;dC[q+3]=round(clamp(w,0,1)*100)+clamp(c,0,1)*.98};
 const DR=[[.3843,.7206,.5765,.26],[-.5534,.3522,.7547,.21],[0,.24,-.97,.21],[.99,.1,-.1,.21],[-.99,.1,-.1,.21]],O2=new Float32Array(D.length),tq=new THREE.Quaternion(),tv=new THREE.Vector3();
 function ombre(){D.fill(0);let nv=0;for(let i=0;i<N;i++)if(dP[(i*TW+FW+1)*4+2]>0)nv++;const pw=NF/max(1,N)*.0082/(cs*cs);
  for(let i=0;i<N;i++){if(!(dP[(i*TW+FW+1)*4+2]>0))continue;const sl=dP[(i*TW+FW)*4]/(FW-1)*pw;for(let j=0;j<FW;j++){const q=(i*TW+j)*4,x=((dP[q]-X0)/cs)|0,y=((dP[q+1]-Y0)/cs)|0,z=((dP[q+2]-Z0)/cs)|0;if(x>0&&y>0&&z>0&&x<GX-1&&y<GY-1&&z<GZ-1)D[(z*GY+y)*GX+x]+=sl}}
  for(let i=0;i<D.length;i++)if(D[i])D[i]=D[i]/(1+D[i]*.45);let a=D,b=B;for(const st of[1,GX,GX*GY]){for(let i=st;i<a.length-st;i++)b[i]=a[i]*.5+(a[i-st]+a[i+st])*.25;[a,b]=[b,a]}
  const E=a,F=b;for(let z=0;z<GZ;z++)for(let y=30;y<GY;y++)for(let x=0;x<GX;x++){const X=(X0+(x+.5)*cs)/EX,Y=(Y0+(y+.5)*cs)/EY,Z=(Z0+(z+.5)*cs)/EZ;if(X*X+Y*Y+Z*Z<.8)E[(z*GY+y)*GX+x]+=.9}
  const inv=hair.getWorldQuaternion(tq).invert(),S=[1,GX,GX*GY],G=[GX,GY,GZ],acc=new Float32Array(D.length);
  DR.forEach(([dx,dy,dz,k],n)=>{const d=tv.set(dx,dy,dz).applyQuaternion(inv).toArray(),ax=abs(d[0])>abs(d[1])&&abs(d[0])>abs(d[2])?0:abs(d[1])>abs(d[2])?1:2,u=(ax+1)%3,v=(ax+2)%3,sg=d[ax]>0?1:-1,su=d[u]/abs(d[ax]),sv=d[v]/abs(d[ax]),le=Math.hypot(1,su,sv),fu=floor(su),fv=floor(sv),pu=su-fu,pv=sv-fv,w0=(1-pu)*(1-pv),w1=pu*(1-pv),w2=(1-pu)*pv,w3=pu*pv;F.fill(0);
   for(let q=1;q<G[ax];q++){const A=sg>0?G[ax]-1-q:q,pr=(A+sg)*S[ax],me=A*S[ax];for(let j=2;j<G[v]-2;j++)for(let i=2;i<G[u]-2;i++){const o=me+i*S[u]+j*S[v],p=pr+(i+fu)*S[u]+(j+fv)*S[v],r=p+S[u],s=p+S[v],t=r+S[v];F[o]=((F[p]+E[p]*le)*w0+(F[r]+E[r]*le)*w1+(F[s]+E[s]*le)*w2+(F[t]+E[t]*le)*w3)*.84}}
   if(!n)for(let i=0;i<F.length;i++)vo[i*4]=255*exp(-(F[i]+E[i]*.25)*k);else for(let i=0;i<F.length;i++)acc[i]+=exp(-(F[i]+E[i]*.25)*k)});
  for(let i=0;i<acc.length;i++)vo[i*4+1]=acc[i]*63.75;tV.needsUpdate=true;sale=0}
 FH={m,mat,U,row,colr,ombre,envoi(){tP.needsUpdate=tC.needsUpdate=true},
  /* avant chaque image : ombres à jour, nombre de cheveux selon le téléphone */
  pret(force){const y=turn.rotation.y+body.rotation.x*3;if((sale||abs(y-yv)>.12)&&(force||clk-quand>.15||clk<quand)){quand=clk;yv=y;hair.updateWorldMatrix(true,false);ombre()}
   const cv=H.st.length&&(H.st[0].curl>.3||H.st[90].curl>.3||H.st[200].curl>.3||H.sty!=='lache');m.geometry=cv?gB:gL;U.uMax.value=FW-1;U.uT.value=clk;U.uSw.value=hairMat.uniforms.uSw.value;U.uG.value=hairMat.uniforms.uG.value;m.position.copy(hair.position);m.quaternion.copy(hair.quaternion);m.scale.copy(hair.scale);m.visible=hair.visible},
  regle(c,h,f=1){const n=round(NIVF[NQ]*f);gL.instanceCount=gB.instanceCount=n;U.uW.value=Math.pow(NF/n,.75);U.uPx.value=Math.tan(c.fov*PI/360)/h*.9},
  crane(h){capM.color.copy(skinM.color).multiplyScalar(.62).lerp(h,H.hom?.72:.45)}};
}
const crane=c=>{const h=LIN(c);if(FH&&!H.hom)FH.crane(h);else capM.color.copy(h).multiplyScalar(H.hom?.8:.42)};
