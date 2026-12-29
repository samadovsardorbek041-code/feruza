/* 3D sahna: Yer -> Oy -> yurak -> galaktika -> Firuza sayyorasi. three.js r147 */
window.Sahna=function(cv,tinch){
const T=THREE,mob=Math.min(innerWidth,innerHeight)<600,hq=location.hash==='#hq',QADAM=40;
const R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
let dpr=Math.min(devicePixelRatio||1,mob?1.75:2);
R.setClearColor(0x010406);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,400);
const clock={value:0},V=(x,y,z)=>new T.Vector3(x,y,z),U=v=>({value:v});

const NOISE=`
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*ns(p);p=p*2.03+vec3(7.1,3.3,5.7);a*=.5;}return s;}
vec3 dir(vec2 u){float f=u.x*6.2831853,t=(1.-u.y)*3.14159265;return vec3(-cos(f)*sin(t),cos(t),sin(f)*sin(t));}`;

/* murakkab shovqinni bir marta teksturaga chizib olamiz: telefonda ham tez ishlaydi */
function pishir(w,h,frag){
 const rt=new T.WebGLRenderTarget(w,h,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,wrapS:T.RepeatWrapping});
 const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+NOISE+frag}));
 const s=new T.Scene();s.add(m);m.frustumCulled=false;R.setRenderTarget(rt);R.render(s,new T.Camera());R.setRenderTarget(null);rt.texture.anisotropy=8;return rt.texture}

/* ---- tumanlik ---- */
const osmonTex=pishir(2048,1024,`void main(){vec3 d=dir(u);vec3 q=vec3(fbm(d*1.6),fbm(d*1.6+9.),fbm(d*1.6+21.));
 float a=fbm(d*2.2+q*2.4),b=fbm(d*2.8-q*2.+40.),c=fbm(d*5.+q*3.+70.);
 gl_FragColor=vec4(smoothstep(.42,.86,a),smoothstep(.46,.88,b),smoothstep(.3,.7,c),1.);}`);
const osU={t:U(osmonTex),A:U(new T.Color()),B:U(new T.Color()),k:U(1)};
const osmon=new T.Mesh(new T.SphereGeometry(180,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:osU,
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D t;uniform vec3 A,B;uniform float k;varying vec2 u;void main(){vec3 n=texture2D(t,u).rgb;
 vec3 c=vec3(.005,.013,.019)+1.55*A*n.r*n.r*(.35+.65*n.b)+1.55*B*n.g*n.g*(.3+.7*n.b)+(A+B)*n.r*n.g*.6;gl_FragColor=vec4(c*k,1.);}`}));
osmon.renderOrder=-10;sc.add(osmon);
const TUS=[[[.02,.12,.15],[.05,.05,.1]],[[.03,.16,.19],[.08,.07,.12]],[[.04,.2,.23],[.3,.07,.13]],[[.09,.13,.2],[.4,.13,.14]],[[.04,.32,.32],[.42,.08,.19]]];

/* ---- yulduzlar: uchganda chiziqqa aylanadi ---- */
const stU={y:U(0),v:U(0),px:U(1),T:clock};
const ST=`uniform float y,v,px,T;attribute vec3 c;attribute float e,z;varying vec3 vc;
 vec3 joy(){vec3 p=position;p.y=mod(p.y-y,64.)-32.;return p;}`;
{const N=mob?1700:3000,pos=[],col=[],z=[],lp=[],lc=[],le=[],lz=[];
 const pal=[[1,.97,.92],[.72,.88,1],[1,.8,.62],[.6,1,.95]];
 for(let i=0;i<N;i++){const p=[(Math.random()-.5)*130,Math.random()*64,-8-Math.random()*72],c=pal[Math.random()<.6?0:1+Math.random()*3|0],s=.5+Math.random()**6*3.4;
  pos.push(...p);col.push(...c);z.push(s);if(i%2){lp.push(...p,...p);lc.push(...c,...c);le.push(0,1);lz.push(s,s)}}
 const mk=(P,C,Z,E)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('c',new T.Float32BufferAttribute(C,3));g.setAttribute('z',new T.Float32BufferAttribute(Z,1));g.setAttribute('e',new T.Float32BufferAttribute(E,1));return g};
 const o={uniforms:stU,transparent:true,depthWrite:false,blending:T.AdditiveBlending};
 var yul=new T.Points(mk(pos,col,z,z.map(()=>0)),new T.ShaderMaterial({...o,vertexShader:ST+`void main(){vec3 p=joy();vc=c*(.55+.45*sin(T*(.6+fract(z*7.)*1.8)+z*90.))*min(1.,.35+z*.4);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=(1.1+z*1.5)*px;}`,
  fragmentShader:'varying vec3 vc;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*5.)-.007;gl_FragColor=vec4(vc*max(a,0.),1.);}'}));
 var izi=new T.LineSegments(mk(lp,lc,lz,le),new T.ShaderMaterial({...o,vertexShader:ST+`void main(){vec3 p=joy();p.y+=e*v*5.;vc=c*(1.-e)*min(1.,abs(v)*.9)*.75;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:'varying vec3 vc;void main(){gl_FragColor=vec4(vc,1.);}'}));
 yul.frustumCulled=izi.frustumCulled=false;yul.renderOrder=izi.renderOrder=-5;sc.add(yul,izi)}

/* ---- atmosfera qobig'i ---- */
const SV='varying vec3 N,W;varying vec2 u;void main(){u=uv;N=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
function havo(r,k,rang,sun,kuch,asos){const m=new T.Mesh(new T.SphereGeometry(r*k,96,64),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 uniforms:{c:U(new T.Color(...rang)),S:U(sun),a:U(kuch),q:U(asos),lim:U(Math.sqrt(1-1/(k*k)))},vertexShader:SV,
 fragmentShader:'uniform vec3 c,S;uniform float a,q,lim;varying vec3 N,W;varying vec2 u;void main(){vec3 E=normalize(cameraPosition-W);float d=clamp(-dot(N,E)/lim,0.,1.);float s=smoothstep(-.35,.7,dot(N,S));gl_FragColor=vec4(c*pow(d,3.2)*a*(s+q),1.);}'}));return m}

/* ---- YER ---- */
const bosh=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);bosh.needsUpdate=true;
const quyosh=V(.82,.13,-.56).normalize();
const yerU={d:U(bosh),n:U(bosh),b:U(bosh),S:U(quyosh),T:clock};
const yerG=new T.Group(),yer=new T.Mesh(new T.SphereGeometry(14,160,100),new T.ShaderMaterial({uniforms:yerU,vertexShader:SV,fragmentShader:`
 uniform sampler2D d,n,b;uniform vec3 S;uniform float T;varying vec3 N,W;varying vec2 u;void main(){vec3 E=normalize(cameraPosition-W);float s=dot(N,S),k=smoothstep(-.1,.3,s);
 vec3 D=texture2D(d,u).rgb,Q=texture2D(n,u).rgb;float c=texture2D(b,u+vec2(T*.0006,0.)).r;
 float ch=max(0.,max(Q.r,Q.g)-.16);
 vec3 o=D*k*.85+(D*vec3(.03,.07,.1)+vec3(1.,.72,.42)*pow(ch*1.5,1.35)*2.1)*(1.-k);
 o=mix(o,vec3(.95,.97,1.)*k+vec3(.018,.04,.055),c*.62);
 o+=vec3(1.,.42,.2)*exp(-pow((s-.03)*9.,2.))*.16;
 float f=pow(1.-max(dot(N,E),0.),3.4);o+=vec3(.2,.68,.85)*f*(k*1.5+.32);gl_FragColor=vec4(o,1.);}`}));
yerG.add(yer,havo(14,1.05,[.22,.7,.9],quyosh,1.25,.28));sc.add(yerG);
/* Qarshi (38.86, 65.79) tepaga va kameraga qarab turadi */
const ll=(la,lo)=>{const f=(lo+180)*Math.PI/180,t=(90-la)*Math.PI/180;return V(-Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f))};
const e0=64*Math.PI/180,nishon=V(0,Math.sin(e0),Math.cos(e0));
{const q=ll(38.86,65.79),nq=V(0,1,0).addScaledVector(q,-q.y).normalize(),nt=V(0,Math.cos(e0),-Math.sin(e0));
 const A=new T.Matrix4().makeBasis(nq.clone().cross(q),nq,q),B=new T.Matrix4().makeBasis(nt.clone().cross(nishon),nt,nishon);
 yer.quaternion.setFromRotationMatrix(B.multiply(A.transpose()))}
const nurU={T:clock,a:U(1)};
const nur=new T.Mesh(new T.PlaneGeometry(.5,5.4).translate(0,2.7,0),new T.ShaderMaterial({uniforms:nurU,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float T,a;varying vec2 u;void main(){float x=abs(u.x-.5)*2.;float g=exp(-x*x*60.)+.22*exp(-x*x*6.);float p=.75+.25*sin(u.y*22.-T*3.);gl_FragColor=vec4(vec3(.3,1.,.92)*g*pow(1.-u.y,1.8)*p*a,1.);}'}));
nur.position.copy(nishon).multiplyScalar(14);yerG.add(nur);

/* yorug'lik dog'i */
const dogT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.12,'rgba(255,255,255,.6)');g.addColorStop(.4,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const dog=(c,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:dogT,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.scale.setScalar(s);return m};
const pin=dog(0x4dffe9,1.5);pin.position.copy(nishon).multiplyScalar(14.06);yerG.add(pin);
const tong=dog(0xffb27a,17),tong2=dog(0xffffff,5);sc.add(tong,tong2);

/* ---- OY ---- */
const oyU={t:U(bosh),n:U(bosh),S:U(V(-.75,.42,.5).normalize())};
const oy=new T.Mesh(new T.SphereGeometry(1,128,80),new T.ShaderMaterial({uniforms:oyU,vertexShader:`varying vec3 N,W,A,B;varying vec2 u;void main(){u=uv;mat3 m=mat3(modelMatrix);N=normalize(m*normal);A=normalize(m*vec3(normal.z,0.,-normal.x)+1e-5);B=cross(N,A);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform sampler2D t,n;uniform vec3 S;varying vec3 N,W,A,B;varying vec2 u;void main(){vec3 q=texture2D(n,u).xyz*2.-1.;vec3 M=normalize(N*q.z+(A*q.x+B*q.y)*1.5);
 float g=dot(N,S),l=max(dot(M,S),0.)*smoothstep(-.12,.12,g);vec3 c=pow(texture2D(t,u).rgb,vec3(1.25))*1.12;vec3 E=normalize(cameraPosition-W);
 vec3 o=c*l*vec3(1.08,1.,.9)+c*vec3(.012,.04,.05)+vec3(.15,.6,.6)*pow(1.-max(dot(N,E),0.),4.)*.12;gl_FragColor=vec4(o,1.);}`}));sc.add(oy);

/* ---- FIRUZA SAYYORASI: haqiqiy firuza toshi naqshi ---- */
const toshT=pishir(mob?2048:4096,mob?1024:2048,`
 vec2 vor(vec3 x){vec3 p=floor(x),f=fract(x);float a=8.,b=8.;for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(float(i),float(j),float(k)),r=g+h3(p+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
 void main(){vec3 d=dir(u);vec3 w=vec3(fbm(d*3.),fbm(d*3.+11.),fbm(d*3.+23.))-.5;
 vec2 v=vor(d*2.3+w*1.5+4.),s=vor(d*6.5+w*3.);float m=fbm(d*4.+30.),f=fbm(d*15.);
 float e=smoothstep(.012+.13*smoothstep(.42,.7,m),0.,v.y-v.x-.015*f),k=smoothstep(.07,0.,s.y-s.x)*smoothstep(.46,.62,fbm(d*2.6+60.));
 float t=clamp(max(e,k*.8),0.,1.);
 vec3 c=mix(vec3(.015,.36,.42),vec3(.14,.78,.74),smoothstep(.28,.7,fbm(d*2.2+w*2.)));c=mix(c,vec3(.55,.95,.86),smoothstep(.58,.8,fbm(d*5.+w*3.+80.))*.6);c*=.82+.36*f;
 vec3 q=mix(vec3(.09,.035,.03),vec3(.3,.13,.07),f);q=mix(q,vec3(1.,.68,.32),smoothstep(.56,.66,fbm(d*24.+5.)));
 gl_FragColor=vec4(mix(c,q,t),1.-t*.85);}`);
const say=V(-.62,.55,.56).normalize(),toshU={t:U(toshT),S:U(say)};
const sayG=new T.Group(),tosh=new T.Mesh(new T.SphereGeometry(1,128,80),new T.ShaderMaterial({uniforms:toshU,vertexShader:oy.material.vertexShader,
 fragmentShader:`uniform sampler2D t;uniform vec3 S;varying vec3 N,W,A,B;varying vec2 u;void main(){vec4 c=texture2D(t,u);vec2 h=vec2(.0009,.0018);
 float x=texture2D(t,u+vec2(h.x,0.)).a-c.a,y=texture2D(t,u+vec2(0.,h.y)).a-c.a;vec3 M=normalize(N-(A*x+B*y)*.55);vec3 E=normalize(cameraPosition-W),H=normalize(E+S);
 float g=dot(N,S),l=max(dot(M,S)*.92+.08,0.)*smoothstep(-.2,.25,g);float sp=pow(max(dot(M,H),0.),90.)*c.a*.75+pow(max(dot(M,H),0.),12.)*.1;
 float f=pow(1.-max(dot(N,E),0.),3.);vec3 o=c.rgb*l*.98+c.rgb*vec3(.09,.03,.06)+vec3(1.,.96,.9)*sp*smoothstep(0.,.2,g)+vec3(.25,1.,.92)*f*(.14+.42*smoothstep(-.3,.6,g))+vec3(1.,.25,.4)*f*.32*smoothstep(.2,-.7,g);gl_FragColor=vec4(o,1.);}`}));
sayG.add(tosh,havo(1,1.2,[.2,.95,.88],say,.48,.12));sc.add(sayG);

/* ---- ZARRALAR: chang -> yurak -> galaktika -> halqa -> katta yurak ---- */
const N=mob?16000:30000,P={d:[],h:[],g:[],r:[],q:[],i:[]};
for(let i=0;i<N;i++){
 P.d.push((Math.random()-.5)*34,(Math.random()-.5)*20,(Math.random()-.5)*16-3);
 let t;do{t=Math.random()*6.2832;const c=Math.cos(t),a=3*Math.sin(t)**2*c,b=(-13*Math.sin(t)+10*Math.sin(2*t)+6*Math.sin(3*t)+4*Math.sin(4*t))/16;if(Math.hypot(a,b)>Math.random()*1.5)break}while(1);const s=Math.random()<.42?.9+Math.random()*.1:Math.sqrt(Math.random()),hx=16*Math.sin(t)**3/16,hy=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16;
 const zz=(Math.random()<.5?-1:1)*Math.sqrt(Math.max(0,1-s*s))*(.36+Math.random()*.12)+(Math.random()-.5)*.05;
 P.h.push(hx*s,hy*s+.1,zz);P.i.push(Math.min(5,(((t-Math.PI+6.2832)%6.2832)/6.2832*6)|0));
 const a=Math.random()**.62,arm=(i%4<3?i%2:Math.random()*2)*Math.PI,th=a*8.6+arm,G=()=>(Math.random()+Math.random()+Math.random()-1.5),w=(.03+a*.13);
 P.g.push(Math.cos(th)*a+G()*w,G()*(.05*(1-a)+.012)+G()*Math.exp(-a*9)*.12,Math.sin(th)*a+G()*w);
 let rr=1.5+Math.random()*1.05;if(rr>1.97&&rr<2.07)rr+=.13;const ra=Math.random()*6.2832;P.r.push(rr,ra,(Math.random()-.5)*.018);
 P.q.push(Math.random(),Math.random(),Math.random(),Math.random())}
const zg=new T.BufferGeometry();zg.setAttribute('position',new T.Float32BufferAttribute(P.d,3));
[['h',3],['g',3],['r',3],['q',4],['i',1]].forEach(([k,n])=>zg.setAttribute(k,new T.Float32BufferAttribute(P[k],n)));
const zU={T:clock,s:U(0),px:U(1),H:U([0,0,0,0,0,0]),F:U(0),bt:U(0),ph:U(V()),pg:U(V()),pr:U(V()),k:U(V(1,1,1)),mg:U(new T.Matrix3()),mr:U(new T.Matrix3())};
const zar=new T.Points(zg,new T.ShaderMaterial({uniforms:zU,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`
 uniform float T,s,px,F,bt;uniform float H[6];uniform vec3 ph,pg,pr,k;uniform mat3 mg,mr;attribute vec3 h,g,r;attribute vec4 q;attribute float i;varying vec3 vc;
 float eo(float x){return x*x*(3.-2.*x);}
 mat2 rot(float a){float c=cos(a),n=sin(a);return mat2(c,-n,n,c);}
 void main(){float hh=i<.5?H[0]:i<1.5?H[1]:i<2.5?H[2]:i<3.5?H[3]:i<4.5?H[4]:H[5];
 float wh=eo(clamp(hh*1.7-q.x*.7,0.,1.)),wg=eo(clamp((s-2.12)*1.9-q.y*.65,0.,1.)),wr=eo(clamp((s-3.12)*1.9-q.z*.65,0.,1.)),wf=eo(clamp(F*1.7-q.w*.7,0.,1.));
 vec3 d=position+vec3(sin(T*.13+q.x*40.),cos(T*.11+q.y*40.),sin(T*.09+q.z*40.))*1.3;
 float b=1.+bt*.075;vec3 hp=h;hp.xz=rot(sin(T*.35)*.38)*hp.xz;vec3 he=ph+hp*k.x*b+(q.xyz-.5)*.12;
 vec3 gp=g;float gr=length(g.xz);gp.xz=rot(T*(.05+.05/(gr+.25)))*gp.xz;vec3 ga=pg+mg*gp*k.y;
 float an=r.y+T*.34/(r.x*sqrt(r.x));vec3 ri=pr+mr*vec3(cos(an)*r.x,r.z,sin(an)*r.x)*k.z;
 vec3 fi=pr+vec3(0.,0.,-1.2*k.z)+h*k.z*2.1*b;
 vec3 p=mix(d,he,wh);p=mix(p,ga,wg);p=mix(p,mix(ri,fi,wf),wr);
 float o=(wh*(1.-wh)+wg*(1.-wg)+wr*(1.-wr)+wf*(1.-wf))*4.;p+=o*vec3(sin(q.x*50.+p.y*.7+T),cos(q.y*50.+p.x*.7),sin(q.z*50.+p.x))*1.1;
 vec3 cd=mix(vec3(.35,.8,.85),vec3(1.,.6,.6),q.x)*.3;
 vec3 ch=mix(vec3(1.,.13,.25),vec3(1.,.55,.5),q.y*q.y)*(.75+.6*q.z);
 vec3 cg=mix(vec3(1.,.8,.55),mix(vec3(.25,.7,.95),vec3(1.,.3,.5),step(.72,q.x)),smoothstep(.08,.5,gr))*(.95-.45*gr);
 vec3 cr=mix(vec3(.25,.85,.8),vec3(1.,.82,.62),smoothstep(.35,.75,fract(r.x*3.1)))*(.35+.55*q.z);
 vc=mix(cd,ch,wh);vc=mix(vc,cg*1.25,wg);vc=mix(vc,mix(cr,ch*1.7,wf),wr);
 float sp=step(.988,q.w)*(.5+.5*sin(T*3.+q.x*60.));vc*=1.+sp*2.2;vc*=smoothstep(1.15,1.8,s);
 vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((1.1+q.z*1.5+sp*3.2)*px*20./max(-m.z,1.),1.,16.*px);}`,
 fragmentShader:'varying vec3 vc;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vc*max(exp(-d*d*3.6)-.027,0.),1.);}'}));
zar.frustumCulled=false;sc.add(zar);
const yadro=dog(0xffc08a,1);sc.add(yadro);

/* ---- uchar yulduzlar ---- */
const met=[];{const g=new T.PlaneGeometry(1,1).translate(-.5,0,0);for(let i=0;i<26;i++){const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{a:U(0)},transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float a;varying vec2 u;void main(){float y=abs(u.y-.5)*2.;float w=mix(.05,.8,u.x);float g=smoothstep(w,0.,y)*pow(u.x,2.6)*smoothstep(1.,.97,u.x);gl_FragColor=vec4(mix(vec3(.2,.9,.9),vec3(1.),pow(u.x,8.))*g*a,1.);}'}));m.visible=false;m.t=9;m.rotation.z=-2.15;sc.add(m);met.push(m)}}
function uchir(k,oraliq=.16){if(tinch)return;let n=0;for(const m of met){if(n>=k)break;if(m.t<1.4)continue;m.t=-n*oraliq*(.6+Math.random()*.8);m.v=15+Math.random()*13;m.x0=(Math.random()*1.5-.25)*yarim*2;m.y0=9+Math.random()*4;m.z0=-2-Math.random()*8;m.scale.set(4+Math.random()*4,.1+Math.random()*.07,1);n++}}

/* ---- keyingi ishlov: porlash, vinetka, donadorlik ---- */
let comp,bloom,fin;
const boshla=()=>{const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:R.capabilities.isWebGL2?4:0});comp=new T.EffectComposer(R,rt);comp.addPass(new T.RenderPass(sc,cam));
 bloom=new T.UnrealBloomPass(new T.Vector2(4,4),.55,.75,.46);comp.addPass(bloom);
 fin=new T.ShaderPass({uniforms:{tDiffuse:U(null),T:U(0),k:U(1)},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse;uniform float T,k;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;c=c/(1.+max(c-.75,0.)*.55);vec2 q=u-.5;c*=k*(1.-dot(q,q)*.75);c+=(h(u*913.+T)-.5)*.022;gl_FragColor=vec4(c,1.);}'});comp.addPass(fin)};
boshla();

/* ---- moslashuv ---- */
let W=1,H=1,yarim=8,keng=true;const oq={};
function olcham(){W=innerWidth;H=innerHeight;keng=W/H>1.05;cam.aspect=W/H;cam.updateProjectionMatrix();yarim=8.28*W/H;
 R.setPixelRatio(dpr);R.setSize(W,H,false);comp.setPixelRatio(dpr);comp.setSize(W,H);stU.px.value=zU.px.value=dpr;
 yerG.position.set(0,-16.4,-6);{const al=Math.min(.72,Math.asin(Math.min(.9,yarim*.72/14))),r=27.5*Math.PI/180,u=.846*Math.cos(al)*Math.sin(r)-.533*Math.cos(r),z=-.533*Math.cos(al)*Math.sin(r)-.846*Math.cos(r);tong.position.set(Math.sin(al)*Math.sin(r)*44,u*44,20+z*44);tong2.position.copy(tong.position)}
 const o=keng?Math.min(yarim*.46,6.6):0;
 oy.position.set(o,QADAM+(keng?0:3),0);oy.scale.setScalar(keng?5.1:Math.min(3.3,yarim*.8));
 zU.ph.value.set(0,keng?2.9:3.1,0);zU.k.value.x=keng?3.7:Math.min(3.4,yarim*.74);
 zU.pg.value.set(keng?o*.75:0,keng?.4:3.2,-3);zU.k.value.y=keng?8.6:yarim*1.3;
 sayG.position.set(o,4*QADAM+(keng?.2:3.1),0);const r=keng?3.5:Math.min(2.25,yarim*.5);sayG.scale.setScalar(r);zU.k.value.z=r;
 zU.mg.value.setFromMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(keng?.72:.8,0,-.36,'ZXY')));
 zU.mr.value.setFromMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(.33,0,-.38,'ZXY')))}

/* ---- kadr ---- */
let S=0,vel=0,mx=0,my=0,tx=0,ty=0,L=0,oldin=0,sek=0,kadr=0,past=0;
const yoq=[0,0,0,0,0,0],holat={S:0,maqsad:0,xat:false,final:false};
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5});
const lp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
function kadrChiz(ms){
 const dt=Math.min(.1,(ms-oldin)/1000||.016),asl=ms-oldin;oldin=ms;if(!tinch)clock.value+=dt;const t=clock.value;
 const S0=S;S=tinch?holat.maqsad:lp(S,holat.maqsad,4.2,dt);holat.S=S;vel=tinch?0:lp(vel,(S-S0)/dt,8,dt);
 mx=lp(mx,tx,2.5,dt);my=lp(my,ty,2.5,dt);L=lp(L,holat.xat?1:0,2.4,dt);zU.F.value=lp(zU.F.value,holat.final?1:0,1.1,dt);
 yoq.forEach((v,i)=>zU.H.value[i]=lp(zU.H.value[i],v,1.5,dt));
 const bf=(t*1.05)%1;zU.bt.value=Math.exp(-(((bf-.12)*11)**2))+.6*Math.exp(-(((bf-.36)*11)**2));
 const y=S*QADAM;cam.position.set(mx*1.6+Math.sin(t*.2)*.18,y-my*1.1+Math.cos(t*.17)*.14,20-L*5.5);cam.rotation.set(my*.035,mx*-.05,-vel*.012);
 osmon.position.copy(cam.position);osmon.rotation.set(S*.55,1.1+S*.35+t*.003,.3);
 const i=Math.min(3,S|0),f=S-i;['A','B'].forEach((k,j)=>osU[k].value.setRGB(...TUS[i][j].map((v,m)=>v+(TUS[i+1][j][m]-v)*f)));
 yul.position.y=izi.position.y=y;stU.y.value=y;stU.v.value=vel;
 yerG.visible=tong.visible=tong2.visible=S<1;tong.material.opacity=tong2.material.opacity=Math.max(0,1-S*2);pin.scale.setScalar(1.3+.35*Math.sin(t*2.6));
 oy.visible=Math.abs(S-1)<.8;oy.rotation.set(.12,-1.35+t*.012+S*.35,.08);
 sayG.visible=S>3.2;tosh.rotation.set(.2,t*.07+S,.25);
 zar.visible=S>1.1;zar.position.y=y;zU.s.value=S;zU.pr.value.set(sayG.position.x,sayG.position.y-y,0);
 const g=Math.max(0,1-Math.abs(S-3)*2.4);yadro.visible=g>0;yadro.material.opacity=g*.75;yadro.scale.setScalar(zU.k.value.y*.62);yadro.position.set(zU.pg.value.x,y+zU.pg.value.y,-3);
 for(const m of met){if(m.t>1.4){m.visible=false;continue}m.t+=dt;m.visible=m.t>0;if(m.t>0){const c=Math.cos(m.rotation.z),s=Math.sin(m.rotation.z);m.position.set(m.x0+c*m.v*m.t+3,y+m.y0+s*m.v*m.t,m.z0);m.material.uniforms.a.value=Math.min(1,m.t*5)*Math.min(1,(1.4-m.t)*2.5)}}
 fin.uniforms.T.value=t%10;fin.uniforms.k.value=1-L*.35;
 comp.render();holat.kadr&&holat.kadr(S,L);
 if(!hq&&asl<200){sek+=asl;if(++kadr===45){if(sek/45>23&&past<4){past++;if(past<4){dpr=Math.max(.8,dpr*.78)}else bloom.enabled=false;olcham()}sek=kadr=0}}
 requestAnimationFrame(kadrChiz)}

/* ekrandagi nuqta: Qarshi yozuvi uchun */
const pv=V();holat.qarshi=()=>{pin.getWorldPosition(pv).project(cam);return[(pv.x*.5+.5)*W,(-pv.y*.5+.5)*H]};
holat.yoq=i=>yoq[i]=1;holat.uchir=uchir;

async function rasm(nom,cb){const r=await fetch(nom);if(!r.ok)throw 0;const o=r.body.getReader(),b=[];for(;;){const{done,value}=await o.read();if(done)break;b.push(value);cb(value.length)}
 const im=new Image();im.src=URL.createObjectURL(new Blob(b,{type:'image/jpeg'}));await im.decode();const x=new T.Texture(im);x.wrapS=T.RepeatWrapping;x.anisotropy=8;x.needsUpdate=true;return x}
holat.yukla=async(cb)=>{const F=[['tun.jpg',yerU.n],['kun.jpg',yerU.d],['bulut.jpg',yerU.b],['oy.jpg',oyU.t],['relef.jpg',oyU.n]];let j=0;
 await Promise.allSettled(F.map(([n,u])=>rasm(n,k=>cb(j+=k)).then(x=>u.value=x)))};
addEventListener('resize',olcham);olcham();
holat.boshla=()=>requestAnimationFrame(ms=>{oldin=ms;kadrChiz(ms)});
return holat};
