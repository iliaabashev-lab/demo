// Материалы считаются видеокартой при загрузке: ни одной картинки, только формулы.
// Каждый материал возвращает цвет, высоту (в миллиметрах) и шероховатость; из высоты строится нормаль и затенение пор.
import * as THREE from 'three';
import { ALB } from './mats.mjs';
const N = /* glsl */`
uniform sampler2D RN;
vec4 rn(ivec2 p,int s){return texelFetch(RN,(p+ivec2(s*37+(p.y>>8)*53,s*91+(p.x>>8)*17))&255,0);}
float h1(ivec2 p,int s){vec4 a=rn(p,s);return a.x*.996+a.y*.0039;}
vec2 h2(ivec2 p,int s){vec4 a=rn(p,s);return vec2(a.x*.996+a.z*.0039,a.y*.996+a.w*.0039);}
ivec2 wr(ivec2 p,ivec2 m){return ivec2(((p.x%m.x)+m.x)%m.x,((p.y%m.y)+m.y)%m.y);}
float ns(vec2 p,ivec2 per,int s){vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);ivec2 q=ivec2(i);
#define G(a) dot(rn(wr(q+a,per),s).zw*2.-1.,f-vec2(a))
return 1.75*mix(mix(G(ivec2(0,0)),G(ivec2(1,0)),u.x),mix(G(ivec2(0,1)),G(ivec2(1,1)),u.x),u.y);}
float fb(vec2 p,ivec2 per,int s,int o){float a=.5,r=0.;for(int i=0;i<o;i++){r+=a*ns(p,per,s+i*7);p*=2.;per*=2;a*=.5;}return r;}
vec4 wo(vec2 p,ivec2 per,int s,float j){vec2 i=floor(p),f=p-i;float a=9.,b=9.;vec2 id=vec2(0),d=vec2(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,per);vec2 o=vec2(g)+.5+(h2(c,s)-.5)*j-f;float l=dot(o,o);if(l<a){b=a;a=l;id=h2(c,s+9);d=o;}else if(l<b)b=l;}return vec4(sqrt(a),sqrt(b),id.x,id.y);}
float edge(vec2 p,ivec2 per,int s,float j){vec2 i=floor(p),f=p-i;vec2 m=vec2(0);float a=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y);vec2 o=vec2(g)+.5+(h2(wr(ivec2(i)+g,per),s)-.5)*j-f;float l=dot(o,o);if(l<a){a=l;m=o;}}float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){ivec2 g=ivec2(x,y);vec2 o=vec2(g)+.5+(h2(wr(ivec2(i)+g,per),s)-.5)*j-f;if(dot(o-m,o-m)>1e-4)e=min(e,dot(.5*(o+m),normalize(o-m)));}return e;}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float line(float x,float w){return 1.-smoothstep(w*.4,w,abs(x));}
struct S{vec3 c;float h;float r;};
// рисунок среза ствола: x — тёмная линия кольца, y — широкие ленты тона вдоль колец. cr 1 — тангенциальный срез с «пламенем», 0 — прямое волокно; xx — метры от середины доски, ky — доля длины
vec2 crown(float xx,float ky,float fp,float cr,float dens,float d0,float da,int s){float n1=ns(vec2(xx*14.+fp*5.+3.,ky*7.),ivec2(512,7),s),n2=ns(vec2(xx*45.+fp*9.+7.,ky*19.),ivec2(512,19),s+1);
  float d=d0+da*cos(6.2832*(ky+fp*.37))+.010*n1,R=mix(xx+.0085*n1+.0016*n2+.16*d,sqrt(xx*xx+d*d)+.0050*n1+.0017*n2,cr)*dens,f=fract(R),id=h1(ivec2(int(floor(R))+40*int(fp)+400,9),s+2);
  return vec2(pow(f,2.2)*(1.-ss(.84,1.,f))*(.24+.76*id*id),ns(vec2(R*.135+fp*7.+20.,ky*3.),ivec2(512,3),s+3));}
// древесина: x поперёк волокна, y вдоль, в метрах; o — сдвиг доски; per — период тайла в клетках шума
vec4 wood(vec2 p,vec2 T,vec2 o,int s,float cath){
  vec2 k=p/T;ivec2 P1=max(ivec2(round(T*vec2(5.,.9))),ivec2(1)),P2=max(ivec2(round(T*vec2(19.,2.2))),ivec2(1));
  float w=ns(k*vec2(P1)+o,P1,s),w2=ns(k*vec2(P2)+o,P2,s+3);
  float x=p.x+cath*(.020*w+.0042*w2)+o.x*.413;
  float NR=round(T.x*178.);ivec2 PV=max(ivec2(round(T.x*24.),round(T.y)),ivec2(1));
  float R=x*NR/T.x+1.7*ns(vec2(x/T.x*float(PV.x),k.y*float(PV.y)+o.y),PV,s+5);
  int ri=int(mod(floor(R),NR));float f=fract(R),id=h1(ivec2(ri,s),5);
  float ring=pow(f,2.4)*(1.-ss(.86,1.,f))*(.22+.78*id*id);
  ivec2 PB=max(ivec2(round(T.x*8.),round(T.y*.9)),ivec2(1)),PC=max(ivec2(round(T.x*31.),round(T.y*1.3)),ivec2(1));
  float big=.72*ns(vec2(x/T.x*float(PB.x),k.y*float(PB.y)+o.y),PB,s+19)+.42*ns(vec2(x/T.x*float(PC.x),k.y*float(PC.y)+o.y),PC,s+23);
  ivec2 PF=ivec2(round(T*vec2(560.,5.)));float fib=.6*ns(k*vec2(PF)+o,PF,s+11)+.4*ns(k*vec2(PF/2)+o,PF/2,s+13);
  float pore=clamp(.35+.5*ring+.25*fib,0.,1.);
  return vec4(ring,fib,pore,big);
}
`;
const CREASE = /* glsl */`float dv0(float n){return 1.-smoothstep(0.,.035,abs(n));}
`;
const VEIN = /* glsl */`
float dv(float n){return abs(n)/max(length(vec2(dFdx(n),dFdy(n))),1e-5);}
float vn1(float D,float w,float mm){float a=clamp(w/mm,0.,1.);w=max(w,mm);return (1.-smoothstep(w*.42,w*.5+mm*.75,D))*a;}
`;
const YARN = /* glsl */`
// нить: c — поперёк (−1…1), lp — доля длины тайла, sd — случайный сдвиг, nt — оборотов скрутки на тайл, pl — прядей.
// x — высота круглой нити с канавками между прядями, y — отдельные волокна вдоль скрутки (−1…1), z — выпуклость пряди
vec3 yarn(float c,float lp,float sd,float nt,float pl,int s){float z=sqrt(max(0.,1.-c*c)),th=asin(clamp(c,-.999,.999))*.3183;float u=lp*nt+th+sd,q=(fract(u*pl)-.5)*2.,ply=sqrt(max(0.,1.-q*q*.94));
  float f=.62*ns(vec2((lp*nt+th*1.35)*pl*5.+sd*31.,lp*nt+sd*17.),ivec2(int(nt*pl*5.),int(nt)),s)+.38*ns(vec2((lp*nt+th*1.2)*pl*11.+sd*13.,lp*nt*2.+sd*7.),ivec2(int(nt*pl*11.),int(nt*2.)),s+1);return vec3(z*(.66+.34*ply),f,ply);}
// ворс: отдельные выбившиеся волоски, x — покрытие
float hairs(vec2 q,ivec2 per,int s,float len,float w){vec2 i=floor(q),f=q-i;float m=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,per);vec2 r=h2(c,s),t=h2(c,s+3),d=f-vec2(g)-r;float a=6.2832*t.x,X=d.x*cos(a)+d.y*sin(a),Y=d.y*cos(a)-d.x*sin(a);Y-=(t.y-.5)*1.5*X*X;m=max(m,(1.-smoothstep(w*.4,w,abs(Y)))*(1.-smoothstep(len*.5,len,abs(X))));}return m;}
// петли букле: x — высота, y — волокно, z — тон петли
vec3 curl(vec2 q,ivec2 per,int s,float lift){vec2 i=floor(q),f=q-i;vec3 o=vec3(-1.,0.,0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,per);vec2 r=h2(c,s),t=h2(c,s+3);vec2 d=f-vec2(g)-.5-(r-.5)*.9;float a0=6.2832*t.x;d=vec2(d.x*cos(a0)+d.y*sin(a0),d.y*cos(a0)-d.x*sin(a0));d.y*=1.10+.95*r.x*r.x;d.x*=1.-.22*r.x;float L=length(d),R0=.30+.13*t.y,W=.150+.035*r.y,cc=(L-R0)/W;if(abs(cc)<1.){float an=atan(d.y,d.x)*.15915;vec3 w=yarn(cc,an+.5,r.x*9.,6.,2.,s+7);float h=w.x*.55+.34*sin(6.2832*an+t.y*20.)+lift+.22*(r.y-.5);if(h>o.x)o=vec3(h,w.y,r.x-.5+.5*(w.z-.8));}}return o;}
`;
const LEAF = /* glsl */`
// лист в метрах: x — расстояние до края, y — доля длины, z — отступ от жилки
vec3 leaf(vec2 o,float an,float L,float w,float bd){float c=cos(an),s=sin(an);vec2 q=vec2(o.x*c+o.y*s,-o.x*s+o.y*c);float u=q.x/L;q.y+=bd*L*u*u;float t=clamp(u,0.,1.);float hw=w*sin(3.1416*pow(t,.78))*(1.-.18*t);float e=max(-q.x,q.x-L);return vec3(max(abs(q.y)-hw,e),u,q.y);}
// ветвь с очерёдными листьями: x — край ближайшего листа, y — доля длины, z — жилка, w — стебель
vec4 bough(vec2 p,vec2 T,float X,float amp,float n,float ph,float M,float L,int s){vec4 r=vec4(9.);float P=T.y/M;float w=6.2832*n/T.y;
  float sx=X+amp*sin(p.y*w+ph)+amp*.35*sin(p.y*w*2.+ph*1.7);r.w=abs(mod(p.x-sx+T.x*.5,T.x)-T.x*.5);
  int j0=int(floor(p.y/P));for(int d=-4;d<=1;d++){int j=j0+d,jm=((j%int(M))+int(M))%int(M);vec2 a=h2(ivec2(jm,s),s+3),b=h2(ivec2(jm,s+50),s+5);float y=(float(j)+.5+.28*(a.x-.5))*P;float bx=X+amp*sin(y*w+ph)+amp*.35*sin(y*w*2.+ph*1.7);vec2 o=vec2(mod(p.x-bx+T.x*.5,T.x)-T.x*.5,p.y-y);if((jm&1)==1)o.x=-o.x;
    vec3 l=leaf(o,.94+.52*(a.y-.5),L*(.66+.62*b.x),L*(.066+.026*b.y)*(1.25-.5*b.x),.20+.34*(b.y-.5));if(l.x<r.x)r.xyz=l;}return r;}
`;
// [размер тайла в метрах x,y; разрешение; сила рельефа; код]
const T = {
  // шпон американского ореха: листы по 155 мм сложены книжкой (каждый второй — зеркало соседа), часть листов с «пламенем» тангенциального среза,
  // часть с прямым волокном; тёмные ленты идут вдоль колец, поверх лёгкая поперечная волна
  walnut: [[1.24, 2.7], [2048, 1024], 1, `vec2 k=p/T;float lf=p.x/.155;int li=int(floor(lf));float u=lf-floor(lf),e=u*155.;e=min(e,155.-e);if(li%2==1)u=1.-u;int pr=li/2;float fp=float(pr);vec4 w=wood(p,T,vec2(h1(ivec2(pr,3),2)*7.,h1(ivec2(li,4),2)*9.),3,.85);
   float ca=h1(ivec2(pr,6),3),x0=(h1(ivec2(pr,7),5)-.5)*.045,xx=(u-.5)*.155-x0,n1=ns(vec2(u*2.2+fp*5.,k.y*7.),ivec2(64,7),31),n2=ns(vec2(u*7.+fp*9.,k.y*19.),ivec2(64,19),32);
   float d=.052+.047*cos(6.2832*(k.y+h1(ivec2(pr,8),6)))+.010*n1;float R=ca>.42?sqrt(xx*xx+d*d)*176.+.9*n1+.30*n2:(xx+.0085*n1+.0016*n2+.16*d)*176.;
   float f=fract(R),id=h1(ivec2(int(floor(R))+40*pr+400,9),5),ring=pow(f,2.2)*(1.-ss(.84,1.,f))*(.24+.76*id*id);float W=.72*ns(vec2(R*.135+fp*7.+20.,k.y*3.),ivec2(64,3),33)+.45*w.w,ch=ns(vec2(u*3.+fp*11.,k.y*64.+1.2*n1),ivec2(64,64),35);
   float tl=h1(ivec2(li,5),7)-.5;s.c=A*(1.075+.055*tl+.155*W-.37*ring+.060*w.y+.026*ch);float dk=ss(.10,.72,W*.85+ring*.30);s.c=mix(s.c,A*vec3(.63,.580,.545),.50*dk);s.c*=mix(vec3(1.),vec3(1.05,1.005,.94),ss(-.12,-.62,W));s.c*=1.-.12*ss(.50,.10,e);s.h=-.022*ring+.012*w.y-.03*ss(.5,.1,e);s.r=.50+.06*ring-.025*W-.015*ch;`],
  slab: [[1, 1], [1024, 2048], 1, `vec2 q=vec2(p.x*.62,p.y*2.06);vec2 TT=vec2(.62,2.06);vec4 w=wood(q,TT,vec2(3.3,1.7),21,1.5);float e=ss(.13,0.,p.x+.03*ns(vec2(p.y*7.,1.),ivec2(7,9),4));vec2 cw=crown(q.x-.30,p.y,2.,1.,118.,.128,.085,81);s.c=A*(1.07+.10*w.w+.10*cw.y-.13*w.x-.29*cw.x+.055*w.y);s.c=mix(s.c,A*vec3(.66,.61,.58),.45*ss(.16,.76,(w.w*.45+cw.y*.55)*.9+cw.x*.32));s.c=mix(s.c,A*vec3(1.55,1.58,1.50),e*.55);s.h=-.012*w.x-.016*cw.x+.012*w.y;s.r=.50+.02*w.x+.045*cw.x;`],
  floorWood: [[1.52, 3.0], [2048, 2048], 1, `float n=8.,x=p.x/T.x*n;int i=int(floor(x));float fx=x-floor(x);float off=fract(float(i)*.618)*1.5;float y=(p.y+off)/1.5;int j=int(floor(y));float fy=y-floor(y);ivec2 id=ivec2(i%8,((j%2)+2)%2);float r=h1(id,2),r2=h1(id,3);vec2 q=vec2(p.x,p.y);vec4 w=wood(q,T,vec2(r*9.,r2*7.),40,.40+.5*r2);
   float fcr=step(.52,r2);vec2 cw=crown((fx-.5-.28*(r-.5))*.19,fy,floor(r*97.),fcr,150.,.064,.057,41);float fl=ss(.50,.82,ns(p/T*vec2(420.,96.),ivec2(420,96),71))*(1.-fcr);
   s.c=A*(.91+.20*r)*(1.05+.09*w.w+.075*cw.y-.12*w.x-.235*cw.x+.05*w.y+.045*fl);s.c=mix(s.c,s.c*vec3(1.03,.985,.93),r2);float dx=min(fx,1.-fx)*190.,dy=min(fy,1.-fy)*1500.,d=min(dx,dy);float g=ss(1.6,.5,d);s.c*=1.-.72*g;s.h=-.018*w.x-.020*cw.x+.014*w.y-.5*ss(2.6,.6,d);s.r=.50+.03*w.x+.045*cw.x-.03*fl+.2*g;`],
  deck: [[.96, 2.0], [512, 1024], 1, `float x=p.x/.12;int i=int(floor(x));float fx=(x-floor(x))*120.;float r=h1(ivec2(i,1),2);vec4 w=wood(p,T,vec2(r*8.,r*5.),60,.5);s.c=A*(.87+.24*r)*(1.03+.16*w.w-.28*w.x+.06*w.y);float d=min(fx,120.-fx),g=ss(3.4,2.,d);s.c*=1.-.9*g;s.h=-.03*w.x-2.*ss(4.,2.,d)+.25*sin(fx*6.2832/7.5)*ss(5.,8.,d);s.r=.62;`],
  slate: [[1.2, 2.4], [1024, 2048], 1, `vec2 q=p/vec2(.6,1.2);ivec2 id=ivec2(floor(q));vec2 f=(q-floor(q))*vec2(600.,1200.);float r=h1(id,2);vec2 o=vec2(r*7.,h1(id,4)*9.);float a=fb(p*2.5+o,ivec2(99),7,5),b=fb(p*vec2(1.7,9.)+o+a*.7,ivec2(99),9,4);float g=ns(p*430.,ivec2(99999),3);s.c=A*(1.+.05*(r-.5)+.26*a+.16*b+.035*g);float d=min(min(f.x,600.-f.x),min(f.y,1200.-f.y)),gr=ss(1.5,.7,d);
   // тонкие косые прожилки: толщина в миллиметрах, рвутся и затухают, есть не на каждой плите
   float mm=1200./RESX;vec2 m=p+o,k=vec2(m.x*.82+m.y*.57,m.y*.82-m.x*.57);vec2 wb=vec2(fb(m*6.,ivec2(199),21,4),fb(m*6.+.5,ivec2(199),22,4)),wc=vec2(fb(m*26.,ivec2(499),23,3),fb(m*26.+.5,ivec2(499),24,3));
   float n1=ns(k*vec2(3.1,.42)+wb*.10+wc*.020,ivec2(99),13),n2=ns(k*vec2(5.2,1.0)+wb*.15+wc*.032+3.7,ivec2(99),14);float ed=ss(3.,7.,d);
   float m1=ss(-.05,.40,fb(m*2.2,ivec2(99),15,3)+.5*(r-.5)),m2=ss(.10,.45,fb(m*3.4+2.,ivec2(99),16,3)+.4*(r-.5)),tv=clamp(.5+fb(m*11.,ivec2(199),17,3),0.,1.);
   float v=vn1(dv(n1)*mm,(.35+1.1*tv*tv)*m1,mm),v2=vn1(dv(n2)*mm,(.30+.5*tv)*m2,mm);s.c=mix(s.c,A*vec3(1.75,1.70,1.62),ed*clamp(v*.50+v2*.30,0.,.6));s.c=mix(s.c,A*.55,gr);s.h=.05*a+.012*g-.5*ss(2.4,.8,d);s.r=.40+.10*b+.4*gr;`],
  plaster: [[1.6, 1.6], [512, 512], 1, `float a=fb(p*5.,ivec2(8),1,4),b=fb(p*vec2(26.25,10.),ivec2(42,16),5,3);s.c=A*(1.+.022*a+.012*b);s.h=.10*b+.05*a;s.r=.86;`],
  // обои «плетение»: горизонтальные волокна разной толщины на бумажной основе, полотно 0,91 м
  weave: [[.91, .60], [2048, 2048], 1.7, `vec2 k=p/T;float n=176.;float y=k.y*n+.95*ns(vec2(k.x*2.,k.y*37.),ivec2(2,37),3)+.16*ns(vec2(k.x*31.,k.y*73.),ivec2(31,73),8);float i=floor(y),f=fract(y)-.5;int r=int(mod(i,n));float a1=h1(ivec2(r,11),2),a2=h1(ivec2(r,12),4),a3=h1(ivec2(r,13),6);
   float a=ns(vec2(k.x*9.,float(r)+.5),ivec2(9,176),5),b=ns(vec2(k.x*41.,float(r)+.5),ivec2(41,176),6),w=.415+.055*a1+.075*a+.03*b;float c=f/w;
   vec3 tw=yarn(c,k.x,a1*7.,100.+floor(a3*4.)*10.,2.,9);float z=sqrt(max(0.,1.-c*c));float fl=ns(vec2(k.x*26.+a1*9.,k.y*1500.),ivec2(26,1500),7),fl2=ns(vec2(k.x*90.+a2*5.,k.y*900.),ivec2(90,900),17);
   float ribbon=step(.58,a2);float hh=mix(tw.x,pow(z,.62)*(.80+.10*fl),ribbon),fi=mix(tw.y,fl+.5*fl2,ribbon),in1=step(abs(c),1.);
   float cx=k.x*48.,ci=floor(cx),cf=(fract(cx)-.5-.34*ns(vec2(k.y*9.,ci+.5),ivec2(9,48),15)-.10*(h1(ivec2(r,int(ci)),19)-.5))/.026;float up=step(.62,h1(ivec2(r,int(ci)),25));float wz=sqrt(max(0.,1.-cf*cf))*step(abs(cf),1.)*(up>.5?1.:.0);
   float shw=ss(3.4,1.,abs(cf))*(up>.5?1.:0.);hh*=1.-.13*shw;
   float tone=1.02+.13*(a1-.5)-.12*ss(.90,1.,a3)+.06*a;vec3 tint=mix(vec3(1.02,1.,.965),vec3(.985,1.,1.02),a3);
   s.c=A*1.06*mix(.78,1.,in1*ss(0.,.42,hh))*mix(vec3(1.),tone*tint*(.80+.27*hh+.085*fi),in1);s.c=mix(s.c,A*.99*(.76+.24*wz),wz>.05?.80:0.);s.c*=1.+.02*fb(k*vec2(4.,3.),ivec2(4,3),21,3);
   float hr=hairs(k*vec2(150.,99.),ivec2(150,99),31,.85,.035);s.c*=1.+.10*hr*in1;float d=min(p.x,T.x-p.x),sm=ss(.0009,.0003,d);s.c*=1.-.16*sm;s.h=.52*hh*in1+.034*fi*in1+.09*wz+.034*hr-.13*sm;s.r=.82+.06*(1.-hh);`],
  // обои «ветви»: рисунок тон в тон, листья чуть глаже фона и ловят скользящий свет; полотно 0,53 м, повтор рисунка 1,28 м
  bough: [[1.06, 1.28], [2048, 2048], 1, `vec2 k=p/T;float pa=ns(k*vec2(530.,60.),ivec2(530,60),1),pb=ns(k*vec2(50.,640.),ivec2(50,640),2),pc=ns(k*420.,ivec2(420),3);float pp=.5*pa+.5*pb+.35*pc;s.c=A*(1.+.013*pp+.012*fb(k*3.,ivec2(3),4,3));s.h=.007*pp;s.r=.86;
   vec4 q[6];q[0]=bough(p,T,.30,.060,1.,2.1,26.,.120,70);q[1]=bough(p,T,.84,.066,1.,4.9,26.,.124,80);q[2]=bough(p,T,.05,.070,1.,.4,24.,.130,90);q[3]=bough(p,T,.58,.064,1.,3.6,24.,.134,100);q[4]=bough(p,T,.20,.074,1.,5.3,22.,.142,110);q[5]=bough(p,T,.73,.070,1.,1.5,22.,.146,120);
   for(int i=0;i<6;i++){int ly=i/2;bool fr=ly==2;vec4 l=q[i];float m=ss(.0004,-.0004,l.x),sm=ss(.0012,.0005,l.w);vec3 tn=ly==2?vec3(.812,.790,.748):ly==1?vec3(.900,.886,.860):vec3(.956,.950,.938);s.c*=1.-(ly==2?.050:.028)*ss(.0055,0.,l.x);float sd=l.z>0.?1.:0.;float g=mix(.965,1.035,l.y)*(1.+.030*(sd-.5))*(1.+.02*pp);vec3 lc=A*tn*g;float rib=ss(.00075,.0002,abs(l.z))*ss(1.,.80,l.y)*ss(-.01,.04,l.y);float vn=ss(.10,.0,abs(fract((l.y*.09+abs(l.z)*1.1)/.0068)-.5))*.35;lc=mix(lc,A*(fr?vec3(.915,.895,.86):vec3(.965,.957,.94)),rib*.85+vn*(fr?.30:.18));float ed=ss(.0011,.0002,abs(l.x+.0005));lc=mix(lc,A*(fr?vec3(.90,.878,.84):vec3(.955,.945,.925)),ed*.55*m);
     float st=max(m,sm);vec3 cc=mix(A*tn*.97,lc,m);s.c=mix(s.c,cc,st);s.h=mix(s.h,(fr?.075:.040)+.012*pp-.035*rib,st);s.r=mix(s.r,fr?.60:.72,st);}
   float d=min(mod(p.x,.53),.53-mod(p.x,.53));float sj=ss(.0008,.0003,d);s.c*=1.-.09*sj;s.h-=.05*sj;`],
  // обои «полоса»: тонкие вертикальные нити, как у шёлковой ткани; полотно 0,53 м
  reed: [[.53, .53], [2048, 1024], 1, `vec2 k=p/T;float n=204.;float x=k.x*n+.55*ns(vec2(k.x*51.,k.y*2.),ivec2(51,2),3)+.10*ns(vec2(k.x*102.,k.y*19.),ivec2(102,19),8);float i=floor(x),f=fract(x)-.5;int r=int(mod(i,n));float a1=h1(ivec2(r,21),2),a2=h1(ivec2(r,22),4);float a=ns(vec2(float(r)+.5,k.y*7.),ivec2(204,7),5),w=.44+.05*a1+.05*a,c=f/w;
   vec3 t=yarn(c,k.y,a1*7.,76.+floor(a2*4.)*8.,2.,9);float in1=step(abs(c),1.),bd=ns(vec2(k.x*17.,.5),ivec2(17,1),12);
   s.c=A*(1.03+.075*bd)*mix(.70,1.,in1*ss(0.,.45,t.x))*mix(1.,(1.+.11*(a1-.5)-.10*ss(.9,1.,a2)+.05*a)*(.83+.24*t.x+.07*t.y),in1);float hr=hairs(k*vec2(90.,90.),ivec2(90),31,.85,.03);s.c*=1.+.08*hr;
   float e=min(p.x,T.x-p.x),sj=ss(.0008,.0003,e);s.c*=1.-.10*sj;s.h=.55*t.x*in1+.03*t.y*in1+.04*hr-.05*sj;s.r=.76+.06*(1.-t.x);`],
  // декоративная штукатурка: перекрывающиеся мазки кельмы с тонким наплывом по краю, песок в связующем, мягкие облака тона
  stucco: [[1.6, 1.6], [1024, 1024], 1, `vec2 k=p/T;float a=fb(k*3.,ivec2(3),1,5),m=fb(k*9.+a*.5,ivec2(9),5,4),g=ns(k*620.,ivec2(620),15),g2=ns(k*260.,ivec2(260),16);vec2 wv=vec2(ns(k*22.,ivec2(22),21),ns(k*22.+.5,ivec2(22),22))*.006+vec2(ns(k*90.,ivec2(90),23),ns(k*90.+.5,ivec2(90),24))*.0014;
   vec2 q=k*9.,i=floor(q);float best=-1.,rg=0.,tn=0.,dr=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){ivec2 c=ivec2(i)+ivec2(x,y),w=wr(c,ivec2(9));vec2 r=h2(w,31),r2=h2(w,32);float pr=h1(w,33);vec2 d=(vec2(c)+.5+(r-.5)*.9)/9.*T-p+wv;float an=(r2.x-.5)*2.3+(r2.y>.5?0.:1.5708),cs=cos(an),sn=sin(an);d=vec2(cs*d.x+sn*d.y,cs*d.y-sn*d.x);d.y+=(r.x-.5)*2.6*d.x*d.x;
   float L=mix(.17,.29,r2.y),W=mix(.070,.120,r.y),e=min(L-abs(d.x),W-abs(d.y));if(e>0.&&pr>best){best=pr;float up=ss(-.3,.9,d.y/W*(r.x>.5?1.:-1.));rg=exp(-e*1000./2.4)*up*mix(.25,1.,h1(w,34));tn=(h1(w,35)-.5)*ss(0.,.045,e);dr=(ns(vec2(d.x*5.,d.y*85.)+r*40.,ivec2(9999),36)+.6*ns(vec2(d.x*9.,d.y*230.)+r*70.,ivec2(9999),37))*ss(-.25,.45,ns(d*9.+r*30.,ivec2(9999),38));}}
   vec4 u=wo(k*vec2(150.,170.),ivec2(150,170),8,1.);float pt=ss(.06+.22*u.w*u.w,.03,u.x)*step(.992-.045*ss(.05,.45,m),u.z);
   s.c=A*(1.+.13*a+.085*m+.095*tn+.018*dr+.018*g+.012*g2+.030*rg)*(1.-.14*pt);s.c*=mix(vec3(1.010,1.,.982),vec3(.994,1.,1.012),ss(-.4,.4,a-m));s.h=.30*rg+.22*tn+.040*dr+.035*g+.05*g2+.36*m-.35*pt;s.r=.84-.10*ss(-.2,.5,tn+.5*m)+.04*g2;`],
  // ригельный кирпич ручной формовки 290 × 40 мм: свой тон у каждого, складки глины, неровный край, утопленный песчаный шов
  brick: [[1.2, 1.2], [1024, 1024], 1, `vec2 k=p/T;vec2 wv=vec2(ns(k*40.,ivec2(40),21),ns(k*40.+.5,ivec2(40),22))*.0011+vec2(ns(k*130.,ivec2(130),23),ns(k*130.+.5,ivec2(130),24))*.0006;vec2 q=p+wv;float ry=floor(q.y/.05);int rw=int(mod(ry+24.,24.));float of=h1(ivec2(rw,3),4),bx=q.x/.30+of,ix=floor(bx);ivec2 id=ivec2(int(mod(ix+8.,4.)),rw);vec2 f=vec2((bx-ix)*.30,q.y-ry*.05);vec2 r=h2(id,5),r2=h2(id,6);
   vec2 hs=vec2(.1455-.0015*r.x,.0205-.0010*r.y),c=f-vec2(.15,.025)-(r2-.5)*vec2(.002,.0012),dd=abs(c)-hs+.004;float e=-(length(max(dd,0.))+min(max(dd.x,dd.y),0.)-.004)*1000.;float n=fb(k*vec2(26.,60.)+r*0.,ivec2(26,60),7,4),n2=ns(k*vec2(40.,150.),ivec2(40,150),9),g=ns(k*560.,ivec2(560),15),bk=ss(-.3,1.1,e+1.1*n);
   vec4 u=wo(k*vec2(95.,150.),ivec2(95,150),8,1.);float ho=ss(.08+.30*u.w*u.w*u.w,.04+.08*u.w,u.x+.10*n2)*step(.93-.12*r2.x,u.z)*bk,fo=ss(.30,.05,abs(n+.12*n2))*bk*step(.35,r2.y);
   vec3 b=A*(.80+.42*r.x)*mix(vec3(1.07,.99,.90),vec3(.97,1.005,1.04),r.y);b=mix(b,A*vec3(.62,.54,.47),.55*step(.90,r2.x));b*=1.+.17*n+.05*n2+.05*g-.10*fo;b*=(1.-.36*ho)*(1.-.05*ss(2.2,0.,e));
   vec3 mo=A*vec3(.88,.90,.90)*(1.+.10*g+.08*n)*(.66+.14*ss(0.,-4.,e));s.c=mix(mo,b,bk);s.h=mix(-3.0+.30*g+.5*n2,.75*(r2.y-.5)+.85*n+.16*n2+.09*g-.32*fo-.9*ho-.9*ss(2.6,0.,e),bk);s.r=mix(.95,.82+.05*n,bk);`],
  // бетон: облачный тон с потёками и высолами, редкие раковины кучками
  concrete: [[1.8, 1.8], [1024, 1024], 1, `vec2 k=p/T;vec2 wv=vec2(fb(k*6.,ivec2(6),21,4),fb(k*6.+.37,ivec2(6),22,4));
   float a=fb(k*3.+wv*.4,ivec2(3),1,5),m=fb(k*8.+wv*1.15,ivec2(8),5,5),b=fb(k*38.,ivec2(38),13,3),fg=ns(k*620.,ivec2(620),15),wh=fb(k*10.+wv*1.3+.2,ivec2(10),41,5),cl=ss(.02,.50,fb(k*7.+3.1,ivec2(7),11,4)+.12);
   vec2 j=vec2(ns(k*400.,ivec2(400),12),ns(k*400.+.5,ivec2(400),13))*.0010+vec2(ns(k*150.,ivec2(150),14),ns(k*150.+.5,ivec2(150),15))*.0024;vec4 w=wo((k+j/T)*52.,ivec2(52),7,1.);float q1=fract(w.z*17.3),r1=mix(.030,.120,q1*q1*q1*q1),p1=ss(r1,r1*.45,w.x)*step(.955-.40*cl,w.z);
   s.c=A*(1.02+.10*a+.21*m+.055*b+.040*fg)*mix(vec3(1.020,1.,.972),vec3(.990,1.,1.008),ss(-.35,.35,a+.5*wh));s.c=mix(s.c,A*vec3(1.20,1.19,1.17),.42*ss(.12,.52,wh));s.c*=1.-.44*p1;s.h=.09*b+.12*m+.010*fg-1.05*p1;s.r=.80-.13*ss(-.05,.45,m)-.06*ss(.1,.5,wh)+.12*p1;`],
  // камень: тёплая тёмная основа с облаками и кристаллом, жилы заданы в миллиметрах, утончаются к концам и нигде не расплываются в пятна
  marble: [[2.4, 2.4], [2048, 2048], 1, `vec2 k=p/2.4;float mm=2400./RESX;vec2 wa=vec2(fb(k*3.,ivec2(3),1,5),fb(k*3.+.37,ivec2(3),2,5));vec2 q=k+wa*.050;vec2 d=vec2(q.x+q.y,q.x-q.y);vec2 wb=vec2(fb(k*16.,ivec2(16),6,4),fb(k*16.+.5,ivec2(16),7,4));vec2 wc=vec2(fb(k*48.,ivec2(48),8,3),fb(k*48.+.5,ivec2(48),9,3));
   float cl=fb(k*4.+wa*1.2,ivec2(4),4,5),c2=fb(k*11.+wa*2.,ivec2(11),17,4),cr=ns(k*300.,ivec2(300),18),c3=ns(k*vec2(130.)+wb*2.,ivec2(130),19);
   float n1=ns(d*vec2(4.,1.)+wb*.060+wc*.010,ivec2(4,1),11),n2=ns(d*vec2(5.,2.)+wb*.074+wc*.013+.3,ivec2(5,2),12),n3=ns(d*vec2(13.,4.)+wb*.150+wc*.026,ivec2(13,4),13),n4=ns(d*vec2(-3.,6.)+wb*.110+wc*.019,ivec2(3,6),14),n5=ns(d*vec2(9.,-7.)+wb*.140+wc*.026,ivec2(9,7),16);
   float D1=dv(n1)*mm,D2=dv(n2)*mm,D3=dv(n3)*mm,D4=dv(n4)*mm,D5=dv(n5)*mm;
   float m1=ss(-.22,.30,fb(k*3.+4.1,ivec2(3),21,3)),m2=ss(-.02,.40,fb(k*4.+2.7,ivec2(4),22,3)),m3=ss(-.05,.35,fb(k*6.+6.2,ivec2(6),23,3)),m4=ss(.08,.42,fb(k*5.+1.2,ivec2(5),26,3)),m5=ss(.02,.38,fb(k*7.+3.3,ivec2(7),27,3));float tv=clamp(.5+fb(k*9.,ivec2(9),24,3),0.,1.);
   float w1=(.8+4.2*pow(tv,2.6))*m1,w2=(.6+1.9*tv*tv)*m2,w3=(.45+.75*tv)*m3,w4=(.6+1.7*tv*tv)*m4,w5=(.40+.5*tv)*m5;
   float v1=vn1(D1,w1,mm),v2=vn1(D2,w2,mm),v3=vn1(D3,w3,mm),v4=vn1(D4,w4,mm),v5=vn1(D5,w5,mm);
   float hl=exp(-D1/11.)*m1*.62+exp(-D2/7.)*m2*.34+exp(-D4/8.)*m4*.30;hl*=.72+.9*c2;
   s.c=A*(1.+.42*cl+.30*c2+.075*c3+.055*cr);s.c=mix(s.c,s.c*vec3(1.10,1.,.88),ss(-.1,.5,cl));s.c+=A*vec3(1.05,.92,.76)*max(0.,hl)*.95;
   vec3 iv=vec3(.62,.555,.455),go=vec3(.42,.265,.125);float gm=ss(-.05,.28,fb(k*4.+9.,ivec2(4),25,2));float in1=.80+.55*c2+.16*c3;
   s.c=mix(s.c,mix(iv,go,gm*.35)*in1,clamp(v1*.88,0.,.92));s.c=mix(s.c,mix(iv,go,gm*.85)*in1,v2*.62);s.c=mix(s.c,mix(iv,go,.35+.5*gm),v3*.34);s.c=mix(s.c,go*in1*1.05,v4*.58);s.c=mix(s.c,mix(iv,go,.5),v5*.22);
   s.h=0.;s.r=.15+.03*cl+.05*v1+.012*cr;`],
  boucle: [[.20, .20], [1536, 1536], 2., `vec2 k=p/.20;vec2 wa=.010*vec2(ns(k*9.,ivec2(9),40),ns(k*9.,ivec2(9),50));vec3 a=curl((k+wa)*21.,ivec2(21),1,.0),b=curl((k+wa)*25.+.37,ivec2(25),11,.10),c=curl((k-wa)*30.+.71,ivec2(30),21,.16);vec3 m=a;if(b.x>m.x)m=b;if(c.x>m.x)m=c;float h=clamp(m.x*.5+.42,0.,1.1);
   float hr=hairs(k*70.,ivec2(70),31,.9,.05);h=max(h,.80*hr*ss(.2,.6,h+.3));s.c=A*(.900+.235*h)*(1.+.10*m.y+.11*m.z+.06*hr)*(1.+.045*fb(k*3.,ivec2(3),31,3));s.h=1.75*h+.050*m.y+.06*hr;s.r=.95;`],
  linen: [[.20, .20], [1024, 1024], 1, `vec2 n=vec2(200.);vec2 k=p/T;vec2 q=k*n;float i=floor(q.x),j=floor(q.y);float sx=ns(vec2(i+.5,k.y*11.),ivec2(int(n.x),11),1),sy=ns(vec2(k.x*11.,j+.5),ivec2(11,int(n.y)),2),hx=h1(ivec2(int(i),1),5),hy=h1(ivec2(int(j),2),5);float up=mod(i+j,2.);float t=up<.5?sx+.9*(hx-.5):sy+.9*(hy-.5);float cr=fb(k*vec2(3.,4.),ivec2(3,4),14,4);s.c=A*(1.+.075*t+.018*cr);s.h=.03*t+.55*cr;s.r=.90;`],
  fabric: [[.24, .24], [1024, 1024], 1, `vec2 n=vec2(160.);vec2 k=p/T;vec2 q=k*n;float i=floor(q.x),j=floor(q.y);float sx=ns(vec2(i+.5,k.y*9.),ivec2(int(n.x),9),1),sy=ns(vec2(k.x*9.,j+.5),ivec2(9,int(n.y)),2),hx=h1(ivec2(int(i),1),5),hy=h1(ivec2(int(j),2),5);float up=mod(i+j,4.);float t=up<2.?sx+1.3*(hx-.5):sy+1.3*(hy-.5);s.c=A*(1.+.085*t+.03*fb(k*3.,ivec2(3),14,3));s.h=.04*t+.35*fb(k*4.,ivec2(4),24,3);s.r=.93;`],
  drapeF: [[.256, .512], [768, 1024], 1, `vec2 n=vec2(160.,320.);vec2 k=p/T;vec2 q=k*n;float i=floor(q.x),j=floor(q.y);float sx=ns(vec2(i+.5,k.y*9.),ivec2(int(n.x),9),1),sy=ns(vec2(k.x*4.,j+.5),ivec2(4,int(n.y)),2),hx=h1(ivec2(int(i),1),5),hy=h1(ivec2(int(j),2),5);float up=mod(i+j,2.);float t=up<.5?1.2*sx+.8*(hx-.5):1.5*sy+.9*(hy-.5);s.c=A*(1.+.105*t+.02*fb(k*vec2(2.,3.),ivec2(2,3),14,3));s.h=.06*t;s.r=.92;`],
  knit: [[.192, .192], [1536, 1536], 1.5, `vec2 k=p/.192;vec2 q=k*vec2(16.,18.);float i=floor(q.x),x=fract(q.x)-.5,sd=x<0.?-1.:1.,ax=abs(x),j=floor(q.y);float h=-1.,fi=0.,tn=0.;
   for(int m=-1;m<=1;m++){float y=q.y-j-float(m);float t=y*.80;if(t<-.02||t>1.12)continue;int rj=int(mod(j+float(m),18.));float rr=h1(ivec2(int(i),rj),3);float cx=.105+.165*ss(-.05,.95,t)-.030*sin(3.1416*t);float c=(ax-cx)/(.232+.014*rr);if(abs(c)>=1.)continue;
    vec3 w=yarn(c*sd,(j+float(m)+t*1.25)/18.,rr*.25+sd*.17,27.,3.,9);float e=ss(-.02,.14,t)*ss(1.12,.86,t);float z=w.x*.62*(.35+.65*e)+.42*sin(3.1416*clamp(t*.92+.06,0.,1.))-.18*t;if(z>h){h=z;fi=w.y;tn=rr-.5+.6*(w.z-.8);}}
   h=clamp(h,-.10,1.2);float hr=hairs(k*60.,ivec2(60),31,.95,.035)*ss(.1,.5,h),fl=ns(k*70.,ivec2(70),6);s.c=A*(.42+.68*ss(-.10,1.05,h))*(1.+.12*fi+.10*tn+.05*fl+.07*hr);s.h=2.4*h+.10*fi+.22*hr;s.r=.95;`],
  rug: [[.48, .48], [1536, 1536], 2.3, `vec2 k=p/.48;float n=64.;vec2 q=k*n+.30*vec2(ns(k*32.,ivec2(32),3),ns(k*32.,ivec2(32),4));float h=-1.,fi=0.,tn=0.;float j0=floor(q.y);
   for(int y=-1;y<=1;y++){float j=j0+float(y),of=.5*mod(j,2.);float i0=floor(q.x-of);for(int x=-1;x<=1;x++){ivec2 id=wr(ivec2(int(i0)+x,int(j)),ivec2(64));vec2 r=h2(id,5),r2=h2(id,8);vec2 d=q-vec2(i0+float(x)+of+.5,j+.5)-(r-.5)*.22;float an=.55+(r2.x-.5)*.9;d=vec2(d.x*cos(an)+d.y*sin(an),d.y*cos(an)-d.x*sin(an));float c=d.y/(.40+.05*r.x),l=d.x/(.72+.08*r.y);if(abs(c)>=1.||abs(l)>=1.)continue;
     vec3 w=yarn(c,d.x*.115+.5,r.x*5.,7.,3.,9);float z=mix(w.x,sqrt(1.-c*c)*.92,.55)*sqrt(1.-l*l)*(.85+.3*r2.y);if(z>h){h=z;fi=w.y;tn=r2.y-.5+.35*(w.z-.8);}}}
   float cl=fb(k*4.,ivec2(4),12,3),hr=hairs(k*110.,ivec2(110),31,.9,.05);h=max(h,.0);s.c=A*(.92+.40*h)*(1.+.15*fi+.14*tn+.06*cl+.06*hr);s.h=1.15*h+.055*fi+.10*hr;s.r=.96;`],
  leather: [[.24, .24], [1024, 1024], 1, `vec2 k=p/.24;vec2 q=k+.012*vec2(ns(k*24.,ivec2(24),1),ns(k*24.,ivec2(24),2))+.003*vec2(ns(k*90.,ivec2(90),7),ns(k*90.,ivec2(90),8));float e=edge(q*128.,ivec2(128),3,1.),e2=edge(q*44.,ivec2(44),4,1.);float a=fb(k*4.,ivec2(4),6,4),b=ns(k*300.,ivec2(300),9),a2=fb(k*vec2(9.,7.)+.4*a,ivec2(9,7),16,4);float pe=ss(.0,.52,e),cr=ss(.0,.13,e2);float g=pe*(.62+.38*cr);float fo=dv0(ns(k*vec2(5.,11.)+.35*vec2(a2,a),ivec2(5,11),19));s.c=A*(1.+.15*a+.09*a2)*(.79+.23*g)*(1.+.02*b)*(1.-.045*fo*ss(.05,.45,a2));s.c=mix(s.c,s.c*vec3(1.05,1.,.94),ss(.0,.5,a));s.h=.066*g*(.75+.5*ss(-.4,.4,a2))-.018*fo*ss(.05,.45,a2)+.003*b;s.r=.55+.15*(1.-g)+.07*a-.03*a2;`],
  wicker: [[.12, .06], [1024, 512], 2., `vec2 k=p/T;float n=10.;float y=k.y*n+.07*ns(vec2(k.x*12.,k.y*10.),ivec2(12,10),3),j=floor(y),f=fract(y)-.5;int r=int(mod(j,n));float a=h1(ivec2(r,5),4),g=ns(vec2(k.x*9.,float(r)+.5),ivec2(9,10),5);float ph=k.x*6.+.5*mod(j,2.),wv=cos(6.2832*ph*.5*2.*.5);wv=cos(3.1416*(k.x*12.+mod(j,2.)));float w=.47+.05*g,c=f/w;
   vec3 t=yarn(c,k.x,a*5.,9.,2.,9);float ax=abs(fract(k.x*6.*2.+.5)-.5);float in1=step(abs(c),1.);float fb1=ns(vec2(k.x*24.+a*7.,k.y*210.),ivec2(24,210),11);float h=(t.x*.7+.30*wv)*in1;
   s.c=A*(.98+.42*max(h,0.)+.10*in1)*(1.+.16*(a-.5)+.12*fb1+.08*t.y+.07*g);s.c*=mix(1.,.80,ss(-.3,-1.,wv));s.h=.80*h+.055*fb1;s.r=.60+.12*(1.-t.x);`],
  metal: [[.4, .4], [512, 512], 1, `vec2 k=p/.4;float a=ns(k*vec2(256.,3.),ivec2(256,3),1),b=ns(k*vec2(128.,2.),ivec2(128,2),2);s.c=A*(1.+.025*a+.015*b);s.h=0.;s.r=.40+.05*a+.03*b;`],
  graphite: [[.8, .8], [512, 512], 1, `vec2 k=p/.8;float g=ns(k*256.,ivec2(256),1),c=fb(k*4.,ivec2(4),3,4);s.c=A*(1.+.05*c+.03*g);s.h=.012*g;s.r=.50+.03*c;`],
  ceramic: [[.24, .24], [512, 512], 1, `vec2 k=p/.24;float c=fb(k*6.,ivec2(6),3,4),g=ns(k*220.,ivec2(220),1);float sp=ss(.55,.75,ns(k*110.,ivec2(110),7));s.c=A*(1.+.18*c)*(1.+.5*sp);s.h=.03*c+.012*g;s.r=.36+.08*c;`],
  ceramicW: [[.24, .24], [512, 512], 1, `vec2 k=p/.24;float c=fb(k*6.,ivec2(6),3,4);float sp=ss(.56,.72,ns(k*120.,ivec2(120),7));s.c=mix(A*(1.+.05*c),A*vec3(.42,.34,.27),sp*.55);s.h=.03*c;s.r=.40+.06*c;`],
};
// слой деталей: то, что видно ближе метра. grain — матовое порошковое зерно, pore — поры и волокно дерева.
// xy — нормаль, z — тон (.5 = без изменений), w — шероховатость
// слой деталей: [вид, крупность, рельеф, тон]
export const DT = { graphite: ['grain', 1, .85, .20], fridge: ['grain', 1.3, .55, .12], black: ['grain', 1.2, .70, .16], doorW: ['grain', 1.2, .45, .05], white: ['grain', 1.3, .40, .04], ceramic: ['grain', .9, .70, .16], ceramicW: ['grain', .9, .55, .06], sink: ['grain', 1.2, .60, .14], slate: ['grain', .8, .60, .11], concrete: ['grain', .7, .80, .12], stucco: ['grain', .8, .70, .07], brick: ['grain', .7, .80, .12], knitB: ['grain', 1, .5, .1], metal: ['grain', 1.6, .10, .02], leather: ['grain', .8, .50, .10],
  walnut: ['pore', 1, .9, .62], slabM: ['pore', 1, .9, .55], slab: ['pore', 1, .7, .55, .62, 2.06], floorWood: ['pore', .9, .9, .55], deck: ['pore', .8, 1, .70],
  weave: ['wool', 1.3, .35, .34], reed: ['wool', 1.3, .35, .30], wicker: ['wool', 1.2, .3, .3],
  linen: ['linen', 1, .95, .55], drapeF: ['linen', .625, 1, .62], fabric: ['twill', .6667, 1, .62], boucle: ['wool', 1, .55, .45], knit: ['wool', .8, .6, .5], rug: ['wool', .7, .6, .5] };
export const DETS = {
  // полотняное и саржевое переплетение: нити круглые, в две пряди, ныряют друг под друга, поверх выбившийся ворс; шаг 1 мм
  linen: [[.04, .04], [1024, 1024], `vec2 k=p/T;vec2 q=k*40.;float i=floor(q.x),j=floor(q.y);
    float sx=ns(vec2(i+.5,k.y*9.),ivec2(40,9),1),sy=ns(vec2(k.x*9.,j+.5),ivec2(9,40),2),ox=.09*ns(vec2(i+.5,k.y*14.),ivec2(40,14),3),oy=.09*ns(vec2(k.x*14.,j+.5),ivec2(14,40),4);
    float ca=(q.x-i-.5-ox)/(.465+.075*sx),cb=(q.y-j-.5-oy)/(.465+.075*sy);vec3 a=yarn(ca,k.y,h1(ivec2(int(i),1),5)*7.,16.,2.,6),b=yarn(cb,k.x,h1(ivec2(int(j),2),5)*7.,16.,2.,8);
    float za=(mod(i,2.)<.5?-1.:1.)*cos(3.1416*(q.y-.5)),zb=(mod(j,2.)<.5?1.:-1.)*cos(3.1416*(q.x-.5));float ha=abs(ca)<1.?a.x*.60+.40*za:-1.,hb=abs(cb)<1.?b.x*.60+.40*zb:-1.;bool w=ha>hb;float h=max(max(ha,hb),-.45);vec3 y=w?a:b;
    float hr=max(hairs(k*26.,ivec2(26),31,.95,.020),hairs(k*17.+.4,ivec2(17),41,.95,.014));h=max(h,.62*hr);
    s.c=vec3(.5+.34*(h-.48)+.15*y.y*step(-.4,h)+.10*(y.z-.85)+.13*hr);s.h=.30*h+.014*y.y;s.r=.5+.06*(.5-h);`],
  twill: [[.04, .04], [1024, 1024], `vec2 k=p/T;vec2 q=k*40.;float i=floor(q.x),j=floor(q.y);
    float sx=ns(vec2(i+.5,k.y*9.),ivec2(40,9),1),sy=ns(vec2(k.x*9.,j+.5),ivec2(9,40),2),ox=.09*ns(vec2(i+.5,k.y*14.),ivec2(40,14),3),oy=.09*ns(vec2(k.x*14.,j+.5),ivec2(14,40),4);
    float ca=(q.x-i-.5-ox)/(.465+.075*sx),cb=(q.y-j-.5-oy)/(.465+.075*sy);vec3 a=yarn(ca,k.y,h1(ivec2(int(i),1),5)*7.,16.,2.,6),b=yarn(cb,k.x,h1(ivec2(int(j),2),5)*7.,16.,2.,8);
    float za=sin(1.5708*(q.y+i)),zb=-sin(1.5708*(q.x+j));float ha=abs(ca)<1.?a.x*.60+.40*za:-1.,hb=abs(cb)<1.?b.x*.60+.40*zb:-1.;bool w=ha>hb;float h=max(max(ha,hb),-.45);vec3 y=w?a:b;
    float hr=max(hairs(k*26.,ivec2(26),31,.95,.020),hairs(k*17.+.4,ivec2(17),41,.95,.014));h=max(h,.62*hr);
    s.c=vec3(.5+.34*(h-.48)+.15*y.y*step(-.4,h)+.10*(y.z-.85)+.13*hr);s.h=.30*h+.014*y.y;s.r=.5+.06*(.5-h);`],
  // шерсть и пух: направленные волоски, которые проступают на вязке и ковре
  wool: [[.05, .05], [1024, 1024], `vec2 k=p/T;float a=ns(k*vec2(60.,200.)+.6*ns(k*12.,ivec2(12),3),ivec2(60,200),1),b=ns(k*vec2(220.,70.)+.6*ns(k*12.,ivec2(12),4),ivec2(220,70),2);float hr=max(hairs(k*22.,ivec2(22),31,.98,.022),max(hairs(k*31.+.3,ivec2(31),41,.98,.024),hairs(k*16.+.6,ivec2(16),51,.98,.014)));s.c=vec3(.47+.07*a+.07*b+.20*hr);s.h=.020*a+.020*b+.055*hr;s.r=.5;`],
  grain: [[.16, .16], [1024, 1024], `vec2 k=p/T;float a=ns(k*104.,ivec2(104),1),b=ns(k*236.,ivec2(236),2),c=ns(k*430.,ivec2(430),3);vec4 w=wo(k*150.+.25*vec2(a,b),ivec2(150),4,1.);float bead=1.-ss(.0,.72,w.x);float h=.52*bead+.22*a+.20*b+.12*c;s.h=.050*h;s.c=vec3(.5+.24*(bead-.42)+.13*b+.10*c);s.r=.5-.22*(bead-.42)+.10*c;`],
  pore: [[.16, .32], [1024, 1024], `vec2 k=p/T;float f1=ns(k*vec2(330.,9.),ivec2(330,9),1),f2=ns(k*vec2(150.,5.),ivec2(150,5),2),f3=ns(k*vec2(480.,40.),ivec2(480,40),3);float P=0.;
    for(int L=0;L<2;L++){ivec2 n=L==0?ivec2(118,30):ivec2(176,46);vec2 q=k*vec2(n);q.x+=.35*ns(k*vec2(6.,3.),ivec2(6,3),40+L);vec2 i=floor(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,n);vec2 r=h2(c,11+L*7),r2=h2(c,12+L*7);if(r2.x>(L==0?.62:.55))continue;vec2 d=q-(i+vec2(g)+vec2(.2+.6*r.x,.5+.5*(r.y-.5)));float len=.24+.36*r2.y;float t=abs(d.y)/len;if(t<1.){float wd=(L==0?.105:.085)*sqrt(1.-t*t);P=max(P,ss(wd,wd*.35,abs(d.x))*(.45+.55*r.x));}}}
    s.c=vec3(.5-.40*P+.060*f1+.050*f2+.035*f3);s.h=-.055*P+.010*f1+.008*f3;s.r=.5+.22*P+.05*f1;`],
};
// холсты и экраны в координатах 0..1
const ART = {
  // литография: тёмные блоки, разделённые тонкими просветами бумаги, один терракотовый; оттиск зернистый, по краю след печатной формы, внизу карандашная подпись
  art2: [[.5, .7], [640, 896], `vec2 q=uv*vec2(.5,.7);float fb1=fb(q*vec2(60.,18.),ivec2(999),2,4),gr=ns(q*1500.,ivec2(9999),3),g2=ns(q*620.,ivec2(9999),4);vec3 pa=vec3(.795,.735,.635)*(1.+.030*fb1+.022*gr);vec2 e=q+vec2(ns(q*150.,ivec2(999),5),ns(q*150.+.5,ivec2(999),6))*.00075;
   vec2 pm=abs(q-vec2(.25,.375))-vec2(.178,.235);float pd=max(pm.x,pm.y);pa*=1.-.085*line(pd,.0016)+.05*line(pd-.0016,.0014);pa=mix(pa,pa*vec3(.975,.97,.96),step(pd,0.));
   vec2 c=e-vec2(.25,.375);float an=.030;c=vec2(c.x*cos(an)+c.y*sin(an),c.y*cos(an)-c.x*sin(an));vec2 bx=abs(c-vec2(0.,.004))-vec2(.140,.190);float ink=ss(.0004,-.0004,max(bx.x,bx.y)),w=.0042,cut=0.;
   float x1=-.052+.010*c.y,y1=.052-.04*c.x,x2=.034,y2=-.066+.05*c.x;cut=max(cut,ss(w+.0005,w-.0005,abs(c.x-x1))*step(y1-w,c.y));cut=max(cut,ss(w+.0005,w-.0005,abs(c.y-y1))*step(c.x,x2+w));cut=max(cut,ss(w+.0005,w-.0005,abs(c.x-x2))*step(y2-w,c.y)*step(c.y,y1+.062));cut=max(cut,ss(w+.0005,w-.0005,abs(c.y-y2))*step(-.088,c.x));cut=max(cut,ss(w+.0005,w-.0005,abs(c.x+.088-.02*c.y))*step(c.y,y2+w));
   cut=max(cut,ss(w+.0005,w-.0005,abs(length(c-vec2(x2+.030,y1+.062))-.030))*step(y1+.062,c.y));cut=max(cut,step(x2+.060-w,c.x)*step(c.x,x2+.060+w)*step(y2,c.y)*step(c.y,y1+.062));
   float tc=step(-.088,c.x)*step(c.y,y2);float cov=ink*(1.-cut);float gs=.10*fb(q*28.,ivec2(999),8,4)+.55;cov*=mix(1.,ss(-.80,-.52,gr*.85+g2*.30+gs-.42),.62);vec3 ik=mix(vec3(.036,.030,.026),vec3(.36,.125,.050),tc)*(1.+.22*fb(q*22.,ivec2(999),9,4));s.c=mix(pa,ik,cov*.975);
   vec2 g=(q-vec2(.372,.108))*1000.;float sg=line(g.y-3.2*sin(g.x*.62)*exp(-g.x*g.x*.004)-1.6*sin(g.x*1.7+.6)*ss(26.,4.,abs(g.x)),.42)*ss(24.,20.,abs(g.x));g=(q-vec2(.098,.108))*1000.;sg=max(sg,max(line(g.x+.35*g.y+2.,.40)*ss(4.2,3.8,abs(g.y)),max(line(length(g-vec2(6.,.5))-2.6,.40),line(length((g-vec2(-7.,0.))*vec2(1.3,1.))-3.,.40))));s.c*=1.-.72*sg*ss(-.7,.1,gr);`],
  // сухая кисть: два широких мазка, щетина рвётся к концу движения
  art0: [[1, 1.3], [320, 424], `vec2 q=(uv-.5)*vec2(1.,1.3);float gr=ns(uv*230.,ivec2(999),3);vec3 c=vec3(.795,.735,.635)*(1.+.035*fb(uv*vec2(20.,7.),ivec2(99),1,4)+.03*gr);
   for(int i=0;i<3;i++){float f=float(i),x0=i==0?-.135:i==1?.125:.02,w=i==0?.112:i==1?.074:.012,y0=i==0?.43:i==1?.25:-.33,y1=i==0?-.36:i==1?-.45:-.40;float an=i==2?1.45:.035-.05*f;vec2 a=q;if(i==2){a=vec2(q.y+.365,q.x+.02);x0=0.;y0=.30;y1=-.28;}a.x-=x0+an*(i==2?.03:1.)*a.y+.012*sin(a.y*5.+f*2.);float br=ns(vec2(a.x*150.+f*31.,a.y*1.3),ivec2(9999),21),b2=ns(vec2(a.x*420.+f*11.,a.y*2.6),ivec2(9999),22),k=(y0-a.y)/(y0-y1);
    float dry=mix(-1.05,.42,pow(clamp(k,0.,1.),1.6)),al=ss(dry-.16,dry+.16,br*.8+b2*.45+.15*gr)*ss(w,w-.010,abs(a.x)+.006*b2)*ss(0.,.012,k+.018*br)*ss(1.,.95,k+.05*br);vec3 ik=i==1?vec3(.40,.145,.060):vec3(.040,.033,.028);c=mix(c,ik*(1.+.30*br),al*.96);}s.c=c;`],
  art1: [[1, 1.25], [256, 320], `vec2 q=(uv-.5)*vec2(1.,1.25);vec3 c=vec3(.82,.76,.66)*(1.+.04*fb(uv*5.,ivec2(99),1,4));float st=line(q.x+.05*sin(q.y*4.),.008)*step(-.42,q.y)*step(q.y,.34);float lv=0.;for(int i=0;i<7;i++){float t=float(i)/6.;float y=-.24+t*.52;float sd=(i&1)==0?1.:-1.;vec2 o=q-vec2(-.05*sin(y*4.),y);o.x*=sd;float an=.7;o=vec2(o.x*cos(an)+o.y*sin(an),-o.x*sin(an)+o.y*cos(an));float L=.26*(1.-.45*t);float w=.055*(1.-.3*t);float u=o.x/L;float d=abs(o.y)-w*sin(3.1416*clamp(u,0.,1.));lv=max(lv,ss(.004,0.,d)*step(0.,u)*step(u,1.)*(1.-.5*line(o.y,.004)));}c=mix(c,vec3(.16,.13,.095),max(st,lv));s.c=c*(1.+.06*ns(uv*200.,ivec2(999),3));`],
};
const VS = 'precision highp float;in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
export function makeTextures(r, k = 1, onStep) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; sc.add(quad);
  const rnd = new Uint8Array(256 * 256 * 4); { let q = 20260; for (let i = 0; i < rnd.length; i += 4) { const f = () => (q = (q * 48271) % 2147483647) / 2147483647, g = f() * 6.2832; rnd[i] = f() * 256; rnd[i + 1] = f() * 256; rnd[i + 2] = Math.round(127.5 + 127.5 * Math.cos(g)); rnd[i + 3] = Math.round(127.5 + 127.5 * Math.sin(g)); } }
  const RN = new THREE.DataTexture(rnd, 256, 256); RN.needsUpdate = true;
  const out = {}, an = Math.min(8, r.capabilities.getMaxAnisotropy()), rt = (w, h, o) => new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, ...o });
  const list = [];
  const draw = (fs, u, t) => { const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: 'precision highp float;precision highp int;in vec2 uv;out vec4 OUT;' + fs, uniforms: { ...u, RN: { value: RN } }, depthTest: false, depthWrite: false }); list.push([m, t]); };
  const enc = 'vec3 en(vec3 c){c=clamp(c,0.,1.);return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}';
  for (const id in T) {
    const [sz, res, amp, code] = T[id], w = Math.max(128, res[0] * k | 0), h = Math.max(128, res[1] * k | 0), a = (ALB[id] || [.5, .5, .5]).map((v) => v.toFixed(4)).join(',');
    const body = (o) => `${N}${id === 'leather' ? CREASE : ''}${id === 'bough' ? LEAF : id === 'marble' || id === 'slate' ? VEIN : /^(weave|reed|boucle|knit|rug|wicker)$/.test(id) ? YARN : ''}${enc}void main(){vec2 T=vec2(${sz[0].toFixed(3)},${sz[1].toFixed(3)});vec2 p=uv*T;vec3 A=vec3(${a});S s=S(A,0.,.5);${code.replace(/RESX/g, w + '.')}${o}}`;
    const mip = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: an };
    const col = rt(w, h, mip), hi = rt(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), nor = rt(w, h, mip);
    draw(body('OUT=vec4(en(s.c),1.);'), {}, col); draw(body('OUT=vec4(s.h,s.r,0.,1.);'), {}, hi);
    draw(`uniform sampler2D t;uniform vec2 px,mm;void main(){float a=textureLod(t,uv+vec2(px.x,0.),0.).x,b=textureLod(t,uv-vec2(px.x,0.),0.).x,c=textureLod(t,uv+vec2(0.,px.y),0.).x,d=textureLod(t,uv-vec2(0.,px.y),0.).x;vec4 e=textureLod(t,uv,0.);vec3 n=normalize(vec3((b-a)/(2.*mm.x),(d-c)/(2.*mm.y),${(1 / amp).toFixed(3)}));float s=0.;for(int i=0;i<8;i++){float q=float(i)*.7854;s+=max(0.,textureLod(t,uv+px*3.*vec2(cos(q),sin(q)),0.).x-e.x);}OUT=vec4(n.xy*.5+.5,1./(1.+s*.35/max(mm.x,.12)),e.y);}`, { t: { value: hi.texture }, px: { value: new THREE.Vector2(1 / w, 1 / h) }, mm: { value: new THREE.Vector2(sz[0] * 1000 / w, sz[1] * 1000 / h) } }, nor);
    list[list.length - 1].push(hi); out[id] = { map: col.texture, nor: nor.texture, size: sz };
  }
  for (const id in DETS) {
    const [sz, res, code] = DETS[id], w = res[0], h = res[1], body = `${N}${/linen|twill|wool/.test(id) ? YARN : ''}void main(){vec2 T=vec2(${sz[0].toFixed(3)},${sz[1].toFixed(3)});vec2 p=uv*T;S s=S(vec3(.5),0.,.5);${code}OUT=vec4(s.h,s.r,s.c.x,1.);}`;
    const hi = rt(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), d = rt(w, h, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: an });
    draw(body, {}, hi); draw(`uniform sampler2D t;uniform vec2 px,mm;void main(){float a=textureLod(t,uv+vec2(px.x,0.),0.).x,b=textureLod(t,uv-vec2(px.x,0.),0.).x,c=textureLod(t,uv+vec2(0.,px.y),0.).x,d=textureLod(t,uv-vec2(0.,px.y),0.).x;vec4 e=textureLod(t,uv,0.);vec2 g=vec2((b-a)/(2.*mm.x),(d-c)/(2.*mm.y));OUT=vec4(g/sqrt(1.+dot(g,g))*.5+.5,e.z,e.y);}`, { t: { value: hi.texture }, px: { value: new THREE.Vector2(1 / w, 1 / h) }, mm: { value: new THREE.Vector2(sz[0] * 1000 / w, sz[1] * 1000 / h) } }, d);
    list[list.length - 1].push(hi); out['det_' + id] = { map: d.texture, size: sz };
  }
  for (const id in ART) { const [, res, code] = ART[id], t = rt(res[0], res[1], { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: an }); draw(`${N}${enc}void main(){S s=S(vec3(.5),0.,.5);${code}OUT=vec4(en(s.c),1.);}`, {}, t); out[id] = { map: t.texture, size: [1, 1] }; }
  // сначала собираются все программы разом, затем отрисовка по одной
  const all = new THREE.Scene(), geo = quad.geometry; for (const [m] of list) { const q = new THREE.Mesh(geo, m); q.frustumCulled = false; all.add(q); }
  return r.compileAsync(all, cam).then(async () => {
    for (let i = 0; i < list.length; i++) { const [m, t, hi] = list[i]; quad.material = m; r.setRenderTarget(t); r.render(sc, cam); r.setRenderTarget(null); hi && hi.dispose(); if (i % 4 === 3) { onStep && onStep((i + 1) / list.length); await new Promise((f) => setTimeout(f, 0)); } }
    for (const [m] of list) m.dispose(); return out;
  });
}
