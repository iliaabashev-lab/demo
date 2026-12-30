// Единая модель освещения тура: карты рассчитанного света + отражения из съёмки комнаты.
import * as THREE from 'three';
const COMMON = /* glsl */`
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`;
export const VERT = /* glsl */`
precision highp float;precision highp int;
in vec4 position;in vec3 normal;in vec2 uv;in vec2 lm;precision highp sampler2D;uniform sampler2D tIt;uniform float uMod;flat out vec4 vT;
vec4 it(int i,int r){return texelFetch(tIt,ivec2(i&255,(i>>8)*5+r),0);}
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform float uCut,uGrow;uniform vec3 cameraPosition,uLC;
out vec3 vP;centroid out vec3 vN;out vec2 vU;centroid out vec2 vL;out vec4 vS;
void main(){vec3 p=position.xyz*8.4-.5,n=normal;vT=vec4(0.);
 if(uMod>0.){int id=int(position.w*65535.+.5);if(id>0){vT=it(id,0);vec4 c=it(id,1);if(c.w>1.5){c.w-=2.;vec4 a=it(id,2),b=it(id,3),d=it(id,4),q=vec4(p,1.);p=vec3(dot(a,q),dot(b,q),dot(d,q));n=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(d.xyz,n));}if(c.w<.999)p=mix(c.xyz,p,c.w);}}
 p.y=min(p.y,uCut);if(uLC.x>0.&&p.y<-.002){p.y=-.002;if(abs(normal.y)>.5)p=vec3(3.,-.002,3.);}if(p.y>0.){float g=1.-clamp(uGrow/2.8,.01,1.);p.y*=1.-g*g;}vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=mat3(modelMatrix)*n;vU=uv;vL=lm;gl_Position=projectionMatrix*viewMatrix*w;vS=gl_Position;}`;
export const FRAG = /* glsl */`
precision highp float;precision highp int;precision highp sampler2D;precision highp samplerCube;
#ifndef LB
#define LB 0.
#endif
in vec3 vP;centroid in vec3 vN;in vec2 vU;centroid in vec2 vL;in vec4 vS;out vec4 O;
uniform vec3 cameraPosition,uCol,uLA,uLB,uLL,uLC,uLd,uB0,uB1,uPP,uEm,uGrade;
uniform sampler2D tA,tB,tL,tC,tS,tMap,tNor;uniform vec3 uLS;uniform vec4 uEp,uLk;uniform vec2 uSk;uniform vec2 uSize;uniform samplerCube tEnv;
uniform float uCut,uRough,uMetal,uSpec,uSheen,uNor,uTime,uRefl,uEnvK,uHot,uMean,uFr;uniform int uMode;flat in vec4 vT;uniform vec3 uGB[4],uGL[3],uAv[2];uniform sampler2D tFB,tFL;
${COMMON}
// доля каждой группы ламп в общем свете: так одну лампу можно выключить или перекрасить отдельно от остальных
vec3 gB(){if(uFr<.5)return uAv[0];vec3 f=textureLod(tFB,vL,0.).rgb;return uGB[0]*max(0.,1.-f.r-f.g-f.b)+uGB[1]*f.r+uGB[2]*f.g+uGB[3]*f.b;}
vec3 gL(){if(uFr<.5)return uAv[1];vec3 f=textureLod(tFL,vL,0.).rgb;return uGL[0]*max(0.,1.-f.r-f.g)+uGL[1]*f.r+uGL[2]*f.g;}
#ifdef MIRROR
uniform sampler2D tMir;uniform mat4 uMirM;uniform float uMirOn;
#endif
vec3 env(vec3 p,vec3 r,float lod){vec3 a=(uB1-p)/r,b=(uB0-p)/r,m=max(a,b);float t=max(.02,min(min(m.x,m.y),m.z));vec3 q=p+r*t-uPP;return textureLod(tEnv,q,lod+LB).rgb;}
#ifdef GLASS
uniform sampler2D tGl;uniform mat4 uGlM;uniform vec4 uGlP;uniform float uGlOn,uGlK;
#endif
#ifdef DET
uniform sampler2D tDet;uniform vec4 uDet;
#endif
// наклон нормали по карте: n — в осях развёртки uv
vec3 tilt(vec3 N0,vec3 G,vec3 dx,vec3 dy,vec2 ux,vec2 uy,vec2 n){vec3 c1=cross(dy,G),c2=cross(G,dx);vec3 Tn=c1*ux.x+c2*uy.x,Bn=c1*ux.y+c2*uy.y;float im=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-20));return normalize(N0*sqrt(max(.05,1.-dot(n,n)))+Tn*im*n.x+Bn*im*n.y);}
uniform vec4 uCr[4];
// карта света: g — логарифм яркости, r и b — логарифмы отношений к ней
vec3 dl(vec3 e,float a,float k,vec4 c){return a*(exp(e.g*k)-1.)*vec3(exp(c.x+c.y*e.r),1.,exp(c.z+c.w*e.b));}
void main(){
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 G=N;
  vec3 A=uCol;float R=uRough,cav=1.;
#ifdef TEX
  vec2 t=vU/uSize;A=lin(texture(tMap,t).rgb)*uGrade;
#ifdef NOR
  vec4 q=texture(tNor,t);cav=mix(1.,q.z,.85);R=clamp(R*(q.w*2.),.05,1.);
  N=tilt(G,G,dFdx(vP),dFdy(vP),dFdx(vU),dFdy(vU),(q.xy*2.-1.)*uNor);
#endif
#endif
  // свой цвет: рисунок и фактура остаются, меняется только краска; прожилки камня светлее основы, поэтому остаются светлыми
  if(vT.a>0.){float d=lum(A)/uMean;A=min(mix(vT.rgb*min(d,2.),vec3(.80,.785,.76),smoothstep(2.4,9.,d)*.85),vec3(.92));}
#ifdef DET
  // матовая фактура и поры: мелкий слой, который проступает вблизи и сам растворяется вдали
  {vec3 dx=dFdx(vP),dy=dFdy(vP);
#ifdef TEX
   vec2 du=vU,ux=dFdx(vU),uy=dFdy(vU);
#else
   vec3 an=abs(G);bool ax=an.x>an.y&&an.x>an.z,ay=!ax&&an.y>an.z;vec2 du=ax?vP.zy:ay?vP.xz:vP.xy,ux=ax?dx.zy:ay?dx.xz:dx.xy,uy=ax?dy.zy:ay?dy.xz:dy.xy;
#endif
   vec4 e=textureGrad(tDet,du*uDet.xy,ux*uDet.xy,uy*uDet.xy);A*=1.+(e.z-.5)*2.*uDet.w;R=clamp(R*(1.+(e.w-.5)*.8),.05,1.);N=tilt(N,G,dx,dy,ux,uy,(e.xy*2.-1.)*uDet.z);}
#endif
  {vec3 e1=dFdx(vN),e2=dFdy(vN);float vr=.35*(dot(e1,e1)+dot(e2,e2));
#ifdef MET
   vr=min(vr,.02); // производные на краю тонкой трубки шумят, сглаживают четыре пробы ниже
#endif
   R=sqrt(min(1.,R*R+min(vr,.30)));}
  float NV=max(dot(N,V),.03);
#ifdef LMAP
  vec3 E=dl(texture(tA,vL).rgb,uEp.x,uLk.x,uCr[0])*uLA;if(uLB.x>0.)E+=dl(texture(tB,vL).rgb,uEp.y,uLk.y,uCr[1])*uLB*gB();if(uLL.x>0.)E+=dl(texture(tL,vL).rgb,uEp.z,uLk.z,uCr[2])*uLL*gL();if(uLC.x>0.)E+=dl(texture(tC,vL).rgb,uEp.w,uLk.w,uCr[3])*uLC;
  // свет, падающий на ткань отвесно, стёр бы рельеф: часть его всегда приходит сбоку, от окна и стен, поэтому нити и петли видны и при одной подсветке
  vec3 Lk=normalize(uLd+vec3(-.80,.10,.55)*smoothstep(.45,.95,abs(dot(G,uLd))));float rel=1.+1.15*(dot(N,Lk)-dot(G,Lk))+.35*(N.y-G.y);E*=clamp(rel,.35,1.75);
  // прямое солнце: маска теней из расчёта, фактура и блик считаются на месте
  vec3 SD=vec3(-.8276,.4862,-.2793);vec3 sun=vec3(0.);float sm=0.,gs=max(dot(G,SD),.06);if(uLS.x>0.){sm=uSk.x*(exp(texture(tS,vL).r*uSk.y)-1.);sun=uLS*sm;E+=sun*clamp(dot(N,SD)/gs,0.,1.9);}
#ifdef SEAM
  // верхний торец фасада сидит в щели под соседним: карта света там грубее самой щели, и торец читался светлой полоской
  {vec2 z=1.-smoothstep(vec2(.004),vec2(.007),abs(vP.y-SEAM));E*=1.-max(z.x*.72,z.y*.50)*smoothstep(.15,.60,G.y);}
#endif
#else
#ifdef NOLM
  vec3 E=vec3(.5)*(.55+.45*dot(N,vec3(-.42,.76,.49)))+.8*max(0.,dot(N,vec3(-.83,.49,-.28)));
#else
  vec3 E=textureLod(tEnv,N,6.+LB).rgb*1.05;
#endif
#ifdef LEAF
  E=E*.75+textureLod(tEnv,-N,6.+LB).rgb*.55;A*=.82+.36*smoothstep(.02,.10,abs(vU.y-.5))-.1*vU.x;
#endif
#endif
  vec3 col=A*E*cav*(1.-uMetal);
  vec3 F0=mix(vec3(.04*uSpec),A,uMetal);
  float r2=R*R;vec4 c0=vec4(-1.,-.0275,-.572,.022),c1b=vec4(1.,.0425,1.04,-.04),rr=R*c0+c1b;float a0=min(rr.x*rr.x,exp2(-9.28*NV))*rr.x+rr.y;vec2 ab=vec2(-1.04,1.04)*a0+rr.zw;
  vec3 rd=reflect(-V,N);rd=normalize(mix(rd,N,r2*.55));float lod=min(6.5,sqrt(R)*7.2-.55);
#ifdef MET
  // тонкая ручка в три-четыре пикселя: нормаль берётся в четырёх точках пикселя, поэтому на ней нет бегущей «витой» ряби
  vec3 L=vec3(0.);{vec3 nx=dFdx(vN),ny=dFdy(vN);float ln=length(nx)+length(ny);float kk=min(1.,1.3/max(ln,1e-4));nx*=kk;ny*=kk;float sp=.62*exp2(max(0.,lod))/128.,l4=max(0.,lod-.25);vec3 ta=normalize(abs(rd.y)<.9?cross(rd,vec3(0.,1.,0.)):cross(rd,vec3(1.,0.,0.))),tb=cross(rd,ta);
   for(int i=0;i<4;i++){vec2 o=i==0?vec2(.125,.375):i==1?vec2(.375,-.125):i==2?vec2(-.125,-.375):vec2(-.375,.125);vec3 n4=normalize(N+nx*o.x+ny*o.y),r4=normalize(mix(reflect(-V,n4),n4,r2*.55));L+=.25*env(vP,r4+sp*2.6*(ta*o.x+tb*o.y),l4);}L*=uRefl;}
#else
  vec3 L=env(vP,rd,max(0.,lod))*uRefl;
#endif
#ifdef LMAP
  float eo=(lum(E)+.004)/(lum(textureLod(tEnv,G,6.+LB).rgb)+.004);
#ifdef OCC
  {vec3 Q=vec3(.245,.150,.170),o=(vP-vec3(5.525,1.004,.505))/Q,d=rd/Q;float a=dot(d,d),h=-dot(o,d)/a,y=vP.y+h*rd.y;float k=h>0.?smoothstep(1.14,.92,sqrt(max(0.,dot(o,o)-h*h*a)))*smoothstep(1.07,.99,y):0.;L=mix(L,A*E*1.2,k);L*=mix(1.,clamp(eo*1.3,.1,1.),.5);}
#else
  L*=mix(1.,clamp(eo*1.15,0.,1.),smoothstep(.05,.5,R)*.85);
#endif

#endif
  L=min(L,vec3(9.));vec3 S=L*(F0*ab.x+ab.y*min(1.,uSpec))*mix(1.,cav,.7);
  col+=S;
#ifdef LMAP
  if(sm>.002&&R<.75){vec3 Hv=normalize(V+SD);float a2=max(r2*r2,.0008),nh=max(dot(N,Hv),0.),d=nh*nh*(a2-1.)+1.,k=.5*r2,nl=max(dot(N,SD),.02);vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,Hv),0.),5.);col+=sun/gs*nl*min(a2/(d*d)*.25/((NV*(1.-k)+k)*(nl*(1.-k)+k)),14.)*F*smoothstep(.75,.5,R);}
#endif
  col+=A*E*uSheen*pow(1.-NV,3.);
#ifdef AMB
  // тёмное стекло с жидкостью: комната видна сквозь него перевёрнутой, а цвет густеет по длине пути луча (закон Бугера); выше уровня налива остаётся тонкая стенка
  {float c=max(dot(N,V),.04),e=1.-c;vec3 d=normalize(refract(-V,N,.70)-N*.62*c);d.y=mix(d.y,rd.y,.12);vec3 bg=env(vP,d,1.1)*uRefl;bg/=1.+.55*lum(bg);bg*=min(1.,(lum(E)*2.4+.0008)/(lum(bg)+.0008));
#ifdef LMAP
   bg*=clamp(eo*1.1,.05,1.15);
#endif
#ifdef FILL
   float lq=smoothstep(.1862,.1852,vU.y),mn=smoothstep(.0011,.0,abs(vU.y-.1857));
#else
   float lq=1.,mn=0.;
#endif
   vec3 K=vT.a>0.?-log(clamp(vT.rgb,.03,.92))*.95:uCol;float ph=mix(.20,.40+.95*c,lq)+.75*e*e*e+.5*mn;col=bg*exp(-K*ph)*(1.-.5*e*e)+exp(-K*.5)*mix(vec3(lum(E)),E,.35)*mix(.015,.045,lq)+S;}
#endif
#ifdef MIRROR
  {vec4 m=uMirM*vec4(vP,1.);vec3 mc=textureProj(tMir,m).rgb;vec3 pr=env(vP,reflect(-V,G),0.);col=mix(pr,mc,uMirOn)*vec3(.93,.93,.915);col=mix(col,vec3(.075,.073,.070)*lum(uLC)*(.8+.35*vP.y),uLC.x>0.?.85:0.);}
#endif
#ifdef GLASS
  {float f=.04+.96*pow(1.-max(dot(G,V),0.),5.);vec3 rg;if(uGlOn>.5&&abs(dot(G,uGlP.xyz))>.98&&abs(dot(vP,uGlP.xyz)-uGlP.w)<.03){vec4 m=uGlM*vec4(vP,1.);rg=textureProj(tGl,m).rgb;}else rg=env(vP,reflect(-V,G),.6);f*=mix(uGlK,1.,smoothstep(.1,.4,uMetal));float gm=vT.a>0.?max(uMetal,.42):uMetal;vec3 gc=vT.a>0.?vT.rgb*.7:uCol;float al=clamp(gm+f,0.,1.);O=vec4(rg*f*uRefl+gc*E*gm*.6,al);return;}
#endif
  // срез стен в макете: тёмный графит, чтобы план читался
  if(G.y>.9&&vP.y>min(uCut,2.75)-.004)col=vec3(.030,.028,.026)*(1.+.42*lum(uLC));
#ifdef SHAFT
  // грань стены внутри вентшахты: из комнат не видна, в разрезе это тело стены
  if(uLC.x>0.&&vP.x>5.9&&vP.z>4.08&&vP.z<4.11)col=vec3(.046,.043,.040)*.95*(.12+.42*lum(uLC));
#endif
#ifdef OUTER
  if(uLC.x>0.&&G.y<.5)col=vec3(.046,.043,.040)*(.75+.45*max(0.,dot(G,normalize(vec3(-.5,.35,.6)))))*(.12+.42*lum(uLC));
#endif
  col+=uEm*uHot;
  O=vec4(max(col,0.),1.);
}`;
// экран телевизора: камин, часы, закат в дюнах, выключен
export const TVF = /* glsl */`
precision highp float;
#ifndef LB
#define LB 0.
#endif
in vec3 vP,vN;in vec2 vU;out vec4 O;uniform float uTime,uHot,uPow;uniform int uMode;uniform vec3 cameraPosition;uniform sampler2D tClock;uniform samplerCube tEnv;uniform vec3 uB0,uB1,uPP;uniform float uRefl;
${COMMON}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(p);p=p*2.03+7.1;a*=.5;}return r;}
// клетки: расстояние до ближайшей границы и номер клетки (угли, растрескавшаяся кора)
vec3 cel(vec2 p){vec2 i=floor(p),f=p-i,k=vec2(0.);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=g+.15+.7*vec2(hash(i+g),hash(i+g+17.3))-f;float d=dot(o,o);if(d<a){b=a;a=d;k=i+g;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),hash(k+3.1),hash(k+9.7));}
float tong(vec2 p,float s,float t,float top){float up=max(p.y-.20,0.),w=vn(vec2(p.x*1.7+s,p.y*1.5-t*1.15))-.5,w2=vn(vec2(p.x*4.3+s*3.,p.y*3.1-t*2.2))-.5,x=p.x+(w*.62+w2*.20)*smoothstep(0.,.8,up);
 float H=top*(.22+1.05*pow(vn(vec2(x*2.9+s*5.,t*.62+s)),1.5))*max(0.,1.-pow(abs(x)*.98,2.6)),y=up/max(H,.03),n=fbm(vec2(x*6.5+s*7.,p.y*1.9-t*1.9));return clamp((1.-y)*1.15+(n-.52)*1.75*(.35+y),0.,1.)*smoothstep(.0,.05,H);}
vec3 bb(float h){vec3 c=mix(vec3(.10,.006,0.),vec3(.95,.15,.010),smoothstep(.05,.38,h));c=mix(c,vec3(1.75,.62,.065),smoothstep(.34,.70,h));return mix(c,vec3(2.25,1.22,.30),smoothstep(.72,1.,h));}
vec3 fire(vec2 u){vec2 p=vec2((u.x-.5)*3.4,u.y*1.92);float t=uTime,fl=.86+.14*vn(vec2(t*3.1,2.))+.06*vn(vec2(t*9.,5.)),R=length((p-vec2(0.,.42))*vec2(.80,1.));
 // кирпичная топка, освещённая пламенем
 vec2 bq=vec2(p.x*1.9+.5*mod(floor(p.y*5.2),2.),p.y*5.2),bf=fract(bq);float br=smoothstep(.0,.06,min(bf.y,1.-bf.y))*smoothstep(0.,.022,min(bf.x,1.-bf.x));vec3 c=vec3(.060,.030,.017)*(.55+.55*hash(floor(bq)))*(.72+.5*vn(p*vec2(38.,46.)))*(.30+.70*br);c*=(.10+2.3*exp(-R*1.75))*fl;
 // угли
 if(p.y<.24){vec2 q=vec2(p.x*9.5,p.y*17.)+1.1*vec2(vn(p*8.),vn(p*8.+5.));vec3 k=cel(q);float g=k.y*k.y*(.45+.55*sin(t*(.5+k.z)+k.y*40.))*max(0.,1.05-abs(p.x)*.72),bd=smoothstep(.02,.34,k.x);vec3 co=vec3(.020,.014,.012)*(.6+k.z)*bd+vec3(.16,.13,.115)*.35*step(.72,k.z)*bd;co+=bb(.24+.52*g)*(.16+1.15*g)*mix(1.25,.60,bd)*(.55+.9*vn(p*vec2(46.,60.)));c=mix(c,co*fl,smoothstep(.235,.205,p.y+.020*vn(vec2(p.x*9.,1.))));}
 for(int i=0;i<2;i++){float f=float(i),h=tong(p,f*3.7+1.,t*(1.+.12*f),1.18-.30*f);c=mix(c,bb(h)*(.92+.16*f)*fl,smoothstep(.03,.40,h)*smoothstep(.12,.24,p.y));}
 // поленья: неровный край, сетка трещин с жаром внутри, зола, отсвет сверху
 for(int i=0;i<4;i++){float f=float(i),an=i==0?.05:i==1?-.13:i==2?.30:-.34,L=i<2?.80:.46,r0=i<2?.098:.075;vec2 a=p-(i==0?vec2(-.10,.17):i==1?vec2(.16,.285):i==2?vec2(-.50,.33):vec2(.60,.36));a=vec2(a.x*cos(an)+a.y*sin(an),-a.x*sin(an)+a.y*cos(an));
  float r=r0*(1.+.16*(vn(vec2(a.x*5.+f*9.,f))-.5)+.10*(vn(vec2(a.x*17.,f+4.))-.5)),v=a.y/r,ed=L+.03*(vn(vec2(a.y*40.,f+8.))-.5)-.02*v*v,m=smoothstep(1.04,.97,abs(v))*smoothstep(.006,-.006,abs(a.x)-ed);if(m<=0.)continue;
  float th=asin(clamp(v,-1.,1.));vec2 q=vec2(a.x*(6.+f)+f*5.,th*2.6+f*3.);q+=.9*vec2(vn(q*1.4),vn(q*1.4+9.))+.30*vec2(vn(q*5.),vn(q*5.+9.));vec3 k=cel(q);float n=fbm(vec2(a.x*4.+f*3.,th*5.)),hot=smoothstep(.50,.86,vn(vec2(a.x*3.4+f*4.,th*.9+t*.05))-.22*v-.12*abs(a.x)/L+.05),cr=smoothstep(.035+.10*k.z*hot,.0,k.x),bk=vn(vec2(a.x*5.+f,th*16.))*.6+vn(vec2(a.x*11.,th*34.+f))*.4;
  vec3 w=vec3(.034,.023,.017)*(.25+1.0*n+.75*bk)*(.45+.55*smoothstep(0.,.16,k.x));w=mix(w,vec3(.21,.185,.165)*(.5+.6*n),.55*smoothstep(.52,.78,vn(vec2(a.x*7.+f*2.,th*2.4)))*smoothstep(-.3,.5,v)*(1.-cr));w+=vec3(.62,.175,.022)*smoothstep(.10,1.,v)*(.12+.45*n+.50*bk)*fl*(1.-.6*cr)*max(.15,1.-abs(p.x)*.8);w+=vec3(.22,.045,.005)*smoothstep(-.35,-1.,v)*fl;
  w+=bb(.22+.46*hot)*cr*hot*(.80+.30*sin(t*1.4+k.y*20.))+vec3(.62,.085,.005)*hot*hot*.55*(.3+n)*(1.-cr);c=mix(c,w,m);}
 {float h=tong(p+vec2(.0,.045),9.3,t*1.15,.50);c+=bb(h)*smoothstep(.10,.75,h)*.62*smoothstep(.16,.30,p.y);}
 c+=vec3(.30,.075,.011)*exp(-R*1.9)*fl;
 for(int i=0;i<16;i++){float f=float(i),k=fract(t*(.09+.07*hash(vec2(f,1.)))+hash(vec2(f,2.)));vec2 e=vec2((hash(vec2(f,3.))-.5)*1.5+.16*sin(t*.9+f*2.+k*6.)*k,.30+k*1.55),d=p-e;c+=vec3(1.9,.52,.06)*smoothstep(.0085,0.,length(d*vec2(1.,.55)))*(1.-k)*(1.-k);}return c*.62;}
vec3 dunes(vec2 u){vec2 p=vec2(u.x*1.78,u.y);float t=uTime*.02;vec3 c=mix(vec3(.80,.40,.20),vec3(.18,.13,.15),smoothstep(.25,1.,p.y));float s=length(p-vec2(1.18,.50+.01*sin(t)));c=mix(c,vec3(1.35,.72,.32),smoothstep(.115,.112,s));c+=vec3(.55,.22,.07)*exp(-s*3.4);c+=vec3(.20,.10,.06)*fbm(vec2(p.x*1.6+t*1.6,p.y*9.))*smoothstep(.45,.8,p.y);
 for(int i=0;i<6;i++){float f=float(i);float y=.47-.078*f+.05*sin(p.x*(1.5+f*.45)+f*2.3+t*(.6+f*.3))+.018*vn(vec2(p.x*4.+f*9.,f));float m=smoothstep(.002,-.002,p.y-y);vec3 d=mix(vec3(.56,.27,.14),vec3(.026,.020,.020),pow(f/5.,.62));float rim=smoothstep(.05,0.,y-p.y);c=mix(c,d*(1.+rim*.55)*(.92+.16*vn(vec2(p.x*60.,p.y*500.))),m);}return c*.62;}
void main(){vec2 u=vU;vec3 c;if(uMode==0)c=fire(u);else if(uMode==1)c=lin(texture(tClock,u).rgb)*.62;else if(uMode==2)c=dunes(u);else c=vec3(.004);vec2 e=min(u,1.-u);c*=smoothstep(0.,.004,min(e.x,e.y));
 vec3 V=normalize(cameraPosition-vP),N=normalize(vN),r=reflect(-V,N);vec3 a=(uB1-vP)/r,b=(uB0-vP)/r,m=max(a,b);vec3 q=vP+r*min(min(m.x,m.y),m.z)-uPP;float f=.03+.6*pow(1.-max(dot(N,V),0.),5.);O=vec4(c*uHot*uPow+textureLod(tEnv,q,1.5+LB).rgb*f*uRefl,1.);}`;
// небо и город в дымке; в режиме макета — студийный фон
export const SKYV = `precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`;
export const SKYF = /* glsl */`
precision highp float;in vec3 vD;out vec4 O;uniform float uNight,uEve,uStudio,uHot,uTime;uniform vec3 uStA,uStB;${COMMON}
float fb4(vec2 q){float r=0.,a=.5;for(int i=0;i<4;i++){r+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return r;}
// мягкий край: город чуть не в фокусе, как на снимке, сделанном из комнаты
float sf(float a,float b,float w){return smoothstep(a-w,a+w,b);}
void main(){vec3 d=normalize(vD);float y=d.y,az=atan(d.z,-d.x),dk=max(uNight,uEve);
 // небо
 float h=clamp(y,0.,1.);
 vec3 day=mix(vec3(.86,.90,.93),vec3(.23,.42,.72),pow(clamp(h*1.2,0.,1.),.60));
 vec3 eve=mix(vec3(1.00,.52,.27),vec3(.46,.30,.34),smoothstep(0.,.13,h));eve=mix(eve,vec3(.13,.16,.30),smoothstep(.08,.48,h));
 vec3 nig=mix(vec3(.060,.050,.056),vec3(.010,.013,.026),pow(clamp(h*1.7,0.,1.),.5));
 vec3 c=mix(mix(day,eve,uEve),nig,uNight);
 vec2 q=vec2(az*1.5,y*6.5)+vec2(uTime*.003,0.);float w1=fb4(q*.9),cl=fb4(q+vec2(w1*1.7,w1*.6)),cd=smoothstep(.44,.78,cl)*smoothstep(.02,.22,y);
 vec3 sd=normalize(vec3(-.80,mix(.47,.065,uEve),-.27));float s=max(dot(d,sd),0.);
 vec3 cc=mix(mix(vec3(1.02,1.01,.99),mix(vec3(.46,.27,.30),vec3(1.25,.56,.28),smoothstep(.35,0.,y)*(.35+.65*pow(s,3.))),uEve),vec3(.034,.033,.042),uNight);c=mix(c,cc,cd*mix(.62,.70,uEve));
 c+=mix(vec3(1.,.86,.62),vec3(1.5,.62,.22),uEve)*(pow(s,500.)*5.+pow(s,60.)*.30+pow(s,9.)*.20)*(1.-uNight);
 vec3 hz=mix(mix(vec3(.80,.845,.875),vec3(.66,.38,.29),uEve),vec3(.052,.044,.050),uNight);
 // город: пять планов, дальние тонут в дымке
 for(int i=0;i<5;i++){float f=float(i)/4.,w=mix(.030,.078,f),e=mix(.0012,.0020,f);float x=az/w+f*31.7,id=floor(x),fx=x-id;vec2 sdx=vec2(id,float(i));float r=hash(sdx),r2=hash(sdx+7.3),r3=hash(sdx+19.1);
  float bw=.42+.52*r2,x0=(1.-bw)*r3,hh=mix(.036,.010,f)+(r*r*r-.12)*mix(.052,.044,f);float roof=hh+step(.62,r3)*step(x0+bw*.30,fx)*step(fx,x0+bw*.62)*mix(.005,.008,f);
  float m=sf(x0,fx,e/w)*(1.-sf(x0+bw,fx,e/w))*(1.-sf(roof,y,e));
  float side=smoothstep(x0+bw*.66,x0+bw*.70,fx);
  vec3 b=mix(vec3(.62,.60,.57),vec3(.50,.45,.40),r2);b*=.80+.36*r;b*=mix(1.12,.70,side);b=mix(b,b*vec3(.95,.52,.40)*mix(1.25,.42,side*.8),uEve);b=mix(b,b*vec3(.030,.029,.034),uNight);
  float nx=floor(mix(9.,14.,f)*bw+2.),ny=mix(330.,150.,f);vec2 g=vec2((fx-x0)/bw*nx,(hh-y)*ny),gi=floor(g),gf=g-gi;float win=sf(.24,gf.x,.10)*(1.-sf(.76,gf.x,.10))*sf(.26,gf.y,.12)*(1.-sf(.78,gf.y,.12));
  float hsh=hash(gi+sdx*3.7),on=step(mix(1.1,.60,max(uNight,uEve*.62)),hsh);vec3 wc=mix(vec3(1.,.60,.27),vec3(1.,.84,.62),hash(gi+id));
  b=mix(b,b*.72,win*(1.-on)*.75);b=mix(hz,b,mix(.24,.80,f));b+=wc*win*on*mix(.0,.62,max(uNight,uEve*.55))*(.25+.75*hash(gi+5.));c=mix(c,b,m);}
 // лес с высоты: ряды отдельных крон спереди назад, у каждой свой купол, свет с верхушки и ветки; дальние тонут в дымке
 float al=1.;vec3 fo=vec3(0.);if(y<.012)for(int i=0;i<15;i++){float f=float(i)/14.,D=34.*pow(27.,f),sx=D/6.6,am=5.4/D,y0=-18.4/D,q=az*sx+float(i)*17.3;
  if(y>y0+am*1.7)continue;float nf=smoothstep(420.,110.,D);
  float w1=vn(vec2(q*2.1,y*sx*2.1+f*31.)),w2=vn(vec2(q*5.3+7.,y*sx*5.3)),w3=vn(vec2(q*13.,y*sx*13.+3.)),w4=mix(.5,vn(vec2(q*31.+5.,y*sx*31.)),nf);
  float qq=q+(w1-.5)*.34+(w2-.5)*.20+(w3-.5)*.10,yy=y+((w2-.5)*.24+(w3-.5)*.20+(w4-.5)*.12)*am;float bt=-9.,bu=0.,bv=0.,bh=0.;
  for(int k=-1;k<2;k++){vec2 id=vec2(floor(qq)+float(k),float(i));float r1=hash(id+3.1),r2=hash(id+11.7),rr=.62+.36*r2,uu=(qq-id.x-.5-.5*(r1-.5))/rr;if(abs(uu)>=1.)continue;float hh=am*(.62+.62*r1),tp=y0+hh*sqrt(1.-uu*uu)*(1.+.10*r2);if(tp>bt){bt=tp;bu=uu;bv=(yy-y0)/hh;bh=hash(id+29.);}}
  if(bt<-8.)bt=y0;float m=sf(yy,bt,mix(.0030,.0012,f));if(m<=.003)continue;
  float nz=sqrt(max(0.,1.-bu*bu-clamp(bv,0.,1.)*clamp(bv,0.,1.))),li=clamp(.46*bv+.30*nz-.34*bu*sd.z*sign(d.x)+.24,0.,1.),lf=w2*.36+w3*.36+w4*.28;li*=mix(.55,1.25,smoothstep(.28,.72,lf));li*=mix(.30,1.,smoothstep(-.55,.45,bv+(w1-.5)*.5));
  vec3 gl=mix(vec3(.110,.150,.052),vec3(.205,.205,.078),bh);gl=mix(gl,vec3(.230,.190,.085),step(.88,bh)*.7);gl=mix(gl,vec3(.075,.105,.060),step(bh,.16)*.8);vec3 t=mix(gl*.13,gl*1.35,li)+vec3(.05,.05,.02)*pow(li,3.);
  t=mix(t,mix(vec3(.020,.021,.030),vec3(.165,.105,.074),li*(.40+.60*pow(s,2.))),uEve);t=mix(t,vec3(.0062,.0068,.0092)*(.45+li),uNight);t=mix(t,hz*mix(1.,.50,uEve),mix(.05,.74,pow(f,1.15)));
  // фонари вдоль дорожек зажигаются с сумерками
  if(i>2&&i<11&&i%2==1){float lz=sx*.42,lx=az*lz,ln=floor(lx),lr=hash(vec2(ln,f*7.));vec2 lp=vec2((ln+.25+.5*lr)/lz,y0+am*(.12+.35*lr));float ld=length((vec2(az,y)-lp)*vec2(cos(y),1.)),l0=mix(.0060,.0026,f);t+=vec3(1.,.60,.27)*step(.45,lr)*max(uNight,uEve*.55)*(smoothstep(l0,l0*.35,ld)*.95+exp(-ld/(l0*4.5))*.11);}
  fo+=t*m*al;al*=1.-m;if(al<.01)break;}
 c=c*al+fo;
 vec3 st=mix(uStA,uStB,smoothstep(-.9,.55,y));c=mix(c*1.6,st,uStudio);O=vec4(c*uHot,1.);}`;
export const QV = `precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
// Карта света приходит в 8 битах и после сжатия: на ровной стене видны квадратики в один-два уровня.
// Один раз при загрузке усредняем соседей, которые отличаются не больше чем на эти уровни, и пишем 10 бит. Тени и края чартов остаются как были.
export const SMOOTH = `precision highp float;precision highp sampler2D;out vec4 O;uniform sampler2D t;uniform vec2 n;const float q[7]=float[7](-5.5,-3.5,-1.5,0.,1.5,3.5,5.5),w[7]=float[7](.40,.72,.96,.5,.96,.72,.40);
void main(){vec2 p=gl_FragCoord.xy;vec3 c=textureLod(t,p/n,0.).rgb,s=c*.25;float k=.25;
 // уровень самого пикселя тоже ступенька, поэтому сравниваем с местным средним 3×3
 vec3 m=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)m+=textureLod(t,(p+vec2(i,j))/n,0.).rgb;m/=9.;vec3 r=abs(m-c)*255.;if(max(r.g,.4*max(r.r,r.b))<1.6)c=m;
 for(int i=0;i<7;i++)for(int j=0;j<7;j++){if(i==3&&j==3)continue;vec3 e=textureLod(t,(p+vec2(q[i],q[j]))/n,0.).rgb,d=abs(e-c)*255.;float v=w[i]*w[j]*(1.-smoothstep(1.3,3.6,d.g))*(1.-smoothstep(3.,8.,max(d.r,d.b)));s+=e*v;k+=v;}
 O=vec4(s/k,1.);}`;
// Плитки карт света для второго положения дверей: m = 0 — копия из атласа в лист, m = 1 — смесь двух положений обратно в атлас
export const TILEV = `precision highp float;in vec3 position;in vec4 c;uniform vec2 dst;uniform float s,m;flat out ivec2 d;void main(){vec2 o=m<.5?c.zw:c.xy,f=m<.5?c.xy:c.zw;d=ivec2((f-o)*s);gl_Position=vec4((o+position.xy)*s/dst*2.-1.,0.,1.);}`;
export const TILE = `precision highp float;precision highp sampler2D;flat in ivec2 d;out vec4 O;uniform sampler2D a,b,w;uniform vec4 k;uniform float m;void main(){ivec2 p=ivec2(gl_FragCoord.xy)+d;vec4 z=texelFetch(b,p,0);if(m>.5){vec3 q=texelFetch(w,p,0).rgb;float v=min(q.r,min(q.g,q.b))>.9?k.w:clamp(dot(q,k.xyz),0.,1.);z=mix(z,texelFetch(a,p,0),v);}O=z;}`;
// Перестановка: разница света в плитках прибавляется к карте или вычитается. w — чья это тень (две ближайшие вещи и доля первой), al — кого убрали теперь и кого до этого
export const PATCHV = `precision highp float;in vec3 position;in vec4 c;uniform vec2 dst;uniform float s;flat out ivec2 d;void main(){d=ivec2((c.zw-c.xy)*s);gl_Position=vec4((c.xy+position.xy)*s/dst*2.-1.,0.,1.);}`;
export const BLIT = `precision highp float;precision highp int;precision highp sampler2D;flat in ivec2 d;out vec4 O;uniform sampler2D t;void main(){O=max(texelFetch(t,ivec2(gl_FragCoord.xy)+d,0),0.);}`;
export const PATCH = `precision highp float;precision highp int;precision highp sampler2D;flat in ivec2 d;out vec4 O;uniform sampler2D e,w,al;uniform float s,q;
// q: плавная поправка хранится сеткой 8×8 на плитку и растягивается до размера карты
vec3 F(ivec2 p){return texelFetch(e,p,0).rgb;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy)+d;int S=int(s);vec3 i=texelFetch(w,p*8/S,0).rgb*255.+.5;O=vec4(0.);
 float k=mix(texelFetch(al,ivec2(int(i.g),0),0).r,texelFetch(al,ivec2(int(i.r),0),0).r,floor(i.b)/255.);if(k<.003)return;
 if(q>.5){vec2 f=clamp((vec2(p%S)+.5)*8./s-.5,0.,7.);ivec2 b=ivec2(f),o=p/S*8+b,n=p/S*8+min(b+1,7);vec2 h=f-vec2(b);vec3 v=mix(mix(F(o),F(ivec2(n.x,o.y)),h.x),mix(F(ivec2(o.x,n.y)),F(n),h.x),h.y);O=vec4((v*255.-128.)*(.5/255.)*k,0.);return;}
 ivec2 l=p%S,r=min(min(l,S-1-l),ivec2(3));vec3 c=F(p),a=vec3(0.),m=vec3(0.);
 for(int j=-r.y;j<=r.y;j++)for(int n=-r.x;n<=r.x;n++){vec3 v=F(p+ivec2(n,j)),z=(v-c)*110.,g=exp(-float(n*n+j*j)*.13-z*z);a+=v*g;m+=g;}
 O=vec4((a/m*255.-128.)*(2./255.)*k,0.);}`;
// Доли ламп: где после перестановки стало заметно светлее, место открылось, и свет там делится между лампами как в пустой квартире
export const MIXV = `precision highp float;in vec3 position;in vec4 c;in vec2 e;uniform vec2 dst;uniform float s;flat out ivec2 d,h;void main(){d=ivec2((c.zw-c.xy)*s);h=ivec2((e-c.xy)*s);gl_Position=vec4((c.xy+position.xy)*s/dst*2.-1.,0.,1.);}`;
export const MIXF = `precision highp float;precision highp int;precision highp sampler2D;flat in ivec2 d,h;out vec4 O;uniform sampler2D o,c,f0,f1;uniform float m;
void main(){vec2 p=floor(gl_FragCoord.xy);float v=0.;for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 q=p+vec2(i,j)*.5+.25;v+=texelFetch(c,ivec2((q+vec2(h))*m),0).g-texelFetch(o,ivec2((q+vec2(d))*m),0).g;}
 ivec2 i=ivec2(p);O=mix(texelFetch(f0,i,0),texelFetch(f1,i,0),smoothstep(2.,12.,v*63.75));}`;
// Плитки в листе соседствуют не так, как в атласе: окно симметрично сжимается у края плитки, поэтому перепад яркости не сдвигается
export const TSMOOTH = `precision highp float;precision highp int;precision highp sampler2D;out vec4 O;uniform sampler2D t;uniform int s;
void main(){ivec2 p=ivec2(gl_FragCoord.xy),l=p%s,r=min(min(l,s-1-l),ivec2(4));vec3 c=texelFetch(t,p,0).rgb,a=vec3(0.),w=vec3(0.);
 for(int j=-r.y;j<=r.y;j++)for(int i=-r.x;i<=r.x;i++){vec3 v=texelFetch(t,p+ivec2(i,j),0).rgb,d=(v-c)*102.,g=exp(-float(i*i+j*j)*.11-d*d);a+=v*g;w+=g;}O=vec4(a/w,1.);}`;
export const COPY = `precision highp float;precision highp sampler2D;out vec4 O;uniform sampler2D t;void main(){O=max(texelFetch(t,ivec2(gl_FragCoord.xy),0),0.);}`;
export const DOWN = `precision highp float;in vec2 u;out vec4 O;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=texture(t,u).rgb*4.;c+=texture(t,u+px*vec2(-1.,-1.)).rgb+texture(t,u+px*vec2(1.,-1.)).rgb+texture(t,u+px*vec2(-1.,1.)).rgb+texture(t,u+px).rgb;c/=8.;c=min(c,vec3(40.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=1./(1.+l*.06);}O=vec4(c,1.);}`;
export const UP = `precision highp float;in vec2 u;out vec4 O;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0);for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a))*((i&1)==0?1.6:1.1);c+=texture(t,u+px*d).rgb;}O=vec4(mix(texture(b,u).rgb,c/8.,k),1.);}`;
export const EXPO = `precision highp float;in vec2 u;out vec4 O;uniform sampler2D t,p;uniform float k,reset;void main(){float s=0.,w=0.;for(int y=0;y<6;y++)for(int x=0;x<6;x++){vec2 q=(vec2(x,y)+.5)/6.;vec3 c=texture(t,q).rgb;float l=log(max(dot(c,vec3(.2126,.7152,.0722)),1e-4));float g=1.4-length(q-.5);s+=l*g;w+=g;}float a=exp(s/w);float o=texture(p,vec2(.5)).r;O=vec4(reset>.5?a:mix(o,a,k),0.,0.,1.);}`;
export const FINAL = /* glsl */`
precision highp float;in vec2 u;out vec4 O;uniform sampler2D t,b,e;uniform vec2 px;uniform float uKey,uAd,uLo,uHi,uBloom,uVig,uTime,uFade,uSat,uPk;uniform vec3 uTint;
vec3 agx(vec3 v){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=M*v;v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
 float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.22));v=l+uSat*(v-l);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(I*v,0.,1.);}
void main(){vec3 c=texture(t,u).rgb;vec3 bl=texture(b,u).rgb;c=mix(c,bl,uBloom);float a=texture(e,vec2(.5)).r;float ex=uKey*pow(clamp(a,uLo,uHi),-uAd);c*=ex*uTint;{float y=dot(c,vec3(.2126,.7152,.0722)),k=(1.-smoothstep(.005,.035,a))*(1.-smoothstep(.10,.60,y))*uPk;c=mix(c,y*vec3(.90,1.,1.17),k);}vec2 q=u-.5;c*=1.-uVig*dot(q,q)*1.5;c=agx(c);
 float n=fract(52.9829189*fract(dot(gl_FragCoord.xy+floor(mod(uTime*24.,64.))*5.588,vec2(.06711056,.00583715))));c+=(n-.5)/200.;O=vec4(c*uFade,1.);}`;
export { COMMON };
