/* Oravond: one piece of liquid metal that turns into whatever is needed. Metal(canvas, options) */
window.Metal=(cv,o)=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return null;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 R,O,H;uniform float T,K,Z,W,D,G;uniform int A,B;uniform vec3 C,Y;uniform mat3 M;uniform sampler2D t2,t3,t4,t5;
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float wv(vec3 p){return sin(p.x*2.3+T*1.1)*sin(p.y*2.7-T*.9)*sin(p.z*2.1+T*.7);}
float sh(vec3 p,int s){
 if(s==0){vec3 q=p/vec3(1.18,.82,.86);return (length(q)-1.)*.8+wv(p*1.2)*.05+sin(p.x*5.)*sin(p.y*6.+1.)*.012*(1.-W);}
 if(s==1){float r=length(p.xy)-.93;return length(vec2(r,p.z))-.31+wv(p*1.15)*.05;}
 if(s==2)return bx(p,vec3(1.5,.96,.055),.05);
 if(s==3){vec2 c=vec2(clamp(floor(p.x/1.01+.5),-1.,1.),p.y>0.?.5:-.5);vec3 q=p;q.xy-=c*vec2(1.01,.965);q.z-=sin(T*1.1+c.x*1.9+c.y*3.)*.11;return bx(q,vec3(.475,.455,.075),.05);}
 if(s==4)return bx(p,vec3(.535,1.14,.07),.065);
 if(s==5)return bx(p,vec3(.665,1.17,.05),.045);
 float r=length(p.xy)-1.02;float d=length(vec2(r,p.z))-.075;float an=atan(p.y,p.x)-T*.55;float n=9.;float a=mod(an+3.14159/n,6.28318/n)-3.14159/n;float rr=length(p.xy);vec3 q=vec3(rr*cos(a)-1.02,rr*sin(a),p.z);return sm(d,length(q)-.2,.12);}
float md(vec3 p){vec3 q=M*(p-vec3(O,0.))/Z;float a=sh(q,A),d=a;if(K>.001){float b=sh(q,B),u=K*(1.-K)*4.;d=mix(a,b,K)-u*.10+wv(q*1.6)*u*.16;}
 return d*Z;}
vec3 orb(){float a=T*.45;return vec3(O,0.)+Z*vec3(1.12+.1*cos(a),1.08+.08*sin(a*1.3),.35+.25*sin(a));}
float map(vec3 p){float d=md(p);if(G>.01)d=sm(d,length(p-vec3(H,.35))-.24*G*Z,.42*Z);return d;}
vec3 env(vec3 d){float y=d.y*.5+.5;vec3 c=mix(C*.42+.015,vec3(.62,.66,.72),smoothstep(.25,1.,y));
 float b=smoothstep(.30,.42,d.y)*smoothstep(.86,.74,d.y)*smoothstep(.75,.62,abs(d.x+.12));c+=vec3(1.15)*b;
 float s=smoothstep(.72,.80,d.x)*smoothstep(-.55,-.35,d.y)*smoothstep(.65,.45,d.y);c+=vec3(.85,.93,1.1)*s;
 float l=smoothstep(.80,.88,-d.x)*smoothstep(-.7,-.5,d.y)*smoothstep(.4,.2,d.y);c+=vec3(1.1,1.02,.9)*l*.8;
 c*=1.-.72*smoothstep(.16,.0,abs(d.y+.08+.05*sin(d.x*4.)));c+=C*.55*smoothstep(-.1,-.9,d.y);return c;}
vec3 scr(vec3 q,int s,out float m){m=0.;vec2 h=s==2?vec2(1.5,.96):s==3?vec2(1.485,.9375):s==4?vec2(.535,1.14):vec2(.665,1.17);if(s<2||s>5)return vec3(0.);float e=s==3?.0:.035;vec2 u=q.xy/(h-e)*.5+.5;vec2 k=abs(q.xy)-(h-e)+.06;float r=length(max(k,0.))-.06;m=q.z>-.12?smoothstep(.006,-.006,r):0.;u=clamp(u,.002,.998);
 if(s==2)return texture2D(t2,u).rgb;if(s==3)return texture2D(t3,u).rgb;if(s==4)return texture2D(t4,u).rgb;return texture2D(t5,u).rgb;}
void main(){vec2 v=(gl_FragCoord.xy*2.-R)/R.y;vec3 ro=vec3(0.,0.,6.),rd=normalize(vec3(v*.5,-1.55)); // object plane is 3.87 tall
 vec2 w=v*1.935;vec2 oc=w-O;float g=length(oc)/Z;vec3 col=C*(1.+.34*(1.-.86*dot(C,vec3(.3,.6,.1)))*exp(-g*g*.35))+.035*exp(-g*g*.5);
 float f=smoothstep(-.4,-1.,(w.y-O.y)/(Z*1.6))*0.;col=mix(col,col*.6,f);
 float shd=exp(-pow(oc.x/(Z*1.25),2.)-pow((oc.y+Z*1.62)/(Z*.16),2.)*1.);col*=1.-.42*shd;
 float t=3.6,mn=1e3;bool hit=false;if(g<2.9||G>.01){for(int i=0;i<64;i++){float d=map(ro+rd*t);mn=min(mn,d/t);if(d<.0016*t){hit=true;break;}t+=d*.82;if(t>9.)break;}}
 vec3 ob=orb();float px=1.6/R.y;
 if(hit||mn<px*1.2){vec3 p=ro+rd*t;vec2 e=vec2(.0022,-.0022);vec3 n=normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));
  vec3 r=reflect(rd,n);float fr=pow(1.-max(dot(-rd,n),0.),4.);vec3 ch=vec3(env(normalize(r+vec3(.035,.0,0.))).r,env(r).g,env(normalize(r-vec3(.035,.02,0.))).b);
  ch=ch*mix(vec3(.82,.85,.90),vec3(1.),fr)+fr*.22;float yo=length(p-ob);ch+=Y*.35*smoothstep(1.2*Z,.2*Z,yo)*max(dot(n,normalize(ob-p)),0.);
  float l=max(dot(n,normalize(vec3(-.5,.8,.6))),0.);vec3 st=vec3(.30,.31,.31)*(.30+.85*l)+.03*sin(p.x*31.)*sin(p.y*37.+p.x*9.)*sin(p.z*29.);vec3 c=mix(st,ch,W);
  vec3 q=M*(p-vec3(O,0.))/Z,nq=M*n;float m;vec3 s;float ff=smoothstep(.75,.95,nq.z);
  s=scr(q,A,m);float wa=m*ff*(1.-smoothstep(0.,.3,K));c=mix(c,s+env(r)*.05+fr*.2,wa);if(K>.6){s=scr(q,B,m);c=mix(c,s+env(r)*.05+fr*.2,m*ff*smoothstep(.72,1.,K));}
  float al=hit?1.:smoothstep(px*1.2,0.,mn);col=mix(col,c,al);}
 // the yellow dot
 vec3 oo=ro-ob;float rad=.27*Z*D;float b=dot(oo,rd),cc=dot(oo,oo)-rad*rad,h=b*b-cc;float aa=smoothstep(-.004,.004,h);if(D>.01&&aa>0.){float tt=-b-sqrt(max(h,0.));if(!hit||tt<t){vec3 p=ro+rd*tt,n=normalize(p-ob),r=reflect(rd,n);float fr=pow(1.-max(dot(-rd,n),0.),3.);vec3 c=Y*(.52+.6*max(dot(n,normalize(vec3(-.4,.8,.6))),0.));vec3 en=env(r);c+=en*en*.22+fr*.25;col=mix(col,c,aa);}}
 col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(col,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
let p;try{p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p)}catch(e){console.warn('metal',e);return null}
gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
const U={};for(const n of['R','O','H','T','K','Z','W','D','G','A','B','C','Y','M','t2','t3','t4','t5'])U[n]=gl.getUniformLocation(p,n);
// screens: a small drawing board each, so pictures can slide and videos can play
const root=o.root||'',im=s=>{const i=new Image;i.src=root+'img/'+s+'.webp';return i};
const SC={2:{w:1024,h:656,l:['lowveld-desk','packery-desk','valencia-desk','kitchen-desk']},3:{w:1024,h:646,l:[]},4:{w:420,h:895,l:['kitchen-phone','lowveld-phone','valencia-phone','packery-phone']},5:{w:420,h:739,l:['ad-bunny'],v:'ad-bunny-clip'}};
Object.entries(SC).forEach(([k,s],i)=>{s.k=+k;s.c=document.createElement('canvas');s.c.width=s.w;s.c.height=s.h;s.x=s.c.getContext('2d');s.x.fillStyle='#16181c';s.x.fillRect(0,0,s.w,s.h);s.t=gl.createTexture();s.u=i;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,s.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s.c);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.uniform1i(U['t'+k],i);s.last=-1});
const load=s=>{if(s.im)return;s.im=s.l.map(im);if(s.v&&!calm){const v=s.vd=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=root+'img/'+s.v+'.mp4';v.style.cssText='position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none;left:0;top:0';cv.parentNode.append(v)}};
const put=(s,i,dx,dy)=>{if(!i||!(i.naturalWidth||i.videoWidth))return false;const iw=i.naturalWidth||i.videoWidth,ih=i.naturalHeight||i.videoHeight,z=Math.max(s.w/iw,s.h/ih);s.x.drawImage(i,dx+(s.w-iw*z)/2,dy,iw*z,ih*z);return true};
// the bespoke app: six parts of a business on one board, ticking over
const app=(s,t)=>{const x=s.x,w=s.w/3,h=s.h/2,F=(z,k)=>`${k||600} ${z}px Archivo,Arial,sans-serif`,N=[['Bookings','#2136d4','#fff'],['Payments','#ffffff','#131415'],['Stock','#ffd43a','#131415'],['Team','#131415','#fff'],['Reports','#0b3a2d','#fff'],['Messages','#ffffff','#131415']];x.textBaseline='alphabetic';
 N.forEach(([n,b,c],i)=>{const X=i%3*w,Y=(i/3|0)*h;x.fillStyle=b;x.fillRect(X,Y,w+1,h+1);x.fillStyle=c;x.font=F(30,650);x.fillText(n,X+34,Y+58);const T=t*.9;x.lineWidth=6;x.strokeStyle=c;x.lineCap='round';
  if(i==0){for(let k=0;k<21;k++){x.globalAlpha=(k*7+((T/2)|0)*5)%11<5?1:.25;x.beginPath();x.roundRect(X+34+k%7*39,Y+100+(k/7|0)*58,30,44,7);x.fill()}x.globalAlpha=1}
  if(i==1){x.font=F(66,680);x.fillText('R '+(48210+((T*3)|0)*35).toLocaleString('en-ZA').replace(/,/g,' '),X+32,Y+150);x.fillStyle='#e4e6e1';x.beginPath();x.roundRect(X+34,Y+196,w-68,18,9);x.fill();x.fillStyle='#2136d4';x.beginPath();x.roundRect(X+34,Y+196,(w-68)*(.45+.35*Math.sin(T*.6)),18,9);x.fill();x.fillStyle=c;x.font=F(24,500);x.fillText('Matched on their own',X+34,Y+262)}
  if(i==2)for(let k=0;k<6;k++){const q=60+70*(.5+.5*Math.sin(T*.8+k*1.2));x.beginPath();x.roundRect(X+34+k*46,Y+h-50-q,32,q,7);x.fill()}
  if(i==3)['Thandi','Priya','Sipho'].forEach((m,k)=>{const y=Y+124+k*62;x.fillStyle=['#ffd43a','#8fa2ff','#7fd4b4'][k];x.beginPath();x.arc(X+56,y-10,21,0,7);x.fill();x.fillStyle=c;x.font=F(27,550);x.fillText(m,X+94,y);x.globalAlpha=((T|0)+k)%3?1:.35;x.beginPath();x.arc(X+w-46,y-9,8,0,7);x.fill();x.globalAlpha=1});
  if(i==4){x.beginPath();for(let k=0;k<=26;k++){const a=k/26,y=Y+h-70-a*95-28*Math.sin(a*9+T);k?x.lineTo(X+34+a*(w-72),y):x.moveTo(X+34,y)}x.strokeStyle='#ffd43a';x.lineWidth=9;x.lineJoin='round';x.stroke()}
  if(i==5)[[0,.72,'#2136d4'],[1,.55,'#e4e6e1'],[0,.6,'#2136d4']].forEach(([r,q,f],k)=>{if((T*.8)%5<k)return;const W=(w-68)*q;x.fillStyle=f;x.beginPath();x.roundRect(X+34+(r?w-68-W:0),Y+92+k*60,W,44,14);x.fill()})})};
const board=(s,t)=>{load(s);let ch=false;if(s.k==3){if(t-s.last>.05||s.last<0){s.last=t;app(s,t);ch=true}}else if(s.vd){if(s.vd.paused)s.vd.play().catch(()=>{});if(s.vd.readyState>1&&!s.vd.paused){put(s,s.vd,0,0);ch=true}else if(s.last<0&&put(s,s.im[0],0,0)){s.last=0;ch=true}}
 else{const n=s.im.length,per=2.6,q=t/per,i=Math.floor(q)%n,f=Math.min(1,Math.max(0,((q%1)-.72)/.28)),e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;const key=n>1?i+e:0;if(key!==s.last){const a=s.im[i],b=s.im[(i+1)%n];const dx=s.k==2,L=dx?s.w:s.h;if(put(s,a,dx?-e*L:0,dx?0:-e*L)){if(e>0)put(s,b,dx?(1-e)*L:0,dx?0:(1-e)*L);s.last=key;ch=true}}}
 if(ch){gl.activeTexture(gl.TEXTURE0+s.u);gl.bindTexture(gl.TEXTURE_2D,s.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s.c)}};
const m3=(ax,ay,az)=>{const a=Math.cos(ax),b=Math.sin(ax),c=Math.cos(ay),d=Math.sin(ay),e=Math.cos(az),f=Math.sin(az);return[c*e,-c*f,d,b*d*e+a*f,-b*d*f+a*e,-b*c,-a*d*e+b*f,a*d*f+b*e,a*c]};
let W=0,H=0,q=o.q||1,raf=0,on=true,t0=performance.now(),last=0,slow=0,fast=0,px=0,py=0,tx=0,ty=0,gx=0,gy=0,gg=0,gt=0,s={a:0,b:0,k:0,x:0,y:0,z:1,w:1,d:1,c:[.05,.05,.06]};
const size=()=>{W=cv.clientWidth;H=cv.clientHeight;const r=Math.min(q,(devicePixelRatio||1));cv.width=Math.max(2,Math.round(W*r));cv.height=Math.max(2,Math.round(H*r));gl.viewport(0,0,cv.width,cv.height)};
const mv=e=>{const b=cv.getBoundingClientRect(),c=e.touches?e.touches[0]:e;tx=((c.clientX-b.left)/W*2-1);ty=1-(c.clientY-b.top)/H*2;gt=performance.now();api.poked&&0};
for(const n of['pointermove','touchstart','touchmove','pointerdown'])addEventListener(n,mv,{passive:true});
const frame=n=>{raf=0;if(!on||document.hidden)return;const dt=last?n-last:16;last=n;if(dt<250){if(dt>27){if(++slow>14&&q>.5){q*=.85;slow=0;size()}}else{slow=Math.max(0,slow-.3);if(dt<18&&++fast>240&&q<Math.min(1.5,o.max||1.35)){q*=1.12;fast=0;size()}}}
 const t=calm?2:(n-t0)/1000;o.tick&&o.tick(s,t,api);px+=(tx-px)*.06;py+=(ty-py)*.06;const act=n-gt<900&&!calm?1:0;gg+=(act-gg)*.07;const as=W/H;gx+=(tx*as*1.935-gx)*.16;gy+=(ty*1.935-gy)*.16;
 for(const i of[s.a,s.k>.001?s.b:s.a])if(SC[i])board(SC[i],t);
 const flat=i=>i>1&&i<6?1:0,F=flat(s.a)*(1-s.k)+flat(s.b)*s.k,ry=(1-F)*(Math.sin(t*.35)*.55+px*.45)+F*(-.42+Math.sin(t*.6)*.12+px*.35),rx=(1-F)*(Math.cos(t*.42)*.32-py*.4)+F*(.1+Math.cos(t*.5)*.05-py*.22),rz=(1-F)*Math.sin(t*.2)*.1+F*.03+s.k*(1-s.k)*1.2;
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.O,s.x,s.y+Math.sin(t*.8)*.035);gl.uniform2f(U.H,gx,gy);gl.uniform1f(U.T,t);gl.uniform1f(U.K,s.k);gl.uniform1f(U.Z,s.z);gl.uniform1f(U.W,s.w);gl.uniform1f(U.D,s.d);
 const far=Math.hypot(gx-s.x,gy-s.y)/s.z;gl.uniform1f(U.G,gg*(1-F)*Math.max(0,Math.min(1,(2.1-far)*1.6)));gl.uniform1i(U.A,s.a);gl.uniform1i(U.B,s.b);gl.uniform3fv(U.C,s.c);gl.uniform3f(U.Y,1,.80,.16);gl.uniformMatrix3fv(U.M,false,m3(rx,ry,rz));
 gl.drawArrays(gl.TRIANGLES,0,3);if(!calm)raf=requestAnimationFrame(frame)};
const api={s,near:()=>gg>.25&&Math.hypot(gx-s.x,gy-s.y)/s.z<1.5,wake(){if(!raf&&on)raf=requestAnimationFrame(frame)},as:()=>W/H,size};
new IntersectionObserver(([e])=>{on=e.isIntersecting;last=0;api.wake()}).observe(cv);document.addEventListener('visibilitychange',()=>{last=0;api.wake()});let lw=0;addEventListener('resize',()=>{if(innerWidth!=lw||innerWidth>820){lw=innerWidth;size();api.wake()}});size();lw=innerWidth;api.wake();if(calm)addEventListener('scroll',()=>api.wake(),{passive:true});return api};
