/* ---------- moteur de cheveux ---------- */
const LMAX=5.6,SN=34,KV=5,LIN=h=>new THREE.Color(h).convertSRGBToLinear();
const ZT=[[0,.60],[.55,.55],[.95,.36],[1.25,.12],[1.5,-.02],[1.8,-.3],[PI,-.52]];
function zone(x,y,z){const a=abs(Math.atan2(x,z));let i=1;while(i<ZT.length-1&&a>ZT[i][0])i++;const p=ZT[i-1],q=ZT[i];return y>p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])}
const EX=.80,EY=1.0,EZ=.92;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const K=[];{const M=1060;for(let i=0;i<M;i++){const y=1-2*(i+.5)/M,r=sqrt(1-y*y),a=i*2.399963,x=sin(a)*r,z=cos(a)*r;if(!zone(x,y,z))continue;
  const q=rnd()*6.283,m=sqrt(rnd());K.push({x,y,z,r:rnd(),vx:cos(q)*m,vy:sin(q)*m,ph:rnd()*6.28,sh:.84+rnd()*.3,sg:x<0?-1:1,g:K.length%3,fr:z>.3&&abs(x)<.52&&y>.6})}}
const N=K.length;
/* mèches regroupées : les voisines ondulent ensemble */
const CLU=[];{const G=[];for(let i=0;i<84;i++){const y=1-2*(i+.5)/84,r=sqrt(1-y*y),a=i*2.4;G.push({x:sin(a)*r,y,z:cos(a)*r,n:0,sx:0,sy:0,sz:0,cp:rnd()*6.28})}
 for(const k of K){let b=9,g;for(const q of G){const d=(q.x-k.x)**2+(q.y-k.y)**2+(q.z-k.z)**2+(q.x*k.x<0?.2:0);if(d<b){b=d;g=q}}k.g0=g;g.n++;g.sx+=k.x;g.sy+=k.y;g.sz+=k.z;k.cp=g.cp;k.rp=k.ph;k.me=floor((Math.atan2(k.x,k.z)+PI)*4.2+.5)%3===0&&k.r<.86?1:0}
 for(const g of G)if(g.n){const l=Math.hypot(g.sx,g.sy,g.sz);g.id=CLU.length;CLU.push({x:g.sx/l,y:g.sy/l,z:g.sz/l,r:.5,vx:0,vy:0,ph:0,sg:g.sx<0?-1:1,buf:null,key:''})}for(const k of K){k.cl=k.g0.id;k.lay=clamp(k.y*.42+k.z*.22+.5,0,1)}}
const ROL=[];{for(let i=0;i<60;i++){const y=1-2*(i+.5)/60,r=sqrt(1-y*y),a=i*2.4,x=sin(a)*r,z=cos(a)*r;if(zone(x,y+.02,z)&&z<.55)ROL.push([x,y,z])}
  for(const k of K){let b=9;ROL.forEach((r,i)=>{const d=(r[0]-k.x)**2+(r[1]-k.y)**2+(r[2]-k.z)**2;if(d<b){b=d;k.ro=i}})}}
const A={queue:[0,.60,-.80],couettesL:[-.86,.05,-.5],couettesR:[.86,.05,-.5],tresse:[0,-.42,-.91],tressesL:[-.60,-.30,-.74],tressesR:[.60,-.30,-.74],chignon:[0,.80,-.6],demi:[0,.42,-.91],africaine:[0,.86,-.50],flou:[0,-.16,-.98],bunL:[-.60,.74,-.12],bunR:[.60,.74,-.12]};
const Q=new Float32Array(N*SN*3),P=new Float32Array(N*SN*3),live=new Uint8Array(N);
let H={sty:'lache',st:[],frange:0,mode:'dos',cape:1};  /* st[i]={len,curl,kn,foam,wet,rol,msk,c[8]} */
const cl={};
function hit(p,off,cape){ /* collisions tête + buste */
  const ex=EX*(1+off),ey=EY*(1+off),ez=EZ*(1+off);let l=sqrt((p[0]/ex)**2+(p[1]/ey)**2+(p[2]/ez)**2);if(l<1){p[0]/=l;p[1]/=l;p[2]/=l}
  if(H.mode==='bac')return;
  const cy=-3.2,rx=(cape?1.70:1.24)+off,ry=1.5+off,rz=(cape?1.02:.66)+off,dy=max(0,p[1]-cy);
  l=sqrt((p[0]/rx)**2+(dy/ry)**2+(p[2]/rz)**2);if(l<1&&l>.001){if(p[2]<.12){const q=1-(p[0]/rx)**2-(dy/ry)**2;p[2]=min(p[2],-rz*sqrt(max(0,q)))}else{p[0]/=l;p[2]/=l;if(dy>0)p[1]=cy+dy/l}}
  if(cape&&p[1]<-1.9&&abs(p[0])<1.9&&p[2]<-.15){const b=-(1.02+.66*ss(-1.9,-4.4,p[1]))-off;if(p[2]>b)p[2]=b}
}
function mkcl(key){if(key==='africaine'){const o=[],p=[0,.86*1.08,-.50];let d=[0,.1,-1];for(let i=0;i<44;i++){o.push([p[0],p[1],p[2]]);const sk=p[1]>-.75,g=sk?[0,-.75,p[1]>.2?-.5:.55]:[0,-1,0];d=[0,d[1]*.55+g[1]*.45,d[2]*.55+g[2]*.45];const l=Math.hypot(...d);for(let j=0;j<3;j++){d[j]/=l;p[j]+=d[j]*.16}hit(p,.10,H.cape)}return cl[key]=o}
  const a=A[key],o=[],p=[a[0]*EX*1.1,a[1]*EY*1.1,a[2]*EZ*1.1];let d=[a[0],a[1]*.6,a[2]];const up=key==='queue'?.9:.55;
  for(let i=0;i<44;i++){o.push([p[0],p[1],p[2]]);const g=1-up*exp(-i*.32);d=[d[0]*(1-g*.55),d[1]*(1-g*.5)-g*.55,d[2]*(1-g*.55)];const l=Math.hypot(...d);for(let j=0;j<3;j++){d[j]/=l;p[j]+=d[j]*.16}hit(p,.2,H.cape)}return cl[key]=o}
function clat(o,s,out){const f=clamp(s/.16,0,42.99),i=f|0,t=f-i;for(let j=0;j<3;j++)out[j]=o[i][j]+(o[i+1][j]-o[i][j])*t}
const base=k=>.75+(k.y+.5)*.75;
let avgLen=.8;
const total=(k,s)=>H.hom?.09+max(0,s.len)*1.75:base(k)+s.len*LMAX;
function styleOf(k){const s=H.sty;if(H.mode==='bac')return['lache'];if(H.hom)return['hom'];if(s==='afro')return['afro'];if(s==='box')return['box'];if(s==='couronne')return H.frange&&k.fr?['fr']:['cour'];
  if(H.frange&&k.fr)return['fr'];
  if(s==='lache')return['lache'];if(s==='demi')return k.y>.12?['tail','demi']:['lache'];
  if(s==='couettes')return['tail',k.sg<0?'couettesL':'couettesR'];if(s==='tresses')return['braid',k.sg<0?'tressesL':'tressesR'];
  if(s==='tresse')return['braid','tresse'];if(s==='chignon')return['bun','chignon'];if(s==='buns')return['bun',k.sg<0?'bunL':'bunR'];if(s==='africaine')return['afr','africaine'];if(s==='flou')return k.z>.05&&abs(k.x)>.5&&k.r<.42?['meche']:['bun','flou'];return['tail','queue']}
const FQ=c=>2.5+c*3,tp=[0,0,0],MB=new Float32Array(SN*3),round1=v=>Math.round(v*8)/8;
/* une mèche descend sous son poids, glisse sur la tête et les épaules */
function marche(k,L,off,fr,bac,cu,O){const ds=L/(SN-1),f0=1+off*.4;let p=[k.x*EX*f0,k.y*EY*f0,k.z*EZ*f0],d;const tz=k.z;
  if(fr)d=[k.x*.3,-.25,1];else if(bac)d=[k.x*.6,.7,-.35];else{const f=ss(-.12,.45,k.z);d=k.y>.3?[k.sg*(.55+abs(k.x))*f+(k.x*.9+k.vx*.35)*(1-f),-.1,-.35-(k.z>0?.35:0)-.9*(1-f)]:[k.x*.4,-1,k.z*.2-.1]}
  for(let j=0;j<SN;j++){const t=j/(SN-1);O[j*3]=p[0];O[j*3+1]=p[1];O[j*3+2]=p[2];
    let gx=0,gy=-1,gz=0;
    if(bac){gx=k.vx*.5;gy=.75;gz=-.55}else if(fr){gx=k.x*.15;gz=-.1}
    else{if(p[1]>-1.55){gz=-.2;if(p[2]>.02&&abs(p[0])<.95){gx=k.sg*(p[2]>.3?1.1:.5);gz=-.75}}else{gx=k.vx*.05;if(p[2]>-.35&&tz<.4)gz=-.35}gx+=clamp(p[0]/1.1,-1,1)*cu*.14*(1-t);if(p[1]<-1.2&&p[2]<0)gx+=(k.x*1.25-p[0])*.16}
    const c=j*ds<.5?.5:.62;d[0]=d[0]*c+gx*.5;d[1]=d[1]*c+gy*.5;d[2]=d[2]*c+gz*.5;const l=Math.hypot(d[0],d[1],d[2])||1;d[0]/=l;d[1]/=l;d[2]/=l;
    p[0]+=d[0]*ds;p[1]+=d[1]*ds;p[2]+=d[2]*ds;hit(p,off,H.cape);
    if(bac){if(p[2]<-1.35+k.r*.3)p[2]=-1.35+k.r*.3;const dx=p[0],dy=p[1]-2.9,l2=Math.hypot(dx,dy),rm=2.55-k.r*.3;if(dy>0&&l2>rm){p[0]=dx/l2*rm+k.vx*.05;p[1]=2.9+dy/l2*rm;d[0]=k.sg*.8;d[1]=-.2}}}
  for(let n=0;n<3;n++){let a0=O[6],a1=O[7],a2=O[8];for(let j=3;j<SN-1;j++){const w=j*3,x=O[w],y=O[w+1],z=O[w+2];O[w]=(a0+2*x+O[w+3])/4;O[w+1]=(a1+2*y+O[w+4])/4;O[w+2]=(a2+2*z+O[w+5])/4;a0=x;a1=y;a2=z}}}
const brL=()=>max(.35,avgLen*LMAX*.86*(1-.22*(H.st[0]?H.st[0].curl:0))+.25);
function compute(i){
  const k=K[i],s=H.st[i],o=i*SN*3,cu=s.curl,[m,an]=styleOf(k),bac=H.mode==='bac';
  const off=.05+k.r*.08+k.lay*.09+cu*.05,put=(j,x,y,z)=>{const w=o+j*3;Q[w]=x;Q[w+1]=y;Q[w+2]=z};
  if(s.rol&&m!=='fr'){const r=ROL[k.ro],ax=[-r[2],0,r[0]],al=Math.hypot(ax[0],ax[2])||1;ax[0]/=al;ax[2]/=al;
    const u=[r[1]*ax[2],r[2]*ax[0]-r[0]*ax[2],-r[1]*ax[0]],R1=.17;
    for(let j=0;j<SN;j++){if(j<9){const t=j/9,dx=k.x+(r[0]-k.x)*t,dy=k.y+(r[1]-k.y)*t,dz=k.z+(r[2]-k.z)*t,l=Math.hypot(dx,dy,dz),f=(1.05+t*.06)/l;put(j,dx*f*EX+ax[0]*k.vx*.3*t,dy*f*EY,dz*f*EZ+ax[2]*k.vx*.3*t)}
      else{const a=(j-9)/20*PI*3-PI/2,q=R1+.03*k.r,n=cos(a),b=sin(a);put(j,r[0]*EX*1.28+ax[0]*k.vx*.32+u[0]*q*n+r[0]*q*b,r[1]*EY*1.28+u[1]*q*n+r[1]*q*b,r[2]*EZ*1.28+ax[2]*k.vx*.32+u[2]*q*n+r[2]*q*b)}}
    return}
  if(m==='lache'||m==='fr'||m==='meche'){
    const fr=m==='fr',cv=m==='meche'?max(cu,.55):cu,L=fr?s.fl||.78+k.r*.1:(m==='meche'?min(total(k,s),1.5+k.r*1.6):total(k,s))*(1-.22*cv),ds=L/(SN-1);
    marche(k,L,off,fr,bac,cv,MB);
    const w0=!fr&&!bac?clamp((cv-.22)*2.1,0,.97):0;let gb=null;
    if(w0>0){const c=CLU[k.cl],Lg=round1(L),ky=Lg+H.sty+H.cape+round1(cv);if(c.key!==ky){c.key=ky;c.buf=c.buf||new Float32Array(SN*3);marche(c,Lg,.10+cv*.06,0,0,cv,c.buf)}gb=c.buf}
    const fq=FQ(cv);
    for(let j=0;j<SN;j++){const q=j*ds,r=ss(.2,1.1,q);let x=MB[j*3],y=MB[j*3+1],z=MB[j*3+2];
      if(gb){const w=w0*r;x+=(gb[j*3]+k.vx*.05-x)*w;y+=(gb[j*3+1]-y)*w;z+=(gb[j*3+2]+k.vy*.04-z)*w}
      if(cv>.02){const a=q*fq+k.cp+k.vx*(w0>0?.75:.3),am=(.045+.145*cv)*min(1,cv*3)*r*(1+.16*k.vy);x+=cos(a)*am;z+=sin(a)*am;y+=(bac?sin(a)*am*.5:0)+k.ph*.012*w0*r}
      if(s.kn){x+=sin(j*2.3+k.ph*3)*.03*r;z+=cos(j*3.1+k.ph)*.03*r}
      put(j,x,y,z)}
    return}
  if(m==='hom'){const top=k.y>.32?1:0,L=total(k,s),ds=L/(SN-1),sy=H.sty;let p=[k.x*EX*1.045,k.y*EY*1.045,k.z*EZ*1.045];
    let d=!top?[k.x*.6,-.5,k.z*.5]:sy==='hpom'?[k.x*.35,1,.35*k.z+.1]:sy==='hraie'?[.75,.55,.25]:sy==='hpic'?[k.x*.45+k.vx*.3,1,k.z*.35+.25+k.vy*.3]:[k.x*.55+k.vx*.35,.4,.7*k.z+.35];
    const g=!top?[k.x*.12,-1,k.z*.05-.05]:sy==='hpom'?[k.x*.45,-.25,-1]:sy==='hraie'?[1,-.42,-.12]:sy==='hpic'?[k.x*.35,1,k.z*.2+.15]:[k.x*.42+k.vx*.35,-.85,k.z>0?.36:-.36],b=sy==='hpic'?.05:sy==='hpom'?.24:.4;
    for(let j=0;j<SN;j++){const q=j*ds,r=ss(.1,.5,q),am=cu*.075*r,aa=q*(5+cu*5)+k.cp;put(j,p[0]+cos(aa)*am,p[1]+sin(aa*1.1)*am*.6,p[2]+sin(aa)*am);const w=min(1,b*ds*22);for(let n=0;n<3;n++)d[n]+=(g[n]-d[n])*w;const l=Math.hypot(d[0],d[1],d[2])||1;for(let n=0;n<3;n++){d[n]/=l;p[n]+=d[n]*ds}hit(p,.05+k.r*.05+(top?.03:0),H.cape)}return}
  if(m==='afro'){const LL=.42+min(1,s.len)*.85,l=1;for(let j=0;j<SN;j++){const t=j/(SN-1),f=1.02+t*LL*(.80+.28*k.r),a=t*13+k.ph,am=.13*ss(0,.25,t);put(j,k.x*EX*f+cos(a)*am+k.vx*.12*t,k.y*EY*f+sin(a)*am+.06*t,k.z*EZ*f+sin(a*1.3)*am+k.vy*.12*t-(k.z>.35?t*.12:0))}return}
  if(m==='box'){const c=CLU[k.cl],L=1.0+avgLen*LMAX*.92,ds=L/(SN-1),ky='box'+round1(L)+H.cape;if(c.key!==ky){c.key=ky;c.buf=c.buf||new Float32Array(SN*3);marche(c,L,.10+(k.cl%5)*.03,0,0,0,c.buf)}const G=c.buf;
    for(let j=0;j<SN;j++){const q=j*ds,e=ss(0,.35,q),en=1-ss(L*.93,L,q),ta=q*7,g=k.g*2.0944,x0=k.x*EX*1.05,y0=k.y*EY*1.05,z0=k.z*EZ*1.05,sp=.045*(.6+.4*en);put(j,x0+(G[j*3]+(.075*sin(ta+g)+k.vx*sp)*1-x0)*e,y0+(G[j*3+1]-y0)*e,z0+(G[j*3+2]+.045*sin(2*(ta+g))+k.vy*sp-z0)*e)}return}
  if(m==='cour'){const th=Math.atan2(k.x,k.z),dir=k.sg,LA=1.1+avgLen*2.2,C=(a,o)=>{o[0]=sin(a)*EX*1.13;o[1]=.40+.20*cos(a);o[2]=cos(a)*EZ*1.10-.02;return o},T=[0,0,0];C(th,T);const tx=T[0]/EX,ty=T[1]/EY,tz=T[2]/EZ;
    for(let j=0;j<SN;j++){if(j<8){const t=j/8,e=t*t*(3-2*t);let x=k.x+(tx-k.x)*e,y=k.y+(ty-k.y)*e,z=k.z+(tz-k.z)*e;const l=Math.hypot(x,y,z)||1,f=(1.045+k.r*.05+.06*e)/l;put(j,x*f*EX,y*f*EY,z*f*EZ);continue}
      const t=(j-8)/(SN-9),a=th+dir*0+t*LA;C(a,T);const ta=a*5.5,g=k.g*2.0944,w=ss(0,.12,t)*(1-ss(.88,1,t)),r=.17*sin(ta+g)*w,o=.085*sin(2*(ta+g))*w+.06,sp=.085;const nx=sin(a),nz=cos(a);put(j,T[0]+nx*o+k.vx*sp*abs(nz)+nx*k.vy*sp*.5,T[1]+r+k.vy*sp,T[2]+nz*o+k.vx*sp*abs(nx)+nz*k.vy*sp*.5)}return}
  const a=A[an],n0=8,L=max(.35,(m==='tail'?s.len:avgLen)*LMAX*(1-.22*cu)*(m==='braid'?.86:.95)+.25),o1=cl[an];
  if(m==='afr'){const sj=clamp((.82-k.y)*1.15,.03,1.45),T=[0,0,0],LT=1.35+brL();clat(o1,sj,T);const tx=T[0]/EX,ty=T[1]/EY,tz=T[2]/EZ;
    for(let j=0;j<SN;j++){if(j<n0){const t=j/n0,e=t*t*(3-2*t);let x=k.x+(tx-k.x)*e,y=k.y+(ty-k.y)*e,z=k.z+(tz-k.z)*e;const l=Math.hypot(x,y,z)||1,f=(1.04+k.r*.05+.05*e)/l;put(j,x*f*EX,y*f*EY,z*f*EZ);continue}
      const t0=(j-n0)/(SN-1-n0),q=sj+(LT-sj)*t0,t=q/LT;clat(o1,q,tp);const ta=q*3.6,fl=ss(.89,.94,t),g=k.g*2.0944,w=(1-t*.35)*(1-fl)*ss(0,.12,t0),sk=1-ss(1.1,1.6,q),bx=(.24+.05*sk)*sin(ta+g)*w,bz=(.11)*sin(2*(ta+g))*w,sp=.115*(1-t*.3)*(1-fl)+fl*(.05+(t-.89)*1.5);
      put(j,tp[0]+bx+k.vx*sp,tp[1]+(tp[1]>.2?bz*.6:0),tp[2]-.05+bz+k.vy*sp*.7)}return}
  for(let j=0;j<SN;j++){
    if(j<n0){const t=j/n0,e=t*t*(3-2*t);let x=k.x+(a[0]-k.x)*e,y=k.y+(a[1]-k.y)*e,z=k.z+(a[2]-k.z)*e;const l=Math.hypot(x,y,z)||1,f=(1.035+k.r*.07*sin(t*PI)+.02)/l;put(j,x*f*EX+k.vx*.07*e,y*f*EY+k.vy*.07*e,z*f*EZ);continue}
    const t=(j-n0)/(SN-1-n0),q=t*L;
    if(m==='bun'){const zb=an==='bunL'||an==='bunR'?.78:1,R0=(.2+.16*avgLen)*zb,rr=(.13+.17*avgLen+cu*.03)*zb,th=k.ph+t*(3+avgLen*7),f=k.r*6.28+th*.6,h=(.55+.45*k.r);
      const c=[a[0]*EX+a[0]*.3,a[1]*EY+.22+.1*avgLen,a[2]*EZ-.16],w=R0+rr*h*cos(f),e=ss(0,.15,t);
      const ux=1,vy=.6,vz=.8;put(j,c[0]+ux*cos(th)*w*e,c[1]+vy*sin(th)*w*e+rr*h*sin(f)*.8,c[2]+vz*sin(th)*w*e-rr*h*sin(f)*.6);continue}
    clat(o1,q,tp);
    if(m==='braid'){const ta=q*3.3,fl=ss(.86,.92,t),g=k.g*2.0944,w=(1-t*.3)*(1-fl)*ss(0,.06,t),bx=.21*sin(ta+g)*w,bz=.12*sin(2*(ta+g))*w,sp=(.115*(1-t*.3))*(1-fl)+fl*(.05+(t-.86)*1.3);
      put(j,tp[0]+bx+k.vx*sp,tp[1],tp[2]-.06+bz+k.vy*sp*.8);continue}
    const sp=.08+(.30+cu*.16)*sin(PI*min(.93,t*.72+.06))*min(1,L/1.6),r=ss(0,.6,q),aa=q*(2.5+cu*1.5)+k.cp,am=(.05+.11*cu)*min(1,cu*3)*r;
    put(j,tp[0]+k.vx*sp*1.15+cos(aa)*am,tp[1]+(q<.6?k.vy*.1:0),tp[2]+k.vy*sp*.75-.02+sin(aa)*am-.1*r);
  }
}
/* géométrie */
const NV=N*SN*KV,gP=new Float32Array(NV*3),gN=new Float32Array(NV*3),gT=new Float32Array(NV*3),gC=new Float32Array(NV*3),gU=new Float32Array(NV*2),gS=new Float32Array(NV*4),gW=new Float32Array(NV),gB=new Float32Array(NV);
const hg=new THREE.BufferGeometry();
{const ix=[];for(let i=0;i<N;i++)for(let j=0;j<SN;j++)for(let q=0;q<KV;q++){const v=(i*SN+j)*KV+q;gU[v*2]=q/KV;gU[v*2+1]=j/(SN-1);gS[v*4]=K[i].r;gB[v]=K[i].lay*.65+K[i].r*.35;if(j<SN-1){const a=v,b=(i*SN+j)*KV+(q+1)%KV,c=a+KV,d=b+KV;ix.push(a,b,c,b,d,c)}}
hg.setIndex(ix);[['position',gP,3],['normal',gN,3],['aT',gT,3],['aC',gC,3],['aU',gU,2],['aS',gS,4],['aW',gW,1],['aB',gB,1]].forEach(([n,a,s])=>hg.setAttribute(n,new THREE.BufferAttribute(a,s).setUsage(THREE.DynamicDrawUsage)));
hg.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,-2,0),12)}
/* quantité de mousse, d'eau ou de masque à un endroit de la mèche (s.z = avancée de l'étape, 8 zones) */
function ring(s,w,cf){let z=0;if(s.z){const a=cf|0,b=min(7,a+1);z=s.z[a]+(s.z[b]-s.z[a])*(cf-a)}const k=H.pr;
  if(w==='foam')return k==='mousse'?z:k==='rincer'?s.foam*(1-z):s.foam;if(w==='wet')return k==='secher'||k==='brushing'?s.wet*(1-z):s.wet;return k==='masque'?z:k==='rincer2'?(s.ma||0)*(1-z):s.msk?(s.ma||0):0}
const RY=new Float32Array(N*SN),RK=new Float32Array(N).fill(-1),TM=new Float32Array(SN*3);
/* hauteur de chaque point quand les cheveux tombent librement : le balayage reste aligné, même attaché ensuite */
function repos(i){const k=K[i],s=H.st[i],q=s.len+s.curl*.013;if(abs(RK[i]-q)<1e-4)return;RK[i]=q;const c=H.cape,m=H.mode;H.cape=1;H.mode='dos';marche(k,total(k,s)*(1-.22*s.curl),.1,0,0,s.curl,TM);H.cape=c;H.mode=m;for(let j=0;j<SN;j++)RY[i*SN+j]=TM[j*3+1]}
const debutB=(k,s)=>{const L=total(k,s);return max(1,floor(7*(1-.70*min(1,s.len*LMAX/L+.12))))};
const colC={},lin=h=>colC[h]||(colC[h]=LIN(h));
const CA=[...Array(KV)].map((_,q)=>[cos(q/KV*2*PI),sin(q/KV*2*PI)]);
function write(i){
  const k=K[i],s=H.st[i],st=styleOf(k)[0],o=i*SN*3,mk=s.msk?lin(s.msk):null,L=total(k,s);if(s.bal&&st!=='fr')repos(i);
  let hw=(st==='hom'?L<.2?.12:clamp(L/.45,.35,1):1)*(st==='box'?.034:st==='cour'?.055:st==='hom'?.062:st==='afro'?.13:st==='braid'||st==='afr'?.060:st==='meche'?.05:st==='bun'?.066:st==='fr'?.066:.088)*(s.wet?.74:1)*(st==='lache'?1+.30*s.curl:1-.2*s.curl),hh=st==='lache'||st==='fr'||st==='meche'?.028:.04;const cvx=st==='lache'?s.curl:0,dsx=L*(1-.22*cvx)/(SN-1),hel=clamp((cvx-.3)*2.2,0,1);
  for(let j=0;j<SN;j++){
    const w=o+j*3,a=o+max(0,j-1)*3,b=o+min(SN-1,j+1)*3,x=P[w],y=P[w+1],z=P[w+2];
    let tx=P[b]-P[a],ty=P[b+1]-P[a+1],tz=P[b+2]-P[a+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
    let ao=1;const kb=ss(.0,-1.7,y);let nx=x*(1.3-.8*kb),ny=y*(1-kb)*(y<0?.4:1),nz=z+(z<0?-.7:.7)*kb;if(H.mode==='bac'&&y>1){nx=x*.1;ny=0;nz=1}else if(hel>0&&!s.rol){const q=j*dsx,a=q*FQ(cvx)+k.cp+k.vx*.75,h=hel*ss(.3,1.2,q),l0=Math.hypot(nx,ny,nz)||1;ao=1-.78*h*(.5-.5*(nx*cos(a)+nz*sin(a))/l0);nx=nx/l0*(1-.6*h)+cos(a)*h*1.2;ny=ny/l0*(1-.6*h);nz=nz/l0*(1-.6*h)+sin(a)*h*1.2}
    let bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;l=Math.hypot(bx,by,bz);if(l<.05){bx=1;by=0;bz=0;l=1}bx/=l;by/=l;bz/=l;
    const ox=nx,oy=ny,oz=nz,ol=Math.hypot(nx,ny,nz)||1,vm=st==='braid'||st==='afr'||st==='box'||st==='cour'||st==='bun'||s.rol?.15:st==='afro'?.35:.62;nx=by*tz-bz*ty;ny=bz*tx-bx*tz;nz=bx*ty-by*tx;
    const t=j/(SN-1),f=(t<.06?.45+t*9.2:1)*(t>.78?1-(t-.78)*3.6:1),W=hw*f,h=hh*f;
    const cf=t*7,c0=cf|0,c1=min(7,c0+1),ct=cf-c0,CB=s.bal?s.cb:s.c,A0=lin(CB[c0]),A1=lin(CB[c1]);let r=A0.r+(A1.r-A0.r)*ct,g=A0.g+(A1.g-A0.g)*ct,bl=A0.b+(A1.b-A0.b)*ct;
    if(s.bal&&st!=='fr'){const e0=debutB(k,s),q0=max(e0,c0),q1=max(e0,c1),am=(s.c[q0]===s.bal?1:0)*(1-ct)+(s.c[q1]===s.bal?1:0)*ct,Z=max(.5,s.len*LMAX*(1-.22*s.curl)),D=(RY[i*SN+j]+1.0+Z)/Z+(k.r-.5)*.10,m=am*ss(.86,.30,D);if(m>0){const B=lin(s.bal);r+=(B.r-r)*m;g+=(B.g-g)*m;bl+=(B.b-bl)*m}}
    const mq=mk?min(1,ring(s,'msk',cf)):0,wt=ring(s,'wet',cf);if(mq>0){const m=mq*.86;r+=(mk.r-r)*m;g+=(mk.g-g)*m;bl+=(mk.b-bl)*m}
    if(FH)FH.colr(i,j,r,g,bl,wt*(1-mq),mq);
    for(let q=0;q<KV;q++){const v=(i*SN+j)*KV+q,v3=v*3,ca=CA[q][0],sa=CA[q][1];
      gP[v3]=x+bx*ca*W+nx*sa*h;gP[v3+1]=y+by*ca*W+ny*sa*h;gP[v3+2]=z+bz*ca*W+nz*sa*h;
      const mx=(bx*ca*.45+nx*sa)*(1-vm)+ox/ol*vm,my=(by*ca*.45+ny*sa)*(1-vm)+oy/ol*vm,mz=(bz*ca*.45+nz*sa)*(1-vm)+oz/ol*vm,ml=Math.hypot(mx,my,mz)||1;gN[v3]=mx/ml;gN[v3+1]=my/ml;gN[v3+2]=mz/ml;
      gT[v3]=tx;gT[v3+1]=ty;gT[v3+2]=tz;gC[v3]=r;gC[v3+1]=g;gC[v3+2]=bl;gS[v*4+1]=wt*(1-mq);gS[v*4+2]=k.sh*(.8+.2*k.r)*ao;gS[v*4+3]=mq;gW[v]=st==='bun'||st==='fr'||st==='hom'||st==='afro'||st==='cour'||s.rol?0:t*t*L*(st==='braid'||st==='afr'?.5:1)}
  }
  if(FH)FH.row(i,st,L,s);
}
const dirty=i=>{live[i]=2};
function refresh(all,snapNow){avgLen=H.st.reduce((a,s)=>a+s.len,0)/N;for(const k in A)mkcl(k);for(let i=0;i<N;i++){compute(i);live[i]=2}if(snapNow){P.set(Q)}}
function touch(i,now){compute(i);live[i]=2;if(now){const o=i*SN*3;for(let j=0;j<SN*3;j++)P[o+j]=Q[o+j]}}
function tickHair(dt){let any=0;const f=1-exp(-dt*9);for(let i=0;i<N;i++){if(!live[i])continue;any=1;const o=i*SN*3;let m=0;for(let j=0;j<SN*3;j++){const d=Q[o+j]-P[o+j];P[o+j]+=d*f;if(abs(d)>m)m=abs(d)}if(m<.004){for(let j=0;j<SN*3;j++)P[o+j]=Q[o+j];live[i]=0}write(i)}
  if(any){if(FH){hg.attributes.position.needsUpdate=true;FH.envoi()}else for(const n of['position','normal','aT','aC','aS','aW'])hg.attributes[n].needsUpdate=true}return any}
const hairMat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{uT:{value:0},uL:{value:new THREE.Vector3(.4,.75,.6).normalize()},uG:{value:0},uSw:{value:1}},
vertexShader:`attribute vec3 aT,aC;attribute vec2 aU;attribute vec4 aS;attribute float aW,aB;varying vec3 vN,vT,vC,vP;varying vec2 vU;varying vec4 vS;uniform float uT,uSw;
void main(){vec3 p=position;p.x+=sin(uT*1.3+aS.x*2.+p.y*.35)*.012*aW*uSw;p.z+=cos(uT*1.05+aS.x*3.)*.006*aW*uSw;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vT=normalize(mat3(modelMatrix)*aT);vC=aC;vU=aU;vS=aS;vec4 e=viewMatrix*w;gl_Position=projectionMatrix*e;e.z+=aB*.16;vec4 q=projectionMatrix*e;gl_Position.z=q.z/q.w*gl_Position.w;}`,
fragmentShader:`varying vec3 vN,vT,vC,vP;varying vec2 vU;varying vec4 vS;uniform vec3 uL;uniform float uG;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);return mix(h1(i),h1(i+1.),f*f*(3.-2.*f));}
void main(){float a=vU.x*6.2831853,cx=cos(a)*.5+.5,sd=vS.x*91.;
float f1=n1(cx*9.+sd+vU.y*.8),f2=n1(cx*26.+sd*3.+vU.y*2.),st=f1*.55+f2*.45;
if(vU.y>.86&&f2<(vU.y-.86)*5.6)discard;
vec3 V=normalize(cameraPosition-vP),N=normalize(vN);vec3 T=normalize(vT+N*((st-.5)*.16+(vS.x-.5)*.10));
float cream=vS.w,root=smoothstep(0.,.16,vU.y);
vec3 c=vC*mix(.70+.60*st,1.,cream*.8)*mix(.88,vS.z,.6)*smoothstep(.12,.72,vS.z);c=mix(c*c*.9+c*.25,c,.82+.18*root);c*=mix(1.,.40,vS.y);
float nl=dot(N,uL),d=smoothstep(-.35,1.,nl);vec3 H=normalize(uL+V);float th=dot(T,H),sn=sqrt(max(0.,1.-th*th));
float gl=1.+uG*.9+vS.y*1.4;
float s1=pow(sn,mix(160.,90.,uG))*.42*gl,s2=pow(sqrt(max(0.,1.-pow(th+.13,2.))),26.)*.60*gl;
vec3 L2=normalize(vec3(-.75,.45,-.55));float bk=pow(clamp(1.-abs(dot(N,V)),0.,1.),2.2),r2=max(0.,dot(N,L2)*.6+.4);
vec3 lum=mix(vec3(.30,.25,.34),vec3(1.62,1.50,1.36),d);
vec3 col=c*lum;vec3 tint=c/(max(c.r,max(c.g,c.b))+.02);
float vis=smoothstep(.0,.65,d)*(.6+.4*st);
col+=(s1*mix(tint,vec3(1.,.96,.9),.6)+s2*(c*1.3+tint*.10))*vis*(1.-cream*.55);
col+=bk*r2*(c*1.5+tint*.12)*vec3(1.05,.95,1.15);
gl_FragColor=vec4(col,1.);}`});
const hair=new THREE.Mesh(hg,hairMat);hair.castShadow=true;hair.frustumCulled=false;
