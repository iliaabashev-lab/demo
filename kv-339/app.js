(()=>{var Ov=Object.defineProperty;var Bv=(s,t)=>{for(var e in t)Ov(s,e,{get:t[e],enumerable:!0})};var zv=s=>s>>>1^-(s&1);function kv(s){let t=[];for(let e of s.meshes)t.push([e.p,e.vc,3,"h"],[e.n,e.vc,4,"b"],[e.u,e.vc,2,"f"]),e.lm&&t.push([e.l,e.vc,2,"h"]),t.push([e.i,e.ic,1,e.w===4?"w":"h"]);return t}function Ip(s,t,e){let n=new ArrayBuffer(e),i=new Uint8Array(s),r=0,a=(o,c,l)=>{let h=c*l;for(let u=0;u<l;u++){let f=0,d=r+u*c;for(let m=u;m<h;m+=l,d++)f=f+zv(i[d]|i[d+h]<<8)&65535,o[m]=f}r+=h*2};for(let[o,c,l,h]of kv(t))if(h==="h")a(new Uint16Array(n,o,c*l),c,l);else if(h==="b"){let u=new Uint8Array(n,o,c*l);for(let f=0;f<l;f++){let d=0;for(let m=0;m<c;m++)d=d+i[r+f*c+m]&255,u[m*l+f]=d}r+=c*l}else{let u=h==="f",f=u?new Float32Array(n,o,c*l):new Uint32Array(n,o,c);for(let d=0;d<l;d++){let m=0,v=r,g=r+c,p=g+c,_=p+c;for(let x=0;x<c;x++){let y=i[v+x]|i[g+x]<<8|i[p+x]<<16|i[_+x]<<24;m+=y>>>1^-(y&1),u?f[x*l+d]=m/8192:f[x]=m}r+=c*4}}return n}var Bh={};Bv(Bh,{ACESFilmicToneMapping:()=>G0,AddEquation:()=>ui,AddOperation:()=>z0,AdditiveAnimationBlendMode:()=>Dd,AdditiveBlending:()=>Qu,AgXToneMapping:()=>q0,AlphaFormat:()=>Ad,AlwaysCompare:()=>ag,AlwaysDepth:()=>I0,AlwaysStencilFunc:()=>sf,AmbientLight:()=>vh,AnimationAction:()=>Ah,AnimationClip:()=>Ks,AnimationLoader:()=>If,AnimationMixer:()=>Zf,AnimationObjectGroup:()=>$f,AnimationUtils:()=>w2,ArcCurve:()=>Ol,ArrayCamera:()=>wl,ArrowHelper:()=>vd,AttachedBindMode:()=>nf,Audio:()=>Eh,AudioAnalyser:()=>Xf,AudioContext:()=>wo,AudioListener:()=>Wf,AudioLoader:()=>Vf,AxesHelper:()=>xd,BackSide:()=>Qe,BasicDepthPacking:()=>J0,BasicShadowMap:()=>qv,BatchedMesh:()=>Il,Bone:()=>io,BooleanKeyframeTrack:()=>Gi,Box2:()=>sd,Box3:()=>Ue,Box3Helper:()=>md,BoxGeometry:()=>ki,BoxHelper:()=>pd,BufferAttribute:()=>ee,BufferGeometry:()=>Xt,BufferGeometryLoader:()=>Sh,ByteType:()=>wd,Cache:()=>Ni,Camera:()=>as,CameraHelper:()=>dd,CanvasTexture:()=>ro,CapsuleGeometry:()=>Gl,CatmullRomCurve3:()=>Bl,CineonToneMapping:()=>V0,CircleGeometry:()=>Wl,ClampToEdgeWrapping:()=>pn,Clock:()=>wh,Color:()=>mt,ColorKeyframeTrack:()=>yo,ColorManagement:()=>ce,CompressedArrayTexture:()=>Tf,CompressedCubeTexture:()=>Af,CompressedTexture:()=>Kr,CompressedTextureLoader:()=>Df,ConeGeometry:()=>ql,ConstantAlphaFactor:()=>C0,ConstantColorFactor:()=>A0,Controls:()=>yd,CubeCamera:()=>$r,CubeReflectionMapping:()=>Bi,CubeRefractionMapping:()=>rs,CubeTexture:()=>Gs,CubeTextureLoader:()=>Uf,CubeUVReflectionMapping:()=>ta,CubicBezierCurve:()=>ao,CubicBezierCurve3:()=>zl,CubicInterpolant:()=>hh,CullFaceBack:()=>ju,CullFaceFront:()=>d0,CullFaceFrontBack:()=>Wv,CullFaceNone:()=>f0,Curve:()=>Rn,CurvePath:()=>Vl,CustomBlending:()=>To,CustomToneMapping:()=>W0,CylinderGeometry:()=>jr,Cylindrical:()=>nd,Data3DTexture:()=>$a,DataArrayTexture:()=>qr,DataTexture:()=>xn,DataTextureLoader:()=>Nf,DataUtils:()=>Fd,DecrementStencilOp:()=>rx,DecrementWrapStencilOp:()=>ox,DefaultLoadingManager:()=>wg,DepthFormat:()=>Bs,DepthStencilFormat:()=>Vs,DepthTexture:()=>ja,DetachedBindMode:()=>Y0,DirectionalLight:()=>gh,DirectionalLightHelper:()=>fd,DiscreteInterpolant:()=>uh,DisplayP3ColorSpace:()=>Nh,DodecahedronGeometry:()=>Xl,DoubleSide:()=>Bn,DstAlphaFactor:()=>b0,DstColorFactor:()=>w0,DynamicCopyUsage:()=>bx,DynamicDrawUsage:()=>gx,DynamicReadUsage:()=>_x,EdgesGeometry:()=>Yl,EllipseCurve:()=>Jr,EqualCompare:()=>ng,EqualDepth:()=>U0,EqualStencilFunc:()=>ux,EquirectangularReflectionMapping:()=>Oa,EquirectangularRefractionMapping:()=>Ba,Euler:()=>mn,EventDispatcher:()=>kn,ExtrudeGeometry:()=>$l,FileLoader:()=>ni,Float16BufferAttribute:()=>ff,Float32BufferAttribute:()=>wt,FloatType:()=>vn,Fog:()=>Tl,FogExp2:()=>El,FramebufferTexture:()=>Ef,FrontSide:()=>ei,Frustum:()=>Hi,GLBufferAttribute:()=>Qf,GLSL1:()=>wx,GLSL3:()=>zn,GreaterCompare:()=>ig,GreaterDepth:()=>F0,GreaterEqualCompare:()=>rg,GreaterEqualDepth:()=>N0,GreaterEqualStencilFunc:()=>mx,GreaterStencilFunc:()=>dx,GridHelper:()=>hd,Group:()=>di,HalfFloatType:()=>ii,HemisphereLight:()=>dh,HemisphereLightHelper:()=>ld,IcosahedronGeometry:()=>Zl,ImageBitmapLoader:()=>Hf,ImageLoader:()=>Js,ImageUtils:()=>bl,IncrementStencilOp:()=>sx,IncrementWrapStencilOp:()=>ax,InstancedBufferAttribute:()=>cs,InstancedBufferGeometry:()=>bh,InstancedInterleavedBuffer:()=>jf,InstancedMesh:()=>Ll,Int16BufferAttribute:()=>hf,Int32BufferAttribute:()=>uf,Int8BufferAttribute:()=>of,IntType:()=>Ch,InterleavedBuffer:()=>os,InterleavedBufferAttribute:()=>Vi,Interpolant:()=>Xs,InterpolateDiscrete:()=>ka,InterpolateLinear:()=>Ml,InterpolateSmooth:()=>Yc,InvertStencilOp:()=>cx,KeepStencilOp:()=>Ls,KeyframeTrack:()=>Pn,LOD:()=>Rl,LatheGeometry:()=>uo,Layers:()=>Xr,LessCompare:()=>eg,LessDepth:()=>D0,LessEqualCompare:()=>Ud,LessEqualDepth:()=>Fa,LessEqualStencilFunc:()=>fx,LessStencilFunc:()=>hx,Light:()=>Mi,LightProbe:()=>yh,Line:()=>yi,Line3:()=>rd,LineBasicMaterial:()=>tn,LineCurve:()=>oo,LineCurve3:()=>kl,LineDashedMaterial:()=>lh,LineLoop:()=>Nl,LineSegments:()=>Gn,LinearDisplayP3ColorSpace:()=>Po,LinearFilter:()=>_e,LinearInterpolant:()=>_o,LinearMipMapLinearFilter:()=>Zv,LinearMipMapNearestFilter:()=>$v,LinearMipmapLinearFilter:()=>Ge,LinearMipmapNearestFilter:()=>Ta,LinearSRGBColorSpace:()=>si,LinearToneMapping:()=>k0,LinearTransfer:()=>Va,Loader:()=>an,LoaderUtils:()=>So,LoadingManager:()=>Mo,LoopOnce:()=>$0,LoopPingPong:()=>K0,LoopRepeat:()=>Z0,LuminanceAlphaFormat:()=>Pd,LuminanceFormat:()=>Cd,MOUSE:()=>Vv,Material:()=>Ze,MaterialLoader:()=>Mh,MathUtils:()=>Hx,Matrix2:()=>id,Matrix3:()=>Zt,Matrix4:()=>At,MaxEquation:()=>x0,Mesh:()=>ae,MeshBasicMaterial:()=>xi,MeshDepthMaterial:()=>Qa,MeshDistanceMaterial:()=>to,MeshLambertMaterial:()=>oh,MeshMatcapMaterial:()=>ch,MeshNormalMaterial:()=>ah,MeshPhongMaterial:()=>sh,MeshPhysicalMaterial:()=>ih,MeshStandardMaterial:()=>xo,MeshToonMaterial:()=>rh,MinEquation:()=>v0,MirroredRepeatWrapping:()=>za,MixOperation:()=>B0,MultiplyBlending:()=>ef,MultiplyOperation:()=>Ro,NearestFilter:()=>ve,NearestMipMapLinearFilter:()=>Yv,NearestMipMapNearestFilter:()=>Xv,NearestMipmapLinearFilter:()=>Fr,NearestMipmapNearestFilter:()=>Sd,NeutralToneMapping:()=>X0,NeverCompare:()=>tg,NeverDepth:()=>L0,NeverStencilFunc:()=>lx,NoBlending:()=>Fi,NoColorSpace:()=>Qn,NoToneMapping:()=>ti,NormalAnimationBlendMode:()=>Uh,NormalBlending:()=>Os,NotEqualCompare:()=>sg,NotEqualDepth:()=>O0,NotEqualStencilFunc:()=>px,NumberKeyframeTrack:()=>Ys,Object3D:()=>he,ObjectLoader:()=>kf,ObjectSpaceNormalMap:()=>Q0,OctahedronGeometry:()=>go,OneFactor:()=>Ao,OneMinusConstantAlphaFactor:()=>P0,OneMinusConstantColorFactor:()=>R0,OneMinusDstAlphaFactor:()=>S0,OneMinusDstColorFactor:()=>E0,OneMinusSrcAlphaFactor:()=>ks,OneMinusSrcColorFactor:()=>M0,OrthographicCamera:()=>_i,P3Primaries:()=>Wa,PCFShadowMap:()=>bd,PCFSoftShadowMap:()=>p0,PMREMGenerator:()=>Ja,Path:()=>Ws,PerspectiveCamera:()=>Pe,Plane:()=>On,PlaneGeometry:()=>Hn,PlaneHelper:()=>gd,PointLight:()=>mh,PointLightHelper:()=>cd,Points:()=>Fl,PointsMaterial:()=>so,PolarGridHelper:()=>ud,PolyhedronGeometry:()=>ls,PositionalAudio:()=>qf,PropertyBinding:()=>me,PropertyMixer:()=>Th,QuadraticBezierCurve:()=>co,QuadraticBezierCurve3:()=>lo,Quaternion:()=>We,QuaternionKeyframeTrack:()=>$s,QuaternionLinearInterpolant:()=>fh,RED_GREEN_RGTC2_Format:()=>_l,RED_RGTC1_Format:()=>Id,REVISION:()=>Hv,RGBADepthPacking:()=>j0,RGBAFormat:()=>He,RGBAIntegerFormat:()=>Dh,RGBA_ASTC_10x10_Format:()=>dl,RGBA_ASTC_10x5_Format:()=>hl,RGBA_ASTC_10x6_Format:()=>ul,RGBA_ASTC_10x8_Format:()=>fl,RGBA_ASTC_12x10_Format:()=>pl,RGBA_ASTC_12x12_Format:()=>ml,RGBA_ASTC_4x4_Format:()=>nl,RGBA_ASTC_5x4_Format:()=>il,RGBA_ASTC_5x5_Format:()=>sl,RGBA_ASTC_6x5_Format:()=>rl,RGBA_ASTC_6x6_Format:()=>al,RGBA_ASTC_8x5_Format:()=>ol,RGBA_ASTC_8x6_Format:()=>cl,RGBA_ASTC_8x8_Format:()=>ll,RGBA_BPTC_Format:()=>La,RGBA_ETC2_EAC_Format:()=>el,RGBA_PVRTC_2BPPV1_Format:()=>jc,RGBA_PVRTC_4BPPV1_Format:()=>Jc,RGBA_S3TC_DXT1_Format:()=>Ra,RGBA_S3TC_DXT3_Format:()=>Ca,RGBA_S3TC_DXT5_Format:()=>Pa,RGBDepthPacking:()=>tx,RGBFormat:()=>Rd,RGBIntegerFormat:()=>Kv,RGB_BPTC_SIGNED_Format:()=>gl,RGB_BPTC_UNSIGNED_Format:()=>vl,RGB_ETC1_Format:()=>Qc,RGB_ETC2_Format:()=>tl,RGB_PVRTC_2BPPV1_Format:()=>Kc,RGB_PVRTC_4BPPV1_Format:()=>Zc,RGB_S3TC_DXT1_Format:()=>Aa,RGDepthPacking:()=>ex,RGFormat:()=>Ld,RGIntegerFormat:()=>Ih,RawShaderMaterial:()=>Cn,Ray:()=>vi,Raycaster:()=>Eo,Rec709Primaries:()=>Ga,RectAreaLight:()=>xh,RedFormat:()=>hs,RedIntegerFormat:()=>Co,ReinhardToneMapping:()=>H0,RenderTarget:()=>Sl,RepeatWrapping:()=>mi,ReplaceStencilOp:()=>ix,ReverseSubtractEquation:()=>g0,RingGeometry:()=>Qr,SIGNED_RED_GREEN_RGTC2_Format:()=>yl,SIGNED_RED_RGTC1_Format:()=>xl,SRGBColorSpace:()=>Fn,SRGBTransfer:()=>xe,Scene:()=>Vn,ShaderChunk:()=>Jt,ShaderLib:()=>jn,ShaderMaterial:()=>An,ShadowMaterial:()=>nh,Shape:()=>Oi,ShapeGeometry:()=>Kl,ShapePath:()=>_d,ShapeUtils:()=>pi,ShortType:()=>Ed,Skeleton:()=>Pl,SkeletonHelper:()=>od,SkinnedMesh:()=>Cl,Source:()=>Di,Sphere:()=>Ne,SphereGeometry:()=>vo,Spherical:()=>ed,SphericalHarmonics3:()=>_h,SplineCurve:()=>ho,SpotLight:()=>ph,SpotLightHelper:()=>ad,Sprite:()=>Al,SpriteMaterial:()=>no,SrcAlphaFactor:()=>$c,SrcAlphaSaturateFactor:()=>T0,SrcColorFactor:()=>y0,StaticCopyUsage:()=>Mx,StaticDrawUsage:()=>qa,StaticReadUsage:()=>xx,StereoCamera:()=>Gf,StreamCopyUsage:()=>Sx,StreamDrawUsage:()=>vx,StreamReadUsage:()=>yx,StringKeyframeTrack:()=>Wi,SubtractEquation:()=>m0,SubtractiveBlending:()=>tf,TOUCH:()=>Gv,TangentSpaceNormalMap:()=>us,TetrahedronGeometry:()=>Jl,Texture:()=>Ee,TextureLoader:()=>Ff,TextureUtils:()=>Ib,TorusGeometry:()=>jl,TorusKnotGeometry:()=>Ql,Triangle:()=>Ui,TriangleFanDrawMode:()=>Qv,TriangleStripDrawMode:()=>jv,TrianglesDrawMode:()=>Jv,TubeGeometry:()=>th,UVMapping:()=>Rh,Uint16BufferAttribute:()=>Za,Uint32BufferAttribute:()=>Ka,Uint8BufferAttribute:()=>cf,Uint8ClampedBufferAttribute:()=>lf,Uniform:()=>Kf,UniformsGroup:()=>Jf,UniformsLib:()=>lt,UniformsUtils:()=>ug,UnsignedByteType:()=>gi,UnsignedInt248Type:()=>Hs,UnsignedInt5999Type:()=>Td,UnsignedIntType:()=>zi,UnsignedShort4444Type:()=>Ph,UnsignedShort5551Type:()=>Lh,UnsignedShortType:()=>Gr,VSMShadowMap:()=>hi,Vector2:()=>q,Vector3:()=>P,Vector4:()=>zt,VectorKeyframeTrack:()=>Zs,VideoTexture:()=>wf,WebGL3DRenderTarget:()=>af,WebGLArrayRenderTarget:()=>rf,WebGLCoordinateSystem:()=>fi,WebGLCubeRenderTarget:()=>Zr,WebGLMultipleRenderTargets:()=>Md,WebGLRenderTarget:()=>Me,WebGLRenderer:()=>eo,WebGLUtils:()=>vg,WebGPUCoordinateSystem:()=>Xa,WireframeGeometry:()=>eh,WrapAroundEnding:()=>Ha,ZeroCurvatureEnding:()=>Us,ZeroFactor:()=>_0,ZeroSlopeEnding:()=>Ns,ZeroStencilOp:()=>nx,createCanvasElement:()=>cg});var Hv="168",Vv={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},f0=0,ju=1,d0=2,Wv=3,qv=0,bd=1,p0=2,hi=3,ei=0,Qe=1,Bn=2,Fi=0,Os=1,Qu=2,tf=3,ef=4,To=5,ui=100,m0=101,g0=102,v0=103,x0=104,_0=200,Ao=201,y0=202,M0=203,$c=204,ks=205,b0=206,S0=207,w0=208,E0=209,T0=210,A0=211,R0=212,C0=213,P0=214,L0=0,I0=1,D0=2,Fa=3,U0=4,N0=5,F0=6,O0=7,Ro=0,B0=1,z0=2,ti=0,k0=1,H0=2,V0=3,G0=4,W0=5,q0=6,X0=7,nf="attached",Y0="detached",Rh=300,Bi=301,rs=302,Oa=303,Ba=304,ta=306,mi=1e3,pn=1001,za=1002,ve=1003,Sd=1004,Xv=1004,Fr=1005,Yv=1005,_e=1006,Ta=1007,$v=1007,Ge=1008,Zv=1008,gi=1009,wd=1010,Ed=1011,Gr=1012,Ch=1013,zi=1014,vn=1015,ii=1016,Ph=1017,Lh=1018,Hs=1020,Td=35902,Ad=1021,Rd=1022,He=1023,Cd=1024,Pd=1025,Bs=1026,Vs=1027,hs=1028,Co=1029,Ld=1030,Ih=1031,Kv=1032,Dh=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Zc=35840,Kc=35841,Jc=35842,jc=35843,Qc=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,cl=37814,ll=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,La=36492,gl=36494,vl=36495,Id=36283,xl=36284,_l=36285,yl=36286,$0=2200,Z0=2201,K0=2202,ka=2300,Ml=2301,Yc=2302,Us=2400,Ns=2401,Ha=2402,Uh=2500,Dd=2501,Jv=0,jv=1,Qv=2,J0=3200,j0=3201,tx=3202,ex=3203,us=0,Q0=1,Qn="",Fn="srgb",si="srgb-linear",Nh="display-p3",Po="display-p3-linear",Va="linear",xe="srgb",Ga="rec709",Wa="p3",nx=0,Ls=7680,ix=7681,sx=7682,rx=7683,ax=34055,ox=34056,cx=5386,lx=512,hx=513,ux=514,fx=515,dx=516,px=517,mx=518,sf=519,tg=512,eg=513,ng=514,Ud=515,ig=516,sg=517,rg=518,ag=519,qa=35044,gx=35048,vx=35040,xx=35045,_x=35049,yx=35041,Mx=35046,bx=35050,Sx=35042,wx="100",zn="300 es",fi=2e3,Xa=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dp=1234567,zs=Math.PI/180,Wr=180/Math.PI;function Tn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function Nd(s,t){return(s%t+t)%t}function Ex(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Tx(s,t,e){return s!==t?(e-s)/(t-s):0}function Ia(s,t,e){return(1-e)*s+e*t}function Ax(s,t,e,n){return Ia(s,t,1-Math.exp(-e*n))}function Rx(s,t=1){return t-Math.abs(Nd(s,t*2)-t)}function Cx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Px(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Lx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ix(s,t){return s+Math.random()*(t-s)}function Dx(s){return s*(.5-Math.random())}function Ux(s){s!==void 0&&(Dp=s);let t=Dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nx(s){return s*zs}function Fx(s){return s*Wr}function Ox(s){return(s&s-1)===0&&s!==0}function Bx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Kt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Hx={DEG2RAD:zs,RAD2DEG:Wr,generateUUID:Tn,clamp:Ce,euclideanModulo:Nd,mapLinear:Ex,inverseLerp:Tx,lerp:Ia,damp:Ax,pingpong:Rx,smoothstep:Cx,smootherstep:Px,randInt:Lx,randFloat:Ix,randFloatSpread:Dx,seededRandom:Ux,degToRad:Nx,radToDeg:Fx,isPowerOfTwo:Ox,ceilPowerOfTwo:Bx,floorPowerOfTwo:zx,setQuaternionFromProperEuler:kx,normalize:Kt,denormalize:dn},q=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],x=i[4],y=i[7],R=i[2],M=i[5],E=i[8];return r[0]=a*v+o*_+c*R,r[3]=a*g+o*x+c*M,r[6]=a*p+o*y+c*E,r[1]=l*v+h*_+u*R,r[4]=l*g+h*x+u*M,r[7]=l*p+h*y+u*E,r[2]=f*v+d*_+m*R,r[5]=f*g+d*x+m*M,r[8]=f*p+d*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(du.makeScale(t,e)),this}rotate(t){return this.premultiply(du.makeRotation(-t)),this}translate(t,e){return this.premultiply(du.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},du=new Zt;function og(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Or(s,t){return new Vx[s](t)}function Ya(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cg(){let s=Ya("canvas");return s.style.display="block",s}var Up={};function kr(s){s in Up||(Up[s]=!0,console.warn(s))}function Gx(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Np=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fp=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ua={[si]:{transfer:Va,primaries:Ga,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Fn]:{transfer:xe,primaries:Ga,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Po]:{transfer:Va,primaries:Wa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Fp),fromReference:s=>s.applyMatrix3(Np)},[Nh]:{transfer:xe,primaries:Wa,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Fp),fromReference:s=>s.applyMatrix3(Np).convertLinearToSRGB()}},Wx=new Set([si,Po]),ce={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Wx.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=ua[t].toReference,i=ua[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ua[s].primaries},getTransfer:function(s){return s===Qn?Va:ua[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(ua[t].luminanceCoefficients)}};function Hr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pu(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mr===void 0&&(mr=Ya("canvas")),mr.width=t.width,mr.height=t.height;let n=mr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hr(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hr(e[n]/255)*255):e[n]=Hr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qx=0,Di=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(mu(i[a].image)):r.push(mu(i[a]))}else r=mu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function mu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xx=0,Ee=class s extends kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=pn,i=pn,r=_e,a=Ge,o=He,c=gi,l=s.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Tn(),this.name="",this.source=new Di(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=Rh;Ee.DEFAULT_ANISOTROPY=1;var zt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(d+1)/2,R=(p+1)/2,M=(h+f)/4,E=(u+v)/4,C=(m+g)/4;return x>y&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=E/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=C/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new zt(0,0,t,e),this.scissorTest=!1,this.viewport=new zt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ee(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Di(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Me=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends Ee{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ve,this.minFilter=ve,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},rf=class extends Me{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new qr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},$a=class extends Ee{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ve,this.minFilter=ve,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=class extends Me{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new $a(null,t,e,n),this.texture.isRenderTargetTexture=!0}},We=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-o,p=c*f+l*d+h*m+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let R=Math.sqrt(x),M=Math.atan2(R,p*_);g=Math.sin(g*M)/R,o=Math.sin(o*M)/R}let y=o*_;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gu.copy(this).projectOnVector(t),this.sub(gu)}reflect(t){return this.sub(gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gu=new P,Op=new We,Ue=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),nc.subVectors(this.max,fa),gr.subVectors(t.a,fa),vr.subVectors(t.b,fa),xr.subVectors(t.c,fa),Ji.subVectors(vr,gr),ji.subVectors(xr,vr),_s.subVectors(gr,xr);let e=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return!vu(e,gr,vr,xr,nc)||(e=[1,0,0,0,1,0,0,0,1],!vu(e,gr,vr,xr,nc))?!1:(ic.crossVectors(Ji,ji),e=[ic.x,ic.y,ic.z],vu(e,gr,vr,xr,nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,ec=new Ue,gr=new P,vr=new P,xr=new P,Ji=new P,ji=new P,_s=new P,fa=new P,nc=new P,ic=new P,ys=new P;function vu(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ys.fromArray(s,r);let o=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Yx=new Ue,da=new P,xu=new P,Ne=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(da,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(xu)),this.expandByPoint(da.copy(t.center).sub(xu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new P,_u=new P,sc=new P,Qi=new P,yu=new P,rc=new P,Mu=new P,vi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_u.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(_u);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sc),o=Qi.dot(this.direction),c=-Qi.dot(sc),l=Qi.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(_u).addScaledVector(sc,f),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,i,r){yu.subVectors(e,t),rc.subVectors(n,t),Mu.crossVectors(yu,rc);let a=this.direction.dot(Mu),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,t);let c=o*this.direction.dot(rc.crossVectors(Qi,rc));if(c<0)return null;let l=o*this.direction.dot(yu.cross(Qi));if(l<0||c+l>a)return null;let h=-o*Qi.dot(Mu);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class s{constructor(t,e,n,i,r,a,o,c,l,h,u,f,d,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,d,m,v,g)}set(t,e,n,i,r,a,o,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($x,t,Zx)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ts.crossVectors(n,wn),ts.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ts.crossVectors(n,wn)),ts.normalize(),ac.crossVectors(wn,ts),i[0]=ts.x,i[4]=ac.x,i[8]=wn.x,i[1]=ts.y,i[5]=ac.y,i[9]=wn.y,i[2]=ts.z,i[6]=ac.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],x=n[7],y=n[11],R=n[15],M=i[0],E=i[4],C=i[8],w=i[12],b=i[1],I=i[5],O=i[9],F=i[13],k=i[2],G=i[6],V=i[10],Q=i[14],W=i[3],dt=i[7],gt=i[11],_t=i[15];return r[0]=a*M+o*b+c*k+l*W,r[4]=a*E+o*I+c*G+l*dt,r[8]=a*C+o*O+c*V+l*gt,r[12]=a*w+o*F+c*Q+l*_t,r[1]=h*M+u*b+f*k+d*W,r[5]=h*E+u*I+f*G+d*dt,r[9]=h*C+u*O+f*V+d*gt,r[13]=h*w+u*F+f*Q+d*_t,r[2]=m*M+v*b+g*k+p*W,r[6]=m*E+v*I+g*G+p*dt,r[10]=m*C+v*O+g*V+p*gt,r[14]=m*w+v*F+g*Q+p*_t,r[3]=_*M+x*b+y*k+R*W,r[7]=_*E+x*I+y*G+R*dt,r[11]=_*C+x*O+y*V+R*gt,r[15]=_*w+x*F+y*Q+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=u*g*l-v*f*l+v*c*d-o*g*d-u*c*p+o*f*p,x=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,y=h*v*l-m*u*l+m*o*d-a*v*d-h*o*p+a*u*p,R=m*u*c-h*v*c-m*o*f+a*v*f+h*o*g-a*u*g,M=e*_+n*x+i*y+r*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=_*E,t[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*p-n*f*p)*E,t[2]=(o*g*r-v*c*r+v*i*l-n*g*l-o*i*p+n*c*p)*E,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*E,t[4]=x*E,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*E,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*E,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*d+e*c*d)*E,t[8]=y*E,t[9]=(m*u*r-h*v*r-m*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(a*v*r-m*o*r+m*n*l-e*v*l-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*E,t[12]=R*E,t[13]=(h*v*i-m*u*i+m*n*f-e*v*f-h*n*g+e*u*g)*E,t[14]=(m*o*i-a*v*i-m*n*c+e*v*c+a*n*g-e*o*g)*E,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,v=a*h,g=a*u,p=o*u,_=c*l,x=c*h,y=c*u,R=n.x,M=n.y,E=n.z;return i[0]=(1-(v+p))*R,i[1]=(d+y)*R,i[2]=(m-x)*R,i[3]=0,i[4]=(d-y)*M,i[5]=(1-(f+p))*M,i[6]=(g+_)*M,i[7]=0,i[8]=(m+x)*E,i[9]=(g-_)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=_r.set(i[0],i[1],i[2]).length(),a=_r.set(i[4],i[5],i[6]).length(),o=_r.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Kn.copy(this);let l=1/r,h=1/a,u=1/o;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=fi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,m;if(o===fi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xa)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=fi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*l,d=(n+i)*h,m,v;if(o===fi)m=(a+r)*u,v=-2*u;else if(o===Xa)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new P,Kn=new At,$x=new P(0,0,0),Zx=new P(1,1,1),ts=new P,ac=new P,wn=new P,Bp=new At,zp=new We,mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zp.setFromEuler(this),this.setFromQuaternion(zp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kx=0,kp=new P,yr=new We,Ri=new At,oc=new P,pa=new P,Jx=new P,jx=new We,Hp=new P(1,0,0),Vp=new P(0,1,0),Gp=new P(0,0,1),Wp={type:"added"},Qx={type:"removed"},Mr={type:"childadded",child:null},bu={type:"childremoved",child:null},he=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new mn,n=new We,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new Zt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Vp,t)}rotateZ(t){return this.rotateOnAxis(Gp,t)}translateOnAxis(t,e){return kp.copy(t).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Vp,t)}translateZ(t){return this.translateOnAxis(Gp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oc.copy(t):oc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(pa,oc,this.up):Ri.lookAt(oc,pa,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(Ri),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wp),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qx),bu.child=t,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wp),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,Jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,jx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};he.DEFAULT_UP=new P(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new P,Ci=new P,Su=new P,Pi=new P,br=new P,Sr=new P,qp=new P,wu=new P,Eu=new P,Tu=new P,Ui=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Jn.subVectors(i,e),Ci.subVectors(n,e),Su.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(Ci),c=Jn.dot(Su),l=Ci.dot(Ci),h=Ci.dot(Su),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(a,Pi.y),c.addScaledVector(o,Pi.z),c)}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),Ci.subVectors(t,e),Jn.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;br.subVectors(i,n),Sr.subVectors(r,n),wu.subVectors(t,n);let c=br.dot(wu),l=Sr.dot(wu);if(c<=0&&l<=0)return e.copy(n);Eu.subVectors(t,i);let h=br.dot(Eu),u=Sr.dot(Eu);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(br,a);Tu.subVectors(t,r);let d=br.dot(Tu),m=Sr.dot(Tu);if(m>=0&&d<=m)return e.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Sr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return qp.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(qp,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Au(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Nd(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Au(a,r,t+1/3),this.g=Au(a,r,t),this.b=Au(a,r,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=lg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}copyLinearToSRGB(t){return this.r=pu(t.r),this.g=pu(t.g),this.b=pu(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return ce.fromWorkingColorSpace(sn.copy(this),t),Math.round(Ce(sn.r*255,0,255))*65536+Math.round(Ce(sn.g*255,0,255))*256+Math.round(Ce(sn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Fn){ce.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,i=sn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(cc);let n=Ia(es.h,cc.h,e),i=Ia(es.s,cc.s,e),r=Ia(es.l,cc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new mt;mt.NAMES=lg;var t_=0,Ze=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=Os,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=ks,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==ks&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends Ze{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ii=e_();function e_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function gn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ce(s,-65504,65504),Ii.floatView[0]=s;let t=Ii.uint32View[0],e=t>>23&511;return Ii.baseTable[e]+((t&8388607)>>Ii.shiftTable[e])}function wa(s){let t=s>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[t]+(s&1023)]+Ii.exponentTable[t],Ii.floatView[0]}var Fd={toHalfFloat:gn,fromHalfFloat:wa},ke=new P,lc=new q,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return kr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lc.fromBufferAttribute(this,e),lc.applyMatrix3(t),this.setXY(e,lc.x,lc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qa&&(t.usage=this.usage),t}},of=class extends ee{constructor(t,e,n){super(new Int8Array(t),e,n)}},cf=class extends ee{constructor(t,e,n){super(new Uint8Array(t),e,n)}},lf=class extends ee{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},hf=class extends ee{constructor(t,e,n){super(new Int16Array(t),e,n)}},Za=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}},uf=class extends ee{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ka=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ff=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=wa(this.array[t*this.itemSize]);return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=gn(e),this}getY(t){let e=wa(this.array[t*this.itemSize+1]);return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=gn(e),this}getZ(t){let e=wa(this.array[t*this.itemSize+2]);return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=gn(e),this}getW(t){let e=wa(this.array[t*this.itemSize+3]);return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=gn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.array[t+0]=gn(e),this.array[t+1]=gn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[t+0]=gn(e),this.array[t+1]=gn(n),this.array[t+2]=gn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[t+0]=gn(e),this.array[t+1]=gn(n),this.array[t+2]=gn(i),this.array[t+3]=gn(r),this}},wt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},n_=0,Nn=new At,Ru=new he,wr=new P,En=new Ue,ma=new Ue,$e=new P,Xt=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(og(t)?Ka:Za)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Ru.lookAt(t),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new wt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(En.min,ma.min),En.expandByPoint($e),$e.addVectors(En.max,ma.max),En.expandByPoint($e)):(En.expandByPoint(ma.min),En.expandByPoint(ma.max))}En.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$e.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(t,l),$e.add(wr)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let l=new P,h=new P,u=new P,f=new q,d=new q,m=new q,v=new P,g=new P;function p(C,w,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),o[C].add(v),o[w].add(v),o[b].add(v),c[C].add(g),c[w].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,w=_.length;C<w;++C){let b=_[C],I=b.start,O=b.count;for(let F=I,k=I+O;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new P,y=new P,R=new P,M=new P;function E(C){R.fromBufferAttribute(i,C),M.copy(R);let w=o[C];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(M,w);let I=y.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,w=_.length;C<w;++C){let b=_[C],I=b.start,O=b.count;for(let F=I,k=I+O;F<k;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new At,Ms=new vi,hc=new Ne,Yp=new P,Er=new P,Tr=new P,Ar=new P,Cu=new P,uc=new P,fc=new q,dc=new q,pc=new q,$p=new P,Zp=new P,Kp=new P,mc=new P,gc=new P,ae=class extends he{constructor(t=new Xt,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){uc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Cu.fromBufferAttribute(u,t),a?uc.addScaledVector(Cu,h):uc.addScaledVector(Cu.sub(e),h))}e.add(uc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(hc.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(hc,Yp)===null||Ms.origin.distanceToSquared(Yp)>(t.far-t.near)**2))&&(Xp.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,R=x;y<R;y+=3){let M=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);i=vc(this,p,t,n,l,h,u,M,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);i=vc(this,a,t,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,R=x;y<R;y+=3){let M=y,E=y+1,C=y+2;i=vc(this,p,t,n,l,h,u,M,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,x=g+1,y=g+2;i=vc(this,a,t,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function i_(s,t,e,n,i,r,a,o){let c;if(t.side===Qe?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===ei,o),c===null)return null;gc.copy(o),gc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(gc);return l<e.near||l>e.far?null:{distance:l,point:gc.clone(),object:s}}function vc(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Er),s.getVertexPosition(c,Tr),s.getVertexPosition(l,Ar);let h=i_(s,t,e,n,Er,Tr,Ar,mc);if(h){i&&(fc.fromBufferAttribute(i,o),dc.fromBufferAttribute(i,c),pc.fromBufferAttribute(i,l),h.uv=Ui.getInterpolation(mc,Er,Tr,Ar,fc,dc,pc,new q)),r&&(fc.fromBufferAttribute(r,o),dc.fromBufferAttribute(r,c),pc.fromBufferAttribute(r,l),h.uv1=Ui.getInterpolation(mc,Er,Tr,Ar,fc,dc,pc,new q)),a&&($p.fromBufferAttribute(a,o),Zp.fromBufferAttribute(a,c),Kp.fromBufferAttribute(a,l),h.normal=Ui.getInterpolation(mc,Er,Tr,Ar,$p,Zp,Kp,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};Ui.getNormal(Er,Tr,Ar,u.normal),h.face=u}return h}var ki=class s extends Xt{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function m(v,g,p,_,x,y,R,M,E,C,w){let b=y/E,I=R/C,O=y/2,F=R/2,k=M/2,G=E+1,V=C+1,Q=0,W=0,dt=new P;for(let gt=0;gt<V;gt++){let _t=gt*I-F;for(let Qt=0;Qt<G;Qt++){let le=Qt*b-O;dt[v]=le*_,dt[g]=_t*x,dt[p]=k,l.push(dt.x,dt.y,dt.z),dt[v]=0,dt[g]=0,dt[p]=M>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Qt/E),u.push(1-gt/C),Q+=1}}for(let gt=0;gt<C;gt++)for(let _t=0;_t<E;_t++){let Qt=f+_t+G*gt,le=f+_t+G*(gt+1),X=f+(_t+1)+G*(gt+1),nt=f+(_t+1)+G*gt;c.push(Qt,le,nt),c.push(le,X,nt),W+=6}o.addGroup(d,W,w),d+=W,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=Yr(s[e]);for(let i in n)t[i]=n[i]}return t}function s_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hg(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var ug={clone:Yr,merge:fn},r_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Ze{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r_,this.fragmentShader=a_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=s_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},as=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new P,Jp=new q,jp=new q,Pe=class extends as{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Jp,jp),e.subVectors(jp,Jp)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rr=-90,Cr=1,$r=class extends he{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pe(Rr,Cr,t,e);i.layers=this.layers,this.add(i);let r=new Pe(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let a=new Pe(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let o=new Pe(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let c=new Pe(Rr,Cr,t,e);c.layers=this.layers,this.add(c);let l=new Pe(Rr,Cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gs=class extends Ee{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Bi,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gs(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ki(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Fi});r.uniforms.tEquirect.value=e;let a=new ae(i,r),o=e.minFilter;return e.minFilter===Ge&&(e.minFilter=_e),new $r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Pu=new P,o_=new P,c_=new Zt,On=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pu.subVectors(n,e).cross(o_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||c_.getNormalMatrix(t),i=this.coplanarPoint(Pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Ne,xc=new P,Hi=class{constructor(t=new On,e=new On,n=new On,i=new On,r=new On,a=new On){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],v=i[10],g=i[11],p=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,g-d,y-p).normalize(),n[1].setComponents(c+r,f+l,g+d,y+p).normalize(),n[2].setComponents(c+a,f+h,g+m,y+_).normalize(),n[3].setComponents(c-a,f-h,g-m,y-_).normalize(),n[4].setComponents(c-o,f-u,g-v,y-x).normalize(),e===fi)n[5].setComponents(c+o,f+u,g+v,y+x).normalize();else if(e===Xa)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(xc.x=i.normal.x>0?t.max.x:t.min.x,xc.y=i.normal.y>0?t.max.y:t.min.y,xc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fg(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function l_(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c._updateRange,f=c.updateRanges;if(s.bindBuffer(l,o),u.count===-1&&f.length===0&&s.bufferSubData(l,0,h),f.length!==0){for(let d=0,m=f.length;d<m;d++){let v=f[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}u.count!==-1&&(s.bufferSubData(l,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Hn=class s extends Xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*f-a;for(let x=0;x<l;x++){let y=x*u-r;m.push(y,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let x=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),M=_+1+l*p;d.push(x,y,M),d.push(y,R,M)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,f_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,w_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,D_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,U_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k_="gl_FragColor = linearToOutputTexel( gl_FragColor );",H_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ey=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ny=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ly=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_y=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,by=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$y=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,g1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,x1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,w1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,R1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,P1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,H1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:h_,alphahash_pars_fragment:u_,alphamap_fragment:f_,alphamap_pars_fragment:d_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:v_,batching_pars_vertex:x_,batching_vertex:__,begin_vertex:y_,beginnormal_vertex:M_,bsdfs:b_,iridescence_fragment:S_,bumpmap_pars_fragment:w_,clipping_planes_fragment:E_,clipping_planes_pars_fragment:T_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:P_,color_pars_vertex:L_,color_vertex:I_,common:D_,cube_uv_reflection_fragment:U_,defaultnormal_vertex:N_,displacementmap_pars_vertex:F_,displacementmap_vertex:O_,emissivemap_fragment:B_,emissivemap_pars_fragment:z_,colorspace_fragment:k_,colorspace_pars_fragment:H_,envmap_fragment:V_,envmap_common_pars_fragment:G_,envmap_pars_fragment:W_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:ny,envmap_vertex:X_,fog_vertex:Y_,fog_pars_vertex:$_,fog_fragment:Z_,fog_pars_fragment:K_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:j_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:ty,lights_pars_begin:ey,lights_toon_fragment:iy,lights_toon_pars_fragment:sy,lights_phong_fragment:ry,lights_phong_pars_fragment:ay,lights_physical_fragment:oy,lights_physical_pars_fragment:cy,lights_fragment_begin:ly,lights_fragment_maps:hy,lights_fragment_end:uy,logdepthbuf_fragment:fy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:vy,map_particle_fragment:xy,map_particle_pars_fragment:_y,metalnessmap_fragment:yy,metalnessmap_pars_fragment:My,morphinstance_vertex:by,morphcolor_vertex:Sy,morphnormal_vertex:wy,morphtarget_pars_vertex:Ey,morphtarget_vertex:Ty,normal_fragment_begin:Ay,normal_fragment_maps:Ry,normal_pars_fragment:Cy,normal_pars_vertex:Py,normal_vertex:Ly,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Fy,opaque_fragment:Oy,packing:By,premultiplied_alpha_fragment:zy,project_vertex:ky,dithering_fragment:Hy,dithering_pars_fragment:Vy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Xy,shadowmap_vertex:Yy,shadowmask_pars_fragment:$y,skinbase_vertex:Zy,skinning_pars_vertex:Ky,skinning_vertex:Jy,skinnormal_vertex:jy,specularmap_fragment:Qy,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:a1,uv_vertex:o1,worldpos_vertex:c1,background_vert:l1,background_frag:h1,backgroundCube_vert:u1,backgroundCube_frag:f1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:v1,distanceRGBA_frag:x1,equirect_vert:_1,equirect_frag:y1,linedashed_vert:M1,linedashed_frag:b1,meshbasic_vert:S1,meshbasic_frag:w1,meshlambert_vert:E1,meshlambert_frag:T1,meshmatcap_vert:A1,meshmatcap_frag:R1,meshnormal_vert:C1,meshnormal_frag:P1,meshphong_vert:L1,meshphong_frag:I1,meshphysical_vert:D1,meshphysical_frag:U1,meshtoon_vert:N1,meshtoon_frag:F1,points_vert:O1,points_frag:B1,shadow_vert:z1,shadow_frag:k1,sprite_vert:H1,sprite_frag:V1},lt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},jn={basic:{uniforms:fn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:fn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:fn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:fn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:fn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:fn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:fn([lt.points,lt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:fn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:fn([lt.common,lt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:fn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:fn([lt.sprite,lt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:fn([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:fn([lt.lights,lt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};jn.physical={uniforms:fn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var _c={r:0,b:0,g:0},Ss=new mn,G1=new At;function W1(s,t,e,n,i,r,a){let o=new mt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1,y=m(_);y===null?p(o,c):y&&y.isColor&&(p(y,1),x=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,x){let y=m(x);y&&(y.isCubeTexture||y.mapping===ta)?(h===void 0&&(h=new ae(new ki(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Yr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ss.copy(x.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ss)),h.material.toneMapped=ce.getTransfer(y.colorSpace)!==xe,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ae(new Hn(2,2),new An({name:"BackgroundMaterial",uniforms:Yr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(_c,hg(s)),n.buffers.color.setClear(_c.r,_c.g,_c.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:v,addToRenderList:g}}function q1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(b,I,O,F,k){let G=!1,V=u(F,O,I);r!==V&&(r=V,l(r.object)),G=d(b,F,O,k),G&&m(b,F,O,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(b,I,O,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,I,O){let F=O.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let G=k[I.id];G===void 0&&(G={},k[I.id]=G);let V=G[F];return V===void 0&&(V=f(c()),G[F]=V),V}function f(b){let I=[],O=[],F=[];for(let k=0;k<e;k++)I[k]=0,O[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,I,O,F){let k=r.attributes,G=I.attributes,V=0,Q=O.getAttributes();for(let W in Q)if(Q[W].location>=0){let gt=k[W],_t=G[W];if(_t===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(b,I,O,F){let k={},G=I.attributes,V=0,Q=O.getAttributes();for(let W in Q)if(Q[W].location>=0){let gt=G[W];gt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),k[W]=_t,V++}r.attributes=k,r.attributesNum=V,r.index=F}function v(){let b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function g(b){p(b,0)}function p(b,I){let O=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;O[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),k[b]!==I&&(s.vertexAttribDivisor(b,I),k[b]=I)}function _(){let b=r.newAttributes,I=r.enabledAttributes;for(let O=0,F=I.length;O<F;O++)I[O]!==b[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function x(b,I,O,F,k,G,V){V===!0?s.vertexAttribIPointer(b,I,O,k,G):s.vertexAttribPointer(b,I,O,F,k,G)}function y(b,I,O,F){v();let k=F.attributes,G=O.getAttributes(),V=I.defaultAttributeValues;for(let Q in G){let W=G[Q];if(W.location>=0){let dt=k[Q];if(dt===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){let gt=dt.normalized,_t=dt.itemSize,Qt=t.get(dt);if(Qt===void 0)continue;let le=Qt.buffer,X=Qt.type,nt=Qt.bytesPerElement,bt=X===s.INT||X===s.UNSIGNED_INT||dt.gpuType===Ch;if(dt.isInterleavedBufferAttribute){let ut=dt.data,Dt=ut.stride,Gt=dt.offset;if(ut.isInstancedInterleavedBuffer){for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot,ut.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Ot=0;Ot<W.locationSize;Ot++)x(W.location+Ot,_t/W.locationSize,X,gt,Dt*nt,(Gt+_t/W.locationSize*Ot)*nt,bt)}else{if(dt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,dt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut);s.bindBuffer(s.ARRAY_BUFFER,le);for(let ut=0;ut<W.locationSize;ut++)x(W.location+ut,_t/W.locationSize,X,gt,_t*nt,_t/W.locationSize*ut*nt,bt)}}else if(V!==void 0){let gt=V[Q];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(W.location,gt);break;case 3:s.vertexAttrib3fv(W.location,gt);break;case 4:s.vertexAttrib4fv(W.location,gt);break;default:s.vertexAttrib1fv(W.location,gt)}}}}_()}function R(){C();for(let b in n){let I=n[b];for(let O in I){let F=I[O];for(let k in F)h(F[k].object),delete F[k];delete I[O]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let O in I){let F=I[O];for(let k in F)h(F[k].object),delete F[k];delete I[O]}delete n[b.id]}function E(b){for(let I in n){let O=n[I];if(O[b.id]===void 0)continue;let F=O[b.id];for(let k in F)h(F[k].object),delete F[k];delete O[b.id]}}function C(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function X1(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v];for(let v=0;v<f.length;v++)e.update(m,n,f[v])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Y1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(M){return!(M!==He&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let E=M===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==gi&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==vn&&!E)}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:p,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:y,maxSamples:R}}function $1(s){let t=this,e=null,n=0,i=!1,r=!1,a=new On,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,x=_*4,y=p.clippingState||null;c.value=y,y=h(m,f,x,d);for(let R=0;R!==x;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Z1(s){let t=new WeakMap;function e(a,o){return o===Oa?a.mapping=Bi:o===Ba&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oa||o===Ba)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Zr(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _i=class extends as{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Br=4,Qp=[.125,.215,.35,.446,.526,.582],Ds=20,Lu=new _i,tm=new mt,Iu=null,Du=0,Uu=0,Nu=!1,Is=(1+Math.sqrt(5))/2,Pr=1/Is,em=[new P(-Is,Pr,0),new P(Is,Pr,0),new P(-Pr,0,Is),new P(Pr,0,Is),new P(0,Is,-Pr),new P(0,Is,Pr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Iu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Iu,Du,Uu),this._renderer.xr.enabled=Nu,t.scissorTest=!1,yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Iu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:ii,format:He,colorSpace:si,depthBuffer:!1},i=nm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K1(r)),this._blurMaterial=J1(r,t,e)}return i}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Lu)}_sceneToCubeUV(t,e,n,i){let o=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(tm),h.toneMapping=ti,h.autoClear=!1;let d=new xi({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new ae(new ki,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(tm),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;yc(i,_*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Bi||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=im());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;yc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Lu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=em[(i-r-1)%em.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Ds;g>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ds}`);let p=[],_=0;for(let E=0;E<Ds;++E){let C=E/v,w=Math.exp(-C*C/2);p.push(w),E===0?_+=w:E<g&&(_+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let y=this._sizeLods[i],R=3*y*(i>x-Br?i-x+Br:0),M=4*(this._cubeSize-y);yc(e,R,M,3*y,2*y),c.setRenderTarget(e),c.render(u,Lu)}};function K1(s){let t=[],e=[],n=[],i=s,r=s-Br+1+Qp.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Br?c=Qp[a-s+Br-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,C=M>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(w,v*m*M),x.set(f,g*m*M);let b=[M,M,M,M,M,M];y.set(b,p*m*M)}let R=new Xt;R.setAttribute("position",new ee(_,v)),R.setAttribute("uv",new ee(x,g)),R.setAttribute("faceIndex",new ee(y,p)),t.push(R),i>Br&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nm(s,t,e){let n=new Me(s,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function J1(s,t,e){let n=new Float32Array(Ds),i=new P(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function im(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function sm(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Od(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function j1(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Oa||c===Ba,h=c===Bi||c===rs;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ja(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Ja(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Q1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tM(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){let R=_[x+0],M=_[x+1],E=_[x+2];f.push(R,M,M,E,E,R)}}else if(m!==void 0){let _=m.array;v=m.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let R=x+0,M=x+1,E=x+2;f.push(R,M,M,E,E,R)}}else return;let g=new(og(f)?Ka:Za)(f,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function eM(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_];for(let _=0;_<v.length;_++)e.update(p,n,v[_])}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function iM(s,t,e){let n=new WeakMap,i=new zt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*R*4*u),E=new qr(M,y,R,u);E.type=vn,E.needsUpdate=!0;let C=x*4;for(let b=0;b<u;b++){let I=g[b],O=p[b],F=_[b],k=y*R*4*b;for(let G=0;G<I.count;G++){let V=G*C;d===!0&&(i.fromBufferAttribute(I,G),M[k+V+0]=i.x,M[k+V+1]=i.y,M[k+V+2]=i.z,M[k+V+3]=0),m===!0&&(i.fromBufferAttribute(O,G),M[k+V+4]=i.x,M[k+V+5]=i.y,M[k+V+6]=i.z,M[k+V+7]=0),v===!0&&(i.fromBufferAttribute(F,G),M[k+V+8]=i.x,M[k+V+9]=i.y,M[k+V+10]=i.z,M[k+V+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new q(y,R)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function sM(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ja=class extends Ee{constructor(t,e,n,i,r,a,o,c,l,h=Bs){if(h!==Bs&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bs&&(n=zi),n===void 0&&h===Vs&&(n=Hs),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ve,this.minFilter=c!==void 0?c:ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dg=new Ee,rm=new ja(1,1),pg=new qr,mg=new $a,gg=new Gs,am=[],om=[],cm=new Float32Array(16),lm=new Float32Array(9),hm=new Float32Array(4);function ea(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=am[i];if(r===void 0&&(r=new Float32Array(i),am[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fh(s,t){let e=om[t];e===void 0&&(e=new Int32Array(t),om[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function aM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function oM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function cM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function lM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;hm.set(n),s.uniformMatrix2fv(this.addr,!1,hm),Xe(e,n)}}function hM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;lm.set(n),s.uniformMatrix3fv(this.addr,!1,lm),Xe(e,n)}}function uM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;cm.set(n),s.uniformMatrix4fv(this.addr,!1,cm),Xe(e,n)}}function fM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function pM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function mM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function gM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function _M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function yM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(rm.compareFunction=Ud,r=rm):r=dg,e.setTexture2D(t||r,i)}function MM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mg,i)}function bM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gg,i)}function SM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pg,i)}function wM(s){switch(s){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return cM;case 35674:return lM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return fM;case 35667:case 35671:return dM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return vM;case 36295:return xM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return SM}}function EM(s,t){s.uniform1fv(this.addr,t)}function TM(s,t){let e=ea(t,this.size,2);s.uniform2fv(this.addr,e)}function AM(s,t){let e=ea(t,this.size,3);s.uniform3fv(this.addr,e)}function RM(s,t){let e=ea(t,this.size,4);s.uniform4fv(this.addr,e)}function CM(s,t){let e=ea(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function PM(s,t){let e=ea(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function LM(s,t){let e=ea(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function IM(s,t){s.uniform1iv(this.addr,t)}function DM(s,t){s.uniform2iv(this.addr,t)}function UM(s,t){s.uniform3iv(this.addr,t)}function NM(s,t){s.uniform4iv(this.addr,t)}function FM(s,t){s.uniform1uiv(this.addr,t)}function OM(s,t){s.uniform2uiv(this.addr,t)}function BM(s,t){s.uniform3uiv(this.addr,t)}function zM(s,t){s.uniform4uiv(this.addr,t)}function kM(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||dg,r[a])}function HM(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||mg,r[a])}function VM(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||gg,r[a])}function GM(s,t,e){let n=this.cache,i=t.length,r=Fh(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||pg,r[a])}function WM(s){switch(s){case 5126:return EM;case 35664:return TM;case 35665:return AM;case 35666:return RM;case 35674:return CM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return IM;case 35667:case 35671:return DM;case 35668:case 35672:return UM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return OM;case 36295:return BM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}}var df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wM(e.type)}},pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=WM(e.type)}},mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function um(s,t){s.seq.push(t),s.map[t.id]=t}function qM(s,t,e){let n=s.name,i=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),a=Fu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){um(e,l===void 0?new df(o,s,t):new pf(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new mf(o),um(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);qM(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function fm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var XM=37297,YM=0;function $M(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ZM(s){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(s),n;switch(t===e?n="":t===Wa&&e===Ga?n="LinearDisplayP3ToLinearSRGB":t===Ga&&e===Wa&&(n="LinearSRGBToLinearDisplayP3"),s){case si:case Po:return[n,"LinearTransferOETF"];case Fn:case Nh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function dm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+$M(s.getShaderSource(t),a)}else return i}function KM(s,t){let e=ZM(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function JM(s,t){let e;switch(t){case k0:e="Linear";break;case H0:e="Reinhard";break;case V0:e="Cineon";break;case G0:e="ACESFilmic";break;case q0:e="AgX";break;case X0:e="Neutral";break;case W0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new P;function jM(){ce.getLuminanceCoefficients(Mc);let s=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function tb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ea(s){return s!==""}function pm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(s){return s.replace(nb,sb)}var ib=new Map;function sb(s,t){let e=Jt[t];if(e===void 0){let n=ib.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gf(e)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(s){return s.replace(rb,ab)}function ab(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ob(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===p0?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function cb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bi:case rs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lb(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function hb(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case B0:t="ENVMAP_BLENDING_MIX";break;case z0:t="ENVMAP_BLENDING_ADD";break}return t}function ub(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fb(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ob(e),l=cb(e),h=lb(e),u=hb(e),f=ub(e),d=QM(e),m=tb(r),v=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ea).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(g=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ti?JM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,KM("linearToOutputTexel",e.outputColorSpace),jM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=gf(a),a=pm(a,e),a=mm(a,e),o=gf(o),o=pm(o,e),o=mm(o,e),a=gm(a),o=gm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===zn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=_+g+a,y=_+p+o,R=fm(i,i.VERTEX_SHADER,x),M=fm(i,i.FRAGMENT_SHADER,y);i.attachShader(v,R),i.attachShader(v,M),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(I){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(R).trim(),k=i.getShaderInfoLog(M).trim(),G=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,M);else{let Q=dm(i,R,"vertex"),W=dm(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+Q+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||k==="")&&(V=!1);V&&(I.diagnostics={runnable:G,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(R),i.deleteShader(M),C=new Vr(i,v),w=eb(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,XM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=YM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=M,this}var db=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xf(t),e.set(t,n)),n}},xf=class{constructor(t){this.id=db++,this.code=t,this.usedTimes=0}};function pb(s,t,e,n,i,r,a){let o=new Xr,c=new vf,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,b,I,O,F){let k=O.fog,G=F.geometry,V=w.isMeshStandardMaterial?O.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),W=Q&&Q.mapping===ta?Q.image.height:null,dt=m[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=gt!==void 0?gt.length:0,Qt=0;G.morphAttributes.position!==void 0&&(Qt=1),G.morphAttributes.normal!==void 0&&(Qt=2),G.morphAttributes.color!==void 0&&(Qt=3);let le,X,nt,bt;if(dt){let ue=jn[dt];le=ue.vertexShader,X=ue.fragmentShader}else le=w.vertexShader,X=w.fragmentShader,c.update(w),nt=c.getVertexShaderID(w),bt=c.getFragmentShaderID(w);let ut=s.getRenderTarget(),Dt=F.isInstancedMesh===!0,Gt=F.isBatchedMesh===!0,Ot=!!w.map,oe=!!w.matcap,A=!!Q,st=!!w.aoMap,tt=!!w.lightMap,pt=!!w.bumpMap,Y=!!w.normalMap,Ut=!!w.displacementMap,ft=!!w.emissiveMap,Mt=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,z=w.clearcoat>0,K=w.dispersion>0,Z=w.iridescence>0,j=w.sheen>0,Lt=w.transmission>0,ht=S&&!!w.anisotropyMap,yt=z&&!!w.clearcoatMap,$t=z&&!!w.clearcoatNormalMap,it=z&&!!w.clearcoatRoughnessMap,xt=Z&&!!w.iridescenceMap,se=Z&&!!w.iridescenceThicknessMap,Vt=j&&!!w.sheenColorMap,St=j&&!!w.sheenRoughnessMap,qt=!!w.specularMap,te=!!w.specularColorMap,Se=!!w.specularIntensityMap,D=Lt&&!!w.transmissionMap,at=Lt&&!!w.thicknessMap,$=!!w.gradientMap,J=!!w.alphaMap,ct=w.alphaTest>0,Nt=!!w.alphaHash,re=!!w.extensions,Be=ti;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Be=s.toneMapping);let Je={shaderID:dt,shaderType:w.type,shaderName:w.name,vertexShader:le,fragmentShader:X,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:bt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:si,alphaToCoverage:!!w.alphaToCoverage,map:Ot,matcap:oe,envMap:A,envMapMode:A&&Q.mapping,envMapCubeUVHeight:W,aoMap:st,lightMap:tt,bumpMap:pt,normalMap:Y,displacementMap:f&&Ut,emissiveMap:ft,normalMapObjectSpace:Y&&w.normalMapType===Q0,normalMapTangentSpace:Y&&w.normalMapType===us,metalnessMap:Mt,roughnessMap:L,anisotropy:S,anisotropyMap:ht,clearcoat:z,clearcoatMap:yt,clearcoatNormalMap:$t,clearcoatRoughnessMap:it,dispersion:K,iridescence:Z,iridescenceMap:xt,iridescenceThicknessMap:se,sheen:j,sheenColorMap:Vt,sheenRoughnessMap:St,specularMap:qt,specularColorMap:te,specularIntensityMap:Se,transmission:Lt,transmissionMap:D,thicknessMap:at,gradientMap:$,opaque:w.transparent===!1&&w.blending===Os&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ct,alphaHash:Nt,combine:w.combine,mapUv:Ot&&v(w.map.channel),aoMapUv:st&&v(w.aoMap.channel),lightMapUv:tt&&v(w.lightMap.channel),bumpMapUv:pt&&v(w.bumpMap.channel),normalMapUv:Y&&v(w.normalMap.channel),displacementMapUv:Ut&&v(w.displacementMap.channel),emissiveMapUv:ft&&v(w.emissiveMap.channel),metalnessMapUv:Mt&&v(w.metalnessMap.channel),roughnessMapUv:L&&v(w.roughnessMap.channel),anisotropyMapUv:ht&&v(w.anisotropyMap.channel),clearcoatMapUv:yt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(w.sheenRoughnessMap.channel),specularMapUv:qt&&v(w.specularMap.channel),specularColorMapUv:te&&v(w.specularColorMap.channel),specularIntensityMapUv:Se&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:at&&v(w.thicknessMap.channel),alphaMapUv:J&&v(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Y||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ot||J),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Qt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:Ot&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bn,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:re&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&w.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)b.push(I),b.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(_(b,w),x(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function x(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.doubleSided&&o.enable(10),b.flipSided&&o.enable(11),b.useDepthPacking&&o.enable(12),b.dithering&&o.enable(13),b.transmission&&o.enable(14),b.sheen&&o.enable(15),b.opaque&&o.enable(16),b.pointsUvs&&o.enable(17),b.decodeVideoTexture&&o.enable(18),b.alphaToCoverage&&o.enable(19),w.push(o.mask)}function y(w){let b=m[w.type],I;if(b){let O=jn[b];I=ug.clone(O.uniforms)}else I=w.uniforms;return I}function R(w,b){let I;for(let O=0,F=h.length;O<F;O++){let k=h[O];if(k.cacheKey===b){I=k,++I.usedTimes;break}}return I===void 0&&(I=new fb(s,b,w,r),h.push(I)),I}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:C}}function mb(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function gb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function xm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _m(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,v,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function o(u,f,d,m,v,g){let p=a(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,m,v,g){let p=a(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||gb),n.length>1&&n.sort(f||xm),i.length>1&&i.sort(f||xm)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function vb(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new _m,s.set(n,[a])):i>=r.length?(a=new _m,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function xb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new mt};break;case"SpotLight":e={position:new P,direction:new P,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function _b(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yb=0;function Mb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bb(s){let t=new xb,e=_b(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new At,a=new At;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,y=0,R=0,M=0,E=0;l.sort(Mb);for(let w=0,b=l.length;w<b;w++){let I=l[w],O=I.color,F=I.intensity,k=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*F,u+=O.g*F,f+=O.b*F;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],F);E++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=V,d++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(O).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[v]=V;let Q=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,Q.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=G,y++}v++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(O).multiplyScalar(F),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=V,g++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Q=I.shadow,W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=I.shadow.matrix,x++}n.point[m]=V,m++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(F),V.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+R-M,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=E,n.version=yb++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let x=l[p];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function ym(s){let t=new bb(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sb(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new ym(s),t.set(i,[o])):r>=a.length?(o=new ym(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qa=class extends Ze{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends Ze{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Tb(s,t,e){let n=new Hi,i=new q,r=new q,a=new zt,o=new Qa({depthPacking:j0}),c=new to,l={},h=e.maxTextureSize,u={[ei]:Qe,[Qe]:ei,[Bn]:Bn},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:wb,fragmentShader:Eb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let p=this.type;this.render=function(M,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Fi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==hi&&this.type===hi,k=p===hi&&this.type!==hi;for(let G=0,V=M.length;G<V;G++){let Q=M[G],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let dt=W.getFrameExtents();if(i.multiply(dt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/dt.x),i.x=r.x*dt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/dt.y),i.y=r.y*dt.y,W.mapSize.y=r.y)),W.map===null||F===!0||k===!0){let _t=this.type!==hi?{minFilter:ve,magFilter:ve}:{};W.map!==null&&W.map.dispose(),W.map=new Me(i.x,i.y,_t),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++){let Qt=W.getViewport(_t);a.set(r.x*Qt.x,r.y*Qt.y,r.x*Qt.z,r.y*Qt.w),O.viewport(a),W.updateMatrices(Q,_t),n=W.getFrustum(),y(E,C,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===hi&&_(W,C),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,b,I)};function _(M,E){let C=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Me(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(E,null,C,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(E,null,C,d,v,null)}function x(M,E,C,w){let b=null,I=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let O=b.uuid,F=E.uuid,k=l[O];k===void 0&&(k={},l[O]=k);let G=k[F];G===void 0&&(G=b.clone(),k[F]=G,E.addEventListener("dispose",R)),b=G}if(b.visible=E.visible,b.wireframe=E.wireframe,w===hi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=s.properties.get(b);O.light=C}return b}function y(M,E,C,w,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===hi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=t.update(M),k=M.material;if(Array.isArray(k)){let G=F.groups;for(let V=0,Q=G.length;V<Q;V++){let W=G[V],dt=k[W.materialIndex];if(dt&&dt.visible){let gt=x(M,dt,w,b);M.onBeforeShadow(s,M,E,C,F,gt,W),s.renderBufferDirect(C,null,F,gt,M,W),M.onAfterShadow(s,M,E,C,F,gt,W)}}}else if(k.visible){let G=x(M,k,w,b);M.onBeforeShadow(s,M,E,C,F,G,null),s.renderBufferDirect(C,null,F,G,M,null),M.onAfterShadow(s,M,E,C,F,G,null)}}let O=M.children;for(let F=0,k=O.length;F<k;F++)y(O[F],E,C,w,b)}function R(M){M.target.removeEventListener("dispose",R);for(let C in l){let w=l[C],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function Ab(s){function t(){let D=!1,at=new zt,$=null,J=new zt(0,0,0,0);return{setMask:function(ct){$!==ct&&!D&&(s.colorMask(ct,ct,ct,ct),$=ct)},setLocked:function(ct){D=ct},setClear:function(ct,Nt,re,Be,Je){Je===!0&&(ct*=Be,Nt*=Be,re*=Be),at.set(ct,Nt,re,Be),J.equals(at)===!1&&(s.clearColor(ct,Nt,re,Be),J.copy(at))},reset:function(){D=!1,$=null,J.set(-1,0,0,0)}}}function e(){let D=!1,at=null,$=null,J=null;return{setTest:function(ct){ct?bt(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(ct){at!==ct&&!D&&(s.depthMask(ct),at=ct)},setFunc:function(ct){if($!==ct){switch(ct){case L0:s.depthFunc(s.NEVER);break;case I0:s.depthFunc(s.ALWAYS);break;case D0:s.depthFunc(s.LESS);break;case Fa:s.depthFunc(s.LEQUAL);break;case U0:s.depthFunc(s.EQUAL);break;case N0:s.depthFunc(s.GEQUAL);break;case F0:s.depthFunc(s.GREATER);break;case O0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=ct}},setLocked:function(ct){D=ct},setClear:function(ct){J!==ct&&(s.clearDepth(ct),J=ct)},reset:function(){D=!1,at=null,$=null,J=null}}}function n(){let D=!1,at=null,$=null,J=null,ct=null,Nt=null,re=null,Be=null,Je=null;return{setTest:function(ue){D||(ue?bt(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(ue){at!==ue&&!D&&(s.stencilMask(ue),at=ue)},setFunc:function(ue,Ei,li){($!==ue||J!==Ei||ct!==li)&&(s.stencilFunc(ue,Ei,li),$=ue,J=Ei,ct=li)},setOp:function(ue,Ei,li){(Nt!==ue||re!==Ei||Be!==li)&&(s.stencilOp(ue,Ei,li),Nt=ue,re=Ei,Be=li)},setLocked:function(ue){D=ue},setClear:function(ue){Je!==ue&&(s.clearStencil(ue),Je=ue)},reset:function(){D=!1,at=null,$=null,J=null,ct=null,Nt=null,re=null,Be=null,Je=null}}}let i=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],d=null,m=!1,v=null,g=null,p=null,_=null,x=null,y=null,R=null,M=new mt(0,0,0),E=0,C=!1,w=null,b=null,I=null,O=null,F=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),G=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),G=V>=2);let W=null,dt={},gt=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),Qt=new zt().fromArray(gt),le=new zt().fromArray(_t);function X(D,at,$,J){let ct=new Uint8Array(4),Nt=s.createTexture();s.bindTexture(D,Nt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<$;re++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(at+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return Nt}let nt={};nt[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),bt(s.DEPTH_TEST),r.setFunc(Fa),pt(!1),Y(ju),bt(s.CULL_FACE),st(Fi);function bt(D){l[D]!==!0&&(s.enable(D),l[D]=!0)}function ut(D){l[D]!==!1&&(s.disable(D),l[D]=!1)}function Dt(D,at){return h[D]!==at?(s.bindFramebuffer(D,at),h[D]=at,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Gt(D,at){let $=f,J=!1;if(D){$=u.get(at),$===void 0&&($=[],u.set(at,$));let ct=D.textures;if($.length!==ct.length||$[0]!==s.COLOR_ATTACHMENT0){for(let Nt=0,re=ct.length;Nt<re;Nt++)$[Nt]=s.COLOR_ATTACHMENT0+Nt;$.length=ct.length,J=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,J=!0);J&&s.drawBuffers($)}function Ot(D){return d!==D?(s.useProgram(D),d=D,!0):!1}let oe={[ui]:s.FUNC_ADD,[m0]:s.FUNC_SUBTRACT,[g0]:s.FUNC_REVERSE_SUBTRACT};oe[v0]=s.MIN,oe[x0]=s.MAX;let A={[_0]:s.ZERO,[Ao]:s.ONE,[y0]:s.SRC_COLOR,[$c]:s.SRC_ALPHA,[T0]:s.SRC_ALPHA_SATURATE,[w0]:s.DST_COLOR,[b0]:s.DST_ALPHA,[M0]:s.ONE_MINUS_SRC_COLOR,[ks]:s.ONE_MINUS_SRC_ALPHA,[E0]:s.ONE_MINUS_DST_COLOR,[S0]:s.ONE_MINUS_DST_ALPHA,[A0]:s.CONSTANT_COLOR,[R0]:s.ONE_MINUS_CONSTANT_COLOR,[C0]:s.CONSTANT_ALPHA,[P0]:s.ONE_MINUS_CONSTANT_ALPHA};function st(D,at,$,J,ct,Nt,re,Be,Je,ue){if(D===Fi){m===!0&&(ut(s.BLEND),m=!1);return}if(m===!1&&(bt(s.BLEND),m=!0),D!==To){if(D!==v||ue!==C){if((g!==ui||x!==ui)&&(s.blendEquation(s.FUNC_ADD),g=ui,x=ui),ue)switch(D){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qu:s.blendFunc(s.ONE,s.ONE);break;case tf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ef:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qu:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ef:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}p=null,_=null,y=null,R=null,M.set(0,0,0),E=0,v=D,C=ue}return}ct=ct||at,Nt=Nt||$,re=re||J,(at!==g||ct!==x)&&(s.blendEquationSeparate(oe[at],oe[ct]),g=at,x=ct),($!==p||J!==_||Nt!==y||re!==R)&&(s.blendFuncSeparate(A[$],A[J],A[Nt],A[re]),p=$,_=J,y=Nt,R=re),(Be.equals(M)===!1||Je!==E)&&(s.blendColor(Be.r,Be.g,Be.b,Je),M.copy(Be),E=Je),v=D,C=!1}function tt(D,at){D.side===Bn?ut(s.CULL_FACE):bt(s.CULL_FACE);let $=D.side===Qe;at&&($=!$),pt($),D.blending===Os&&D.transparent===!1?st(Fi):st(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);let J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(D){w!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),w=D)}function Y(D){D!==f0?(bt(s.CULL_FACE),D!==b&&(D===ju?s.cullFace(s.BACK):D===d0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),b=D}function Ut(D){D!==I&&(G&&s.lineWidth(D),I=D)}function ft(D,at,$){D?(bt(s.POLYGON_OFFSET_FILL),(O!==at||F!==$)&&(s.polygonOffset(at,$),O=at,F=$)):ut(s.POLYGON_OFFSET_FILL)}function Mt(D){D?bt(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function L(D){D===void 0&&(D=s.TEXTURE0+k-1),W!==D&&(s.activeTexture(D),W=D)}function S(D,at,$){$===void 0&&(W===null?$=s.TEXTURE0+k-1:$=W);let J=dt[$];J===void 0&&(J={type:void 0,texture:void 0},dt[$]=J),(J.type!==D||J.texture!==at)&&(W!==$&&(s.activeTexture($),W=$),s.bindTexture(D,at||nt[D]),J.type=D,J.texture=at)}function z(){let D=dt[W];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $t(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Vt(D){Qt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Qt.copy(D))}function St(D){le.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function qt(D,at){let $=c.get(at);$===void 0&&($=new WeakMap,c.set(at,$));let J=$.get(D);J===void 0&&(J=s.getUniformBlockIndex(at,D.name),$.set(D,J))}function te(D,at){let J=c.get(at).get(D);o.get(at)!==J&&(s.uniformBlockBinding(at,J,D.__bindingPointIndex),o.set(at,J))}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},W=null,dt={},h={},u=new WeakMap,f=[],d=null,m=!1,v=null,g=null,p=null,_=null,x=null,y=null,R=null,M=new mt(0,0,0),E=0,C=!1,w=null,b=null,I=null,O=null,F=null,Qt.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:bt,disable:ut,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:Ot,setBlending:st,setMaterial:tt,setFlipSided:pt,setCullFace:Y,setLineWidth:Ut,setPolygonOffset:ft,setScissorTest:Mt,activeTexture:L,bindTexture:S,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:xt,texImage3D:se,updateUBOMapping:qt,uniformBlockBinding:te,texStorage2D:$t,texStorage3D:it,texSubImage2D:j,texSubImage3D:Lt,compressedTexSubImage2D:ht,compressedTexSubImage3D:yt,scissor:Vt,viewport:St,reset:Se}}function Rb(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Cb(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Pb(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function _f(s,t,e,n){let i=Lb(n);switch(e){case Ad:return s*t;case Cd:return s*t;case Pd:return s*t*2;case hs:return s*t/i.components*i.byteLength;case Co:return s*t/i.components*i.byteLength;case Ld:return s*t*2/i.components*i.byteLength;case Ih:return s*t*2/i.components*i.byteLength;case Rd:return s*t*3/i.components*i.byteLength;case He:return s*t*4/i.components*i.byteLength;case Dh:return s*t*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Kc:case jc:return Math.max(s,16)*Math.max(t,8)/4;case Zc:case Jc:return Math.max(s,8)*Math.max(t,8)/2;case Qc:case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case La:case gl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Id:case xl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case _l:case yl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lb(s){switch(s){case gi:case wd:return{byteLength:1,components:1};case Gr:case Ed:case ii:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case zi:case Ch:case vn:return{byteLength:4,components:1};case Td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Ib={contain:Rb,cover:Cb,fill:Pb,getByteLength:_f};function Db(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,S){return d?new OffscreenCanvas(L,S):Ya("canvas")}function v(L,S,z){let K=1,Z=Mt(L);if((Z.width>z||Z.height>z)&&(K=z/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let j=Math.floor(K*Z.width),Lt=Math.floor(K*Z.height);u===void 0&&(u=m(j,Lt));let ht=S?m(j,Lt):u;return ht.width=j,ht.height=Lt,ht.getContext("2d").drawImage(L,0,0,j,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+Lt+")."),ht}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function g(L){return L.generateMipmaps&&L.minFilter!==ve&&L.minFilter!==_e}function p(L){s.generateMipmap(L)}function _(L,S,z,K,Z=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=S;if(S===s.RED&&(z===s.FLOAT&&(j=s.R32F),z===s.HALF_FLOAT&&(j=s.R16F),z===s.UNSIGNED_BYTE&&(j=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(j=s.R8UI),z===s.UNSIGNED_SHORT&&(j=s.R16UI),z===s.UNSIGNED_INT&&(j=s.R32UI),z===s.BYTE&&(j=s.R8I),z===s.SHORT&&(j=s.R16I),z===s.INT&&(j=s.R32I)),S===s.RG&&(z===s.FLOAT&&(j=s.RG32F),z===s.HALF_FLOAT&&(j=s.RG16F),z===s.UNSIGNED_BYTE&&(j=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(j=s.RG8UI),z===s.UNSIGNED_SHORT&&(j=s.RG16UI),z===s.UNSIGNED_INT&&(j=s.RG32UI),z===s.BYTE&&(j=s.RG8I),z===s.SHORT&&(j=s.RG16I),z===s.INT&&(j=s.RG32I)),S===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),S===s.RGBA){let Lt=Z?Va:ce.getTransfer(K);z===s.FLOAT&&(j=s.RGBA32F),z===s.HALF_FLOAT&&(j=s.RGBA16F),z===s.UNSIGNED_BYTE&&(j=Lt===xe?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(L,S){let z;return L?S===null||S===zi||S===Hs?z=s.DEPTH24_STENCIL8:S===vn?z=s.DEPTH32F_STENCIL8:S===Gr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zi||S===Hs?z=s.DEPTH_COMPONENT24:S===vn?z=s.DEPTH_COMPONENT32F:S===Gr&&(z=s.DEPTH_COMPONENT16),z}function y(L,S){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ve&&L.minFilter!==_e?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function R(L){let S=L.target;S.removeEventListener("dispose",R),E(S),S.isVideoTexture&&h.delete(S)}function M(L){let S=L.target;S.removeEventListener("dispose",M),w(S)}function E(L){let S=n.get(L);if(S.__webglInit===void 0)return;let z=L.source,K=f.get(z);if(K){let Z=K[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&C(L),Object.keys(K).length===0&&f.delete(z)}n.remove(L)}function C(L){let S=n.get(L);s.deleteTexture(S.__webglTexture);let z=L.source,K=f.get(z);delete K[S.__cacheKey],a.memory.textures--}function w(L){let S=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Z=0;Z<S.__webglFramebuffer[K].length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[K][Z]);else s.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)s.deleteFramebuffer(S.__webglFramebuffer[K]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=L.textures;for(let K=0,Z=z.length;K<Z;K++){let j=n.get(z[K]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(L)}let b=0;function I(){b=0}function O(){let L=b;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),b+=1,L}function F(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function k(L,S){let z=n.get(L);if(L.isVideoTexture&&Ut(L),L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(z,L,S);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function G(L,S){let z=n.get(L);if(L.version>0&&z.__version!==L.version){le(z,L,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function V(L,S){let z=n.get(L);if(L.version>0&&z.__version!==L.version){le(z,L,S);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function Q(L,S){let z=n.get(L);if(L.version>0&&z.__version!==L.version){X(z,L,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let W={[mi]:s.REPEAT,[pn]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},dt={[ve]:s.NEAREST,[Sd]:s.NEAREST_MIPMAP_NEAREST,[Fr]:s.NEAREST_MIPMAP_LINEAR,[_e]:s.LINEAR,[Ta]:s.LINEAR_MIPMAP_NEAREST,[Ge]:s.LINEAR_MIPMAP_LINEAR},gt={[tg]:s.NEVER,[ag]:s.ALWAYS,[eg]:s.LESS,[Ud]:s.LEQUAL,[ng]:s.EQUAL,[rg]:s.GEQUAL,[ig]:s.GREATER,[sg]:s.NOTEQUAL};function _t(L,S){if(S.type===vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===_e||S.magFilter===Ta||S.magFilter===Fr||S.magFilter===Ge||S.minFilter===_e||S.minFilter===Ta||S.minFilter===Fr||S.minFilter===Ge)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,W[S.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,W[S.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,W[S.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,dt[S.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,dt[S.minFilter]),S.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ve||S.minFilter!==Fr&&S.minFilter!==Ge||S.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(L,S){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",R));let K=S.source,Z=f.get(K);Z===void 0&&(Z={},f.set(K,Z));let j=F(S);if(j!==L.__cacheKey){Z[j]===void 0&&(Z[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[j].usedTimes++;let Lt=Z[L.__cacheKey];Lt!==void 0&&(Z[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&C(S)),L.__cacheKey=j,L.__webglTexture=Z[j].texture}return z}function le(L,S,z){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);let Z=Qt(L,S),j=S.source;e.bindTexture(K,L.__webglTexture,s.TEXTURE0+z);let Lt=n.get(j);if(j.version!==Lt.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);let ht=ce.getPrimaries(ce.workingColorSpace),yt=S.colorSpace===Qn?null:ce.getPrimaries(S.colorSpace),$t=S.colorSpace===Qn||ht===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let it=v(S.image,!1,i.maxTextureSize);it=ft(S,it);let xt=r.convert(S.format,S.colorSpace),se=r.convert(S.type),Vt=_(S.internalFormat,xt,se,S.colorSpace,S.isVideoTexture);_t(K,S);let St,qt=S.mipmaps,te=S.isVideoTexture!==!0,Se=Lt.__version===void 0||Z===!0,D=j.dataReady,at=y(S,it);if(S.isDepthTexture)Vt=x(S.format===Vs,S.type),Se&&(te?e.texStorage2D(s.TEXTURE_2D,1,Vt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Vt,it.width,it.height,0,xt,se,null));else if(S.isDataTexture)if(qt.length>0){te&&Se&&e.texStorage2D(s.TEXTURE_2D,at,Vt,qt[0].width,qt[0].height);for(let $=0,J=qt.length;$<J;$++)St=qt[$],te?D&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St.width,St.height,xt,se,St.data):e.texImage2D(s.TEXTURE_2D,$,Vt,St.width,St.height,0,xt,se,St.data);S.generateMipmaps=!1}else te?(Se&&e.texStorage2D(s.TEXTURE_2D,at,Vt,it.width,it.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,xt,se,it.data)):e.texImage2D(s.TEXTURE_2D,0,Vt,it.width,it.height,0,xt,se,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){te&&Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Vt,qt[0].width,qt[0].height,it.depth);for(let $=0,J=qt.length;$<J;$++)if(St=qt[$],S.format!==He)if(xt!==null)if(te){if(D)if(S.layerUpdates.size>0){let ct=_f(St.width,St.height,S.format,S.type);for(let Nt of S.layerUpdates){let re=St.data.subarray(Nt*ct/St.data.BYTES_PER_ELEMENT,(Nt+1)*ct/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,Nt,St.width,St.height,1,xt,re,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,it.depth,xt,St.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Vt,St.width,St.height,it.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,it.depth,xt,se,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Vt,St.width,St.height,it.depth,0,xt,se,St.data)}else{te&&Se&&e.texStorage2D(s.TEXTURE_2D,at,Vt,qt[0].width,qt[0].height);for(let $=0,J=qt.length;$<J;$++)St=qt[$],S.format!==He?xt!==null?te?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,St.width,St.height,xt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Vt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?D&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St.width,St.height,xt,se,St.data):e.texImage2D(s.TEXTURE_2D,$,Vt,St.width,St.height,0,xt,se,St.data)}else if(S.isDataArrayTexture)if(te){if(Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Vt,it.width,it.height,it.depth),D)if(S.layerUpdates.size>0){let $=_f(it.width,it.height,S.format,S.type);for(let J of S.layerUpdates){let ct=it.data.subarray(J*$/it.data.BYTES_PER_ELEMENT,(J+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,xt,se,ct)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,se,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,it.width,it.height,it.depth,0,xt,se,it.data);else if(S.isData3DTexture)te?(Se&&e.texStorage3D(s.TEXTURE_3D,at,Vt,it.width,it.height,it.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,se,it.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,it.width,it.height,it.depth,0,xt,se,it.data);else if(S.isFramebufferTexture){if(Se)if(te)e.texStorage2D(s.TEXTURE_2D,at,Vt,it.width,it.height);else{let $=it.width,J=it.height;for(let ct=0;ct<at;ct++)e.texImage2D(s.TEXTURE_2D,ct,Vt,$,J,0,xt,se,null),$>>=1,J>>=1}}else if(qt.length>0){if(te&&Se){let $=Mt(qt[0]);e.texStorage2D(s.TEXTURE_2D,at,Vt,$.width,$.height)}for(let $=0,J=qt.length;$<J;$++)St=qt[$],te?D&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,xt,se,St):e.texImage2D(s.TEXTURE_2D,$,Vt,xt,se,St);S.generateMipmaps=!1}else if(te){if(Se){let $=Mt(it);e.texStorage2D(s.TEXTURE_2D,at,Vt,$.width,$.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,se,it)}else e.texImage2D(s.TEXTURE_2D,0,Vt,xt,se,it);g(S)&&p(K),Lt.__version=j.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function X(L,S,z){if(S.image.length!==6)return;let K=Qt(L,S),Z=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+z);let j=n.get(Z);if(Z.version!==j.__version||K===!0){e.activeTexture(s.TEXTURE0+z);let Lt=ce.getPrimaries(ce.workingColorSpace),ht=S.colorSpace===Qn?null:ce.getPrimaries(S.colorSpace),yt=S.colorSpace===Qn||Lt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let $t=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!$t&&!it?xt[J]=v(S.image[J],!0,i.maxCubemapSize):xt[J]=it?S.image[J].image:S.image[J],xt[J]=ft(S,xt[J]);let se=xt[0],Vt=r.convert(S.format,S.colorSpace),St=r.convert(S.type),qt=_(S.internalFormat,Vt,St,S.colorSpace),te=S.isVideoTexture!==!0,Se=j.__version===void 0||K===!0,D=Z.dataReady,at=y(S,se);_t(s.TEXTURE_CUBE_MAP,S);let $;if($t){te&&Se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,qt,se.width,se.height);for(let J=0;J<6;J++){$=xt[J].mipmaps;for(let ct=0;ct<$.length;ct++){let Nt=$[ct];S.format!==He?Vt!==null?te?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,0,0,Nt.width,Nt.height,Vt,Nt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,qt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,0,0,Nt.width,Nt.height,Vt,St,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,qt,Nt.width,Nt.height,0,Vt,St,Nt.data)}}}else{if($=S.mipmaps,te&&Se){$.length>0&&at++;let J=Mt(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,qt,J.width,J.height)}for(let J=0;J<6;J++)if(it){te?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Vt,St,xt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,xt[J].width,xt[J].height,0,Vt,St,xt[J].data);for(let ct=0;ct<$.length;ct++){let re=$[ct].image[J].image;te?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,0,0,re.width,re.height,Vt,St,re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,qt,re.width,re.height,0,Vt,St,re.data)}}else{te?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Vt,St,xt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,Vt,St,xt[J]);for(let ct=0;ct<$.length;ct++){let Nt=$[ct];te?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,0,0,Vt,St,Nt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,qt,Vt,St,Nt.image[J])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),j.__version=Z.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function nt(L,S,z,K,Z,j){let Lt=r.convert(z.format,z.colorSpace),ht=r.convert(z.type),yt=_(z.internalFormat,Lt,ht,z.colorSpace);if(!n.get(S).__hasExternalTextures){let it=Math.max(1,S.width>>j),xt=Math.max(1,S.height>>j);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,j,yt,it,xt,S.depth,0,Lt,ht,null):e.texImage2D(Z,j,yt,it,xt,0,Lt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Y(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Z,n.get(z).__webglTexture,0,pt(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Z,n.get(z).__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(L,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,L),S.depthBuffer){let K=S.depthTexture,Z=K&&K.isDepthTexture?K.type:null,j=x(S.stencilBuffer,Z),Lt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=pt(S);Y(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,j,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,j,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,j,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,L)}else{let K=S.textures;for(let Z=0;Z<K.length;Z++){let j=K[Z],Lt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),yt=_(j.internalFormat,Lt,ht,j.colorSpace),$t=pt(S);z&&Y(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,yt,S.width,S.height):Y(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$t,yt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,yt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let K=n.get(S.depthTexture).__webglTexture,Z=pt(S);if(S.depthTexture.format===Bs)Y(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(S.depthTexture.format===Vs)Y(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Dt(L){let S=n.get(L),z=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=K}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,L)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=s.createRenderbuffer(),bt(S.__webglDepthbuffer[K],L,!1);else{let Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),bt(S.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(L,S,z){let K=n.get(L);S!==void 0&&nt(K.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Dt(L)}function Ot(L){let S=L.texture,z=n.get(L),K=n.get(S);L.addEventListener("dispose",M);let Z=L.textures,j=L.isWebGLCubeRenderTarget===!0,Lt=Z.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ht]=[];for(let yt=0;yt<S.mipmaps.length;yt++)z.__webglFramebuffer[ht][yt]=s.createFramebuffer()}else z.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)z.__webglFramebuffer[ht]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let ht=0,yt=Z.length;ht<yt;ht++){let $t=n.get(Z[ht]);$t.__webglTexture===void 0&&($t.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Y(L)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ht=0;ht<Z.length;ht++){let yt=Z[ht];z.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ht]);let $t=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),xt=_(yt.internalFormat,$t,it,yt.colorSpace,L.isXRRenderTarget===!0),se=pt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,xt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,z.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),_t(s.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)nt(z.__webglFramebuffer[ht][yt],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else nt(z.__webglFramebuffer[ht],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ht=0,yt=Z.length;ht<yt;ht++){let $t=Z[ht],it=n.get($t);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),_t(s.TEXTURE_2D,$t),nt(z.__webglFramebuffer,L,$t,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),g($t)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),_t(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)nt(z.__webglFramebuffer[yt],L,S,s.COLOR_ATTACHMENT0,ht,yt);else nt(z.__webglFramebuffer,L,S,s.COLOR_ATTACHMENT0,ht,0);g(S)&&p(ht),e.unbindTexture()}L.depthBuffer&&Dt(L)}function oe(L){let S=L.textures;for(let z=0,K=S.length;z<K;z++){let Z=S[z];if(g(Z)){let j=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Lt=n.get(Z).__webglTexture;e.bindTexture(j,Lt),p(j),e.unbindTexture()}}}let A=[],st=[];function tt(L){if(L.samples>0){if(Y(L)===!1){let S=L.textures,z=L.width,K=L.height,Z=s.COLOR_BUFFER_BIT,j=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(L),ht=S.length>1;if(ht)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[yt]);let $t=n.get(S[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$t,0)}s.blitFramebuffer(0,0,z,K,0,0,z,K,Z,s.NEAREST),c===!0&&(A.length=0,st.length=0,A.push(s.COLOR_ATTACHMENT0+yt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(A.push(j),st.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,st)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,A))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[yt]);let $t=n.get(S[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,$t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let S=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function pt(L){return Math.min(i.maxSamples,L.samples)}function Y(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ut(L){let S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function ft(L,S){let z=L.colorSpace,K=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==si&&z!==Qn&&(ce.getTransfer(z)===xe?(K!==He||Z!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=Gt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Y}function vg(s,t){function e(n,i=Qn){let r,a=ce.getTransfer(i);if(n===gi)return s.UNSIGNED_BYTE;if(n===Ph)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Lh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Td)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wd)return s.BYTE;if(n===Ed)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===Ch)return s.INT;if(n===zi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===ii)return s.HALF_FLOAT;if(n===Ad)return s.ALPHA;if(n===Rd)return s.RGB;if(n===He)return s.RGBA;if(n===Cd)return s.LUMINANCE;if(n===Pd)return s.LUMINANCE_ALPHA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===Vs)return s.DEPTH_STENCIL;if(n===hs)return s.RED;if(n===Co)return s.RED_INTEGER;if(n===Ld)return s.RG;if(n===Ih)return s.RG_INTEGER;if(n===Dh)return s.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Kc||n===Jc||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===tl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===gl||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===La)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Id||n===xl||n===_l||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var wl=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},di=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ub={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ub)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ee,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:Nb,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends kn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=new yf,g=e.getContextAttributes(),p=null,_=null,x=[],y=[],R=new q,M=null,E=new Pe;E.layers.enable(1),E.viewport=new zt;let C=new Pe;C.layers.enable(2),C.viewport=new zt;let w=[E,C],b=new wl;b.layers.enable(1),b.layers.enable(2);let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=x[X];return nt===void 0&&(nt=new Da,x[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=x[X];return nt===void 0&&(nt=new Da,x[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=x[X];return nt===void 0&&(nt=new Da,x[X]=nt),nt.getHandSpace()};function F(X){let nt=y.indexOf(X.inputSource);if(nt===-1)return;let bt=x[nt];bt!==void 0&&(bt.update(X.inputSource,X.frame,l||a),bt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",G);for(let X=0;X<x.length;X++){let nt=y[X];nt!==null&&(y[X]=null,x[X].disconnect(nt))}I=null,O=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,_=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",k),i.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Me(d.framebufferWidth,d.framebufferHeight,{format:He,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,bt=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Vs:Bs,bt=g.stencil?Hs:zi);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Me(f.textureWidth,f.textureHeight,{format:He,type:gi,depthTexture:new ja(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let nt=0;nt<X.removed.length;nt++){let bt=X.removed[nt],ut=y.indexOf(bt);ut>=0&&(y[ut]=null,x[ut].disconnect(bt))}for(let nt=0;nt<X.added.length;nt++){let bt=X.added[nt],ut=y.indexOf(bt);if(ut===-1){for(let Gt=0;Gt<x.length;Gt++)if(Gt>=y.length){y.push(bt),ut=Gt;break}else if(y[Gt]===null){y[Gt]=bt,ut=Gt;break}if(ut===-1)break}let Dt=x[ut];Dt&&Dt.connect(bt)}}let V=new P,Q=new P;function W(X,nt,bt){V.setFromMatrixPosition(nt.matrixWorld),Q.setFromMatrixPosition(bt.matrixWorld);let ut=V.distanceTo(Q),Dt=nt.projectionMatrix.elements,Gt=bt.projectionMatrix.elements,Ot=Dt[14]/(Dt[10]-1),oe=Dt[14]/(Dt[10]+1),A=(Dt[9]+1)/Dt[5],st=(Dt[9]-1)/Dt[5],tt=(Dt[8]-1)/Dt[0],pt=(Gt[8]+1)/Gt[0],Y=Ot*tt,Ut=Ot*pt,ft=ut/(-tt+pt),Mt=ft*-tt;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Mt),X.translateZ(ft),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Dt[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let L=Ot+ft,S=oe+ft,z=Y-Mt,K=Ut+(ut-Mt),Z=A*oe/S*L,j=st*oe/S*L;X.projectionMatrix.makePerspective(z,K,Z,j,L,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function dt(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let nt=X.near,bt=X.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),b.near=C.near=E.near=nt,b.far=C.far=E.far=bt,(I!==b.near||O!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,O=b.far);let ut=X.parent,Dt=b.cameras;dt(b,ut);for(let Gt=0;Gt<Dt.length;Gt++)dt(Dt[Gt],ut);Dt.length===2?W(b,E,C):b.projectionMatrix.copy(E.projectionMatrix),gt(X,b,ut)};function gt(X,nt,bt){bt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(bt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let _t=null;function Qt(X,nt){if(h=nt.getViewerPose(l||a),m=nt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ut=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,ut=!0);for(let Gt=0;Gt<bt.length;Gt++){let Ot=bt[Gt],oe=null;if(d!==null)oe=d.getViewport(Ot);else{let st=u.getViewSubImage(f,Ot);oe=st.viewport,Gt===0&&(t.setRenderTargetTextures(_,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(_))}let A=w[Gt];A===void 0&&(A=new Pe,A.layers.enable(Gt),A.viewport=new zt,w[Gt]=A),A.matrix.fromArray(Ot.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(Ot.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(oe.x,oe.y,oe.width,oe.height),Gt===0&&(b.matrix.copy(A.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ut===!0&&b.cameras.push(A)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Gt=u.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&v.init(t,Gt,i.renderState)}}for(let bt=0;bt<x.length;bt++){let ut=y[bt],Dt=x[bt];ut!==null&&Dt!==void 0&&Dt.update(ut,nt,l||a)}_t&&_t(X,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let le=new fg;le.setAnimationLoop(Qt),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}},ws=new mn,Ob=new At;function Bb(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,hg(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),g.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(ws)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zb(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=i[_.id];y===void 0&&(m(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let R=x.program;n.updateUBOMapping(_,R);let M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let x=u();_.__bindingPointIndex=x;let y=s.createBuffer(),R=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,R,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],y=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,E=y.length;M<E;M++){let C=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,b=C.length;w<b;w++){let I=C[w];if(d(I,M,w,R)===!0){let O=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],k=0;for(let G=0;G<F.length;G++){let V=F[G],Q=v(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,O+k,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,x,y,R){let M=_.value,E=x+"_"+y;if(R[E]===void 0)return typeof M=="number"||typeof M=="boolean"?R[E]=M:R[E]=M.clone(),!0;{let C=R[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return R[E]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function m(_){let x=_.uniforms,y=0,R=16;for(let E=0,C=x.length;E<C;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,I=w.length;b<I;b++){let O=w[b],F=Array.isArray(O.value)?O.value:[O.value];for(let k=0,G=F.length;k<G;k++){let V=F[k],Q=v(V),W=y%R,dt=W%Q.boundary,gt=W+dt;y+=dt,gt!==0&&R-gt<Q.storage&&(y+=R-gt),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Q.storage}}}let M=y%R;return M>0&&(y+=R-M),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var eo=class{constructor(t={}){let{canvas:e=cg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let d=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=ti,this.toneMappingExposure=1;let x=this,y=!1,R=0,M=0,E=null,C=-1,w=null,b=new zt,I=new zt,O=null,F=new mt(0),k=0,G=e.width,V=e.height,Q=1,W=null,dt=null,gt=new zt(0,0,G,V),_t=new zt(0,0,G,V),Qt=!1,le=new Hi,X=!1,nt=!1,bt=new At,ut=new P,Dt=new zt,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function oe(){return E===null?Q:1}let A=n;function st(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r168"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",ct,!1),A===null){let U="webgl2";if(A=st(U,T),A===null)throw st(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,pt,Y,Ut,ft,Mt,L,S,z,K,Z,j,Lt,ht,yt,$t,it,xt,se,Vt,St,qt,te,Se;function D(){tt=new Q1(A),tt.init(),qt=new vg(A,tt),pt=new Y1(A,tt,t,qt),Y=new Ab(A),Ut=new nM(A),ft=new mb,Mt=new Db(A,tt,Y,ft,pt,qt,Ut),L=new Z1(x),S=new j1(x),z=new l_(A),te=new q1(A,z),K=new tM(A,z,Ut,te),Z=new sM(A,K,z,Ut),se=new iM(A,pt,Mt),$t=new $1(ft),j=new pb(x,L,S,tt,pt,te,$t),Lt=new Bb(x,ft),ht=new vb,yt=new Sb(tt),xt=new W1(x,L,S,Y,Z,f,c),it=new Tb(x,Z,pt),Se=new zb(A,Ut,pt,Y),Vt=new X1(A,tt,Ut),St=new eM(A,tt,Ut),Ut.programs=j.programs,x.capabilities=pt,x.extensions=tt,x.properties=ft,x.renderLists=ht,x.shadowMap=it,x.state=Y,x.info=Ut}D();let at=new Mf(x,A);this.xr=at,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(G,V,!1))},this.getSize=function(T){return T.set(G,V)},this.setSize=function(T,U,B=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,V=U,e.width=Math.floor(T*Q),e.height=Math.floor(U*Q),B===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(G*Q,V*Q).floor()},this.setDrawingBufferSize=function(T,U,B){G=T,V=U,Q=B,e.width=Math.floor(T*B),e.height=Math.floor(U*B),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(gt)},this.setViewport=function(T,U,B,H){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,U,B,H),Y.viewport(b.copy(gt).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,U,B,H){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,U,B,H),Y.scissor(I.copy(_t).multiplyScalar(Q).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){Y.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(T=!0,U=!0,B=!0){let H=0;if(T){let N=!1;if(E!==null){let ot=E.texture.format;N=ot===Dh||ot===Ih||ot===Co}if(N){let ot=E.texture.type,vt=ot===gi||ot===zi||ot===Gr||ot===Hs||ot===Ph||ot===Lh,Et=xt.getClearColor(),Tt=xt.getClearAlpha(),Ft=Et.r,Bt=Et.g,Ct=Et.b;vt?(d[0]=Ft,d[1]=Bt,d[2]=Ct,d[3]=Tt,A.clearBufferuiv(A.COLOR,0,d)):(m[0]=Ft,m[1]=Bt,m[2]=Ct,m[3]=Tt,A.clearBufferiv(A.COLOR,0,m))}else H|=A.COLOR_BUFFER_BIT}U&&(H|=A.DEPTH_BUFFER_BIT),B&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ht.dispose(),yt.dispose(),ft.dispose(),L.dispose(),S.dispose(),Z.dispose(),te.dispose(),Se.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",li),at.removeEventListener("sessionend",Ep),xs.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=Ut.autoReset,U=it.enabled,B=it.autoUpdate,H=it.needsUpdate,N=it.type;D(),Ut.autoReset=T,it.enabled=U,it.autoUpdate=B,it.needsUpdate=H,it.type=N}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){let U=T.target;U.removeEventListener("dispose",Nt),re(U)}function re(T){Be(T),ft.remove(T)}function Be(T){let U=ft.get(T).programs;U!==void 0&&(U.forEach(function(B){j.releaseProgram(B)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,B,H,N,ot){U===null&&(U=Gt);let vt=N.isMesh&&N.matrixWorld.determinant()<0,Et=Dv(T,U,B,H,N);Y.setMaterial(H,vt);let Tt=B.index,Ft=1;if(H.wireframe===!0){if(Tt=K.getWireframeAttribute(B),Tt===void 0)return;Ft=2}let Bt=B.drawRange,Ct=B.attributes.position,fe=Bt.start*Ft,Te=(Bt.start+Bt.count)*Ft;ot!==null&&(fe=Math.max(fe,ot.start*Ft),Te=Math.min(Te,(ot.start+ot.count)*Ft)),Tt!==null?(fe=Math.max(fe,0),Te=Math.min(Te,Tt.count)):Ct!=null&&(fe=Math.max(fe,0),Te=Math.min(Te,Ct.count));let Ae=Te-fe;if(Ae<0||Ae===1/0)return;te.setup(N,H,Et,B,Tt);let bn,de=Vt;if(Tt!==null&&(bn=z.get(Tt),de=St,de.setIndex(bn)),N.isMesh)H.wireframe===!0?(Y.setLineWidth(H.wireframeLinewidth*oe()),de.setMode(A.LINES)):de.setMode(A.TRIANGLES);else if(N.isLine){let Pt=H.linewidth;Pt===void 0&&(Pt=1),Y.setLineWidth(Pt*oe()),N.isLineSegments?de.setMode(A.LINES):N.isLineLoop?de.setMode(A.LINE_LOOP):de.setMode(A.LINE_STRIP)}else N.isPoints?de.setMode(A.POINTS):N.isSprite&&de.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)de.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))de.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pt=N._multiDrawStarts,je=N._multiDrawCounts,pe=N._multiDrawCount,$n=Tt?z.get(Tt).bytesPerElement:1,pr=ft.get(H).currentProgram.getUniforms();for(let Sn=0;Sn<pe;Sn++)pr.setValue(A,"_gl_DrawID",Sn),de.render(Pt[Sn]/$n,je[Sn])}else if(N.isInstancedMesh)de.renderInstances(fe,Ae,N.count);else if(B.isInstancedBufferGeometry){let Pt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,je=Math.min(B.instanceCount,Pt);de.renderInstances(fe,Ae,je)}else de.render(fe,Ae)};function Je(T,U,B){T.transparent===!0&&T.side===Bn&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,tc(T,U,B),T.side=ei,T.needsUpdate=!0,tc(T,U,B),T.side=Bn):tc(T,U,B)}this.compile=function(T,U,B=null){B===null&&(B=T),g=yt.get(B),g.init(U),_.push(g),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),T!==B&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),g.setupLights();let H=new Set;return T.traverse(function(N){let ot=N.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){let Et=ot[vt];Je(Et,B,N),H.add(Et)}else Je(ot,B,N),H.add(ot)}),_.pop(),g=null,H},this.compileAsync=function(T,U,B=null){let H=this.compile(T,U,B);return new Promise(N=>{function ot(){if(H.forEach(function(vt){ft.get(vt).currentProgram.isReady()&&H.delete(vt)}),H.size===0){N(T);return}setTimeout(ot,10)}tt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ue=null;function Ei(T){ue&&ue(T)}function li(){xs.stop()}function Ep(){xs.start()}let xs=new fg;xs.setAnimationLoop(Ei),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(T){ue=T,at.setAnimationLoop(T),T===null?xs.stop():xs.start()},at.addEventListener("sessionstart",li),at.addEventListener("sessionend",Ep),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,E),g=yt.get(T,_.length),g.init(U),_.push(g),bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),le.setFromProjectionMatrix(bt),nt=this.localClippingEnabled,X=$t.init(this.clippingPlanes,nt),v=ht.get(T,p.length),v.init(),p.push(v),at.enabled===!0&&at.isPresenting===!0){let ot=x.xr.getDepthSensingMesh();ot!==null&&lu(ot,U,-1/0,x.sortObjects)}lu(T,U,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(W,dt),Ot=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ot&&xt.addToRenderList(v,T),this.info.render.frame++,X===!0&&$t.beginShadows();let B=g.state.shadowsArray;it.render(B,T,U),X===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=v.opaque,N=v.transmissive;if(g.setupLights(),U.isArrayCamera){let ot=U.cameras;if(N.length>0)for(let vt=0,Et=ot.length;vt<Et;vt++){let Tt=ot[vt];Ap(H,N,T,Tt)}Ot&&xt.render(T);for(let vt=0,Et=ot.length;vt<Et;vt++){let Tt=ot[vt];Tp(v,T,Tt,Tt.viewport)}}else N.length>0&&Ap(H,N,T,U),Ot&&xt.render(T),Tp(v,T,U);E!==null&&(Mt.updateMultisampleRenderTarget(E),Mt.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(x,T,U),te.resetDefaultState(),C=-1,w=null,_.pop(),_.length>0?(g=_[_.length-1],X===!0&&$t.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function lu(T,U,B,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||le.intersectsSprite(T)){H&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);let vt=Z.update(T),Et=T.material;Et.visible&&v.push(T,vt,Et,B,Dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||le.intersectsObject(T))){let vt=Z.update(T),Et=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Dt.copy(vt.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(Et)){let Tt=vt.groups;for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++){let Ct=Tt[Ft],fe=Et[Ct.materialIndex];fe&&fe.visible&&v.push(T,vt,fe,B,Dt.z,Ct)}}else Et.visible&&v.push(T,vt,Et,B,Dt.z,null)}}let ot=T.children;for(let vt=0,Et=ot.length;vt<Et;vt++)lu(ot[vt],U,B,H)}function Tp(T,U,B,H){let N=T.opaque,ot=T.transmissive,vt=T.transparent;g.setupLightsView(B),X===!0&&$t.setGlobalState(x.clippingPlanes,B),H&&Y.viewport(b.copy(H)),N.length>0&&Qo(N,U,B),ot.length>0&&Qo(ot,U,B),vt.length>0&&Qo(vt,U,B),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ap(T,U,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[H.id]===void 0&&(g.state.transmissionRenderTarget[H.id]=new Me(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ii:gi,minFilter:Ge,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ot=g.state.transmissionRenderTarget[H.id],vt=H.viewport||b;ot.setSize(vt.z,vt.w);let Et=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(F),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Ot&&xt.render(B);let Tt=x.toneMapping;x.toneMapping=ti;let Ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),g.setupLightsView(H),X===!0&&$t.setGlobalState(x.clippingPlanes,H),Qo(T,B,H),Mt.updateMultisampleRenderTarget(ot),Mt.updateRenderTargetMipmap(ot),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ct=0,fe=U.length;Ct<fe;Ct++){let Te=U[Ct],Ae=Te.object,bn=Te.geometry,de=Te.material,Pt=Te.group;if(de.side===Bn&&Ae.layers.test(H.layers)){let je=de.side;de.side=Qe,de.needsUpdate=!0,Rp(Ae,B,H,bn,de,Pt),de.side=je,de.needsUpdate=!0,Bt=!0}}Bt===!0&&(Mt.updateMultisampleRenderTarget(ot),Mt.updateRenderTargetMipmap(ot))}x.setRenderTarget(Et),x.setClearColor(F,k),Ft!==void 0&&(H.viewport=Ft),x.toneMapping=Tt}function Qo(T,U,B){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ot=T.length;N<ot;N++){let vt=T[N],Et=vt.object,Tt=vt.geometry,Ft=H===null?vt.material:H,Bt=vt.group;Et.layers.test(B.layers)&&Rp(Et,U,B,Tt,Ft,Bt)}}function Rp(T,U,B,H,N,ot){T.onBeforeRender(x,U,B,H,N,ot),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,U,B,H,T,ot),N.transparent===!0&&N.side===Bn&&N.forceSinglePass===!1?(N.side=Qe,N.needsUpdate=!0,x.renderBufferDirect(B,U,H,N,T,ot),N.side=ei,N.needsUpdate=!0,x.renderBufferDirect(B,U,H,N,T,ot),N.side=Bn):x.renderBufferDirect(B,U,H,N,T,ot),T.onAfterRender(x,U,B,H,N,ot)}function tc(T,U,B){U.isScene!==!0&&(U=Gt);let H=ft.get(T),N=g.state.lights,ot=g.state.shadowsArray,vt=N.state.version,Et=j.getParameters(T,N.state,ot,U,B),Tt=j.getProgramCacheKey(Et),Ft=H.programs;H.environment=T.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(T.isMeshStandardMaterial?S:L).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",Nt),Ft=new Map,H.programs=Ft);let Bt=Ft.get(Tt);if(Bt!==void 0){if(H.currentProgram===Bt&&H.lightsStateVersion===vt)return Pp(T,Et),Bt}else Et.uniforms=j.getUniforms(T),T.onBeforeCompile(Et,x),Bt=j.acquireProgram(Et,Tt),Ft.set(Tt,Bt),H.uniforms=Et.uniforms;let Ct=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=$t.uniform),Pp(T,Et),H.needsLights=Nv(T),H.lightsStateVersion=vt,H.needsLights&&(Ct.ambientLightColor.value=N.state.ambient,Ct.lightProbe.value=N.state.probe,Ct.directionalLights.value=N.state.directional,Ct.directionalLightShadows.value=N.state.directionalShadow,Ct.spotLights.value=N.state.spot,Ct.spotLightShadows.value=N.state.spotShadow,Ct.rectAreaLights.value=N.state.rectArea,Ct.ltc_1.value=N.state.rectAreaLTC1,Ct.ltc_2.value=N.state.rectAreaLTC2,Ct.pointLights.value=N.state.point,Ct.pointLightShadows.value=N.state.pointShadow,Ct.hemisphereLights.value=N.state.hemi,Ct.directionalShadowMap.value=N.state.directionalShadowMap,Ct.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ct.spotShadowMap.value=N.state.spotShadowMap,Ct.spotLightMatrix.value=N.state.spotLightMatrix,Ct.spotLightMap.value=N.state.spotLightMap,Ct.pointShadowMap.value=N.state.pointShadowMap,Ct.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Bt,H.uniformsList=null,Bt}function Cp(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Vr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Pp(T,U){let B=ft.get(T);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Dv(T,U,B,H,N){U.isScene!==!0&&(U=Gt),Mt.resetTextureUnits();let ot=U.fog,vt=H.isMeshStandardMaterial?U.environment:null,Et=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:si,Tt=(H.isMeshStandardMaterial?S:L).get(H.envMap||vt),Ft=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Bt=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!B.morphAttributes.position,fe=!!B.morphAttributes.normal,Te=!!B.morphAttributes.color,Ae=ti;H.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ae=x.toneMapping);let bn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,de=bn!==void 0?bn.length:0,Pt=ft.get(H),je=g.state.lights;if(X===!0&&(nt===!0||T!==w)){let Un=T===w&&H.id===C;$t.setState(H,T,Un)}let pe=!1;H.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==je.state.version||Pt.outputColorSpace!==Et||N.isBatchedMesh&&Pt.batching===!1||!N.isBatchedMesh&&Pt.batching===!0||N.isBatchedMesh&&Pt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pt.instancing===!1||!N.isInstancedMesh&&Pt.instancing===!0||N.isSkinnedMesh&&Pt.skinning===!1||!N.isSkinnedMesh&&Pt.skinning===!0||N.isInstancedMesh&&Pt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pt.instancingMorph===!1&&N.morphTexture!==null||Pt.envMap!==Tt||H.fog===!0&&Pt.fog!==ot||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==$t.numPlanes||Pt.numIntersection!==$t.numIntersection)||Pt.vertexAlphas!==Ft||Pt.vertexTangents!==Bt||Pt.morphTargets!==Ct||Pt.morphNormals!==fe||Pt.morphColors!==Te||Pt.toneMapping!==Ae||Pt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Pt.__version=H.version);let $n=Pt.currentProgram;pe===!0&&($n=tc(H,U,N));let pr=!1,Sn=!1,hu=!1,ze=$n.getUniforms(),Ki=Pt.uniforms;if(Y.useProgram($n.program)&&(pr=!0,Sn=!0,hu=!0),H.id!==C&&(C=H.id,Sn=!0),pr||w!==T){ze.setValue(A,"projectionMatrix",T.projectionMatrix),ze.setValue(A,"viewMatrix",T.matrixWorldInverse);let Un=ze.map.cameraPosition;Un!==void 0&&Un.setValue(A,ut.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&ze.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ze.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Sn=!0,hu=!0)}if(N.isSkinnedMesh){ze.setOptional(A,N,"bindMatrix"),ze.setOptional(A,N,"bindMatrixInverse");let Un=N.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),ze.setValue(A,"boneTexture",Un.boneTexture,Mt))}N.isBatchedMesh&&(ze.setOptional(A,N,"batchingTexture"),ze.setValue(A,"batchingTexture",N._matricesTexture,Mt),ze.setOptional(A,N,"batchingIdTexture"),ze.setValue(A,"batchingIdTexture",N._indirectTexture,Mt),ze.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&ze.setValue(A,"batchingColorTexture",N._colorsTexture,Mt));let uu=B.morphAttributes;if((uu.position!==void 0||uu.normal!==void 0||uu.color!==void 0)&&se.update(N,B,$n),(Sn||Pt.receiveShadow!==N.receiveShadow)&&(Pt.receiveShadow=N.receiveShadow,ze.setValue(A,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ki.envMap.value=Tt,Ki.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Ki.envMapIntensity.value=U.environmentIntensity),Sn&&(ze.setValue(A,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&Uv(Ki,hu),ot&&H.fog===!0&&Lt.refreshFogUniforms(Ki,ot),Lt.refreshMaterialUniforms(Ki,H,Q,V,g.state.transmissionRenderTarget[T.id]),Vr.upload(A,Cp(Pt),Ki,Mt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Vr.upload(A,Cp(Pt),Ki,Mt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ze.setValue(A,"center",N.center),ze.setValue(A,"modelViewMatrix",N.modelViewMatrix),ze.setValue(A,"normalMatrix",N.normalMatrix),ze.setValue(A,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Un=H.uniformsGroups;for(let fu=0,Fv=Un.length;fu<Fv;fu++){let Lp=Un[fu];Se.update(Lp,$n),Se.bind(Lp,$n)}}return $n}function Uv(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Nv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,U,B){ft.get(T.texture).__webglTexture=U,ft.get(T.depthTexture).__webglTexture=B;let H=ft.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let B=ft.get(T);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,B=0){E=T,R=U,M=B;let H=!0,N=null,ot=!1,vt=!1;if(T){let Tt=ft.get(T);if(Tt.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(Tt.__webglFramebuffer===void 0)Mt.setupRenderTarget(T);else if(Tt.__hasExternalTextures)Mt.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ct=T.depthTexture;if(Tt.__boundDepthTexture!==Ct){if(Ct!==null&&ft.has(Ct)&&(T.width!==Ct.image.width||T.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(vt=!0);let Bt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?N=Bt[U][B]:N=Bt[U],ot=!0):T.samples>0&&Mt.useMultisampledRTT(T)===!1?N=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[B]:N=Bt,b.copy(T.viewport),I.copy(T.scissor),O=T.scissorTest}else b.copy(gt).multiplyScalar(Q).floor(),I.copy(_t).multiplyScalar(Q).floor(),O=Qt;if(Y.bindFramebuffer(A.FRAMEBUFFER,N)&&H&&Y.drawBuffers(T,N),Y.viewport(b),Y.scissor(I),Y.setScissorTest(O),ot){let Tt=ft.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,Tt.__webglTexture,B)}else if(vt){let Tt=ft.get(T.texture),Ft=U||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Tt.__webglTexture,B||0,Ft)}C=-1},this.readRenderTargetPixels=function(T,U,B,H,N,ot,vt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){Y.bindFramebuffer(A.FRAMEBUFFER,Et);try{let Tt=T.texture,Ft=Tt.format,Bt=Tt.type;if(!pt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&B>=0&&B<=T.height-N&&A.readPixels(U,B,H,N,qt.convert(Ft),qt.convert(Bt),ot)}finally{let Tt=E!==null?ft.get(E).__webglFramebuffer:null;Y.bindFramebuffer(A.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(T,U,B,H,N,ot,vt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){Y.bindFramebuffer(A.FRAMEBUFFER,Et);try{let Tt=T.texture,Ft=Tt.format,Bt=Tt.type;if(!pt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-H&&B>=0&&B<=T.height-N){let Ct=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.bufferData(A.PIXEL_PACK_BUFFER,ot.byteLength,A.STREAM_READ),A.readPixels(U,B,H,N,qt.convert(Ft),qt.convert(Bt),0),A.flush();let fe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);await Gx(A,fe,4);try{A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ot)}finally{A.deleteBuffer(Ct),A.deleteSync(fe)}return ot}}finally{let Tt=E!==null?ft.get(E).__webglFramebuffer:null;Y.bindFramebuffer(A.FRAMEBUFFER,Tt)}}},this.copyFramebufferToTexture=function(T,U=null,B=0){T.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let H=Math.pow(2,-B),N=Math.floor(T.image.width*H),ot=Math.floor(T.image.height*H),vt=U!==null?U.x:0,Et=U!==null?U.y:0;Mt.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,vt,Et,N,ot),Y.unbindTexture()},this.copyTextureToTexture=function(T,U,B=null,H=null,N=0){T.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let ot,vt,Et,Tt,Ft,Bt;B!==null?(ot=B.max.x-B.min.x,vt=B.max.y-B.min.y,Et=B.min.x,Tt=B.min.y):(ot=T.image.width,vt=T.image.height,Et=0,Tt=0),H!==null?(Ft=H.x,Bt=H.y):(Ft=0,Bt=0);let Ct=qt.convert(U.format),fe=qt.convert(U.type);Mt.setTexture2D(U,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let Te=A.getParameter(A.UNPACK_ROW_LENGTH),Ae=A.getParameter(A.UNPACK_IMAGE_HEIGHT),bn=A.getParameter(A.UNPACK_SKIP_PIXELS),de=A.getParameter(A.UNPACK_SKIP_ROWS),Pt=A.getParameter(A.UNPACK_SKIP_IMAGES),je=T.isCompressedTexture?T.mipmaps[N]:T.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,je.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,je.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Et),A.pixelStorei(A.UNPACK_SKIP_ROWS,Tt),T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,N,Ft,Bt,ot,vt,Ct,fe,je.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,N,Ft,Bt,je.width,je.height,Ct,je.data):A.texSubImage2D(A.TEXTURE_2D,N,Ft,Bt,ot,vt,Ct,fe,je),A.pixelStorei(A.UNPACK_ROW_LENGTH,Te),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ae),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bn),A.pixelStorei(A.UNPACK_SKIP_ROWS,de),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Pt),N===0&&U.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),Y.unbindTexture()},this.copyTextureToTexture3D=function(T,U,B=null,H=null,N=0){T.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0);let ot,vt,Et,Tt,Ft,Bt,Ct,fe,Te,Ae=T.isCompressedTexture?T.mipmaps[N]:T.image;B!==null?(ot=B.max.x-B.min.x,vt=B.max.y-B.min.y,Et=B.max.z-B.min.z,Tt=B.min.x,Ft=B.min.y,Bt=B.min.z):(ot=Ae.width,vt=Ae.height,Et=Ae.depth,Tt=0,Ft=0,Bt=0),H!==null?(Ct=H.x,fe=H.y,Te=H.z):(Ct=0,fe=0,Te=0);let bn=qt.convert(U.format),de=qt.convert(U.type),Pt;if(U.isData3DTexture)Mt.setTexture3D(U,0),Pt=A.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Mt.setTexture2DArray(U,0),Pt=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let je=A.getParameter(A.UNPACK_ROW_LENGTH),pe=A.getParameter(A.UNPACK_IMAGE_HEIGHT),$n=A.getParameter(A.UNPACK_SKIP_PIXELS),pr=A.getParameter(A.UNPACK_SKIP_ROWS),Sn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ae.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ae.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Tt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ft),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Bt),T.isDataTexture||T.isData3DTexture?A.texSubImage3D(Pt,N,Ct,fe,Te,ot,vt,Et,bn,de,Ae.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(Pt,N,Ct,fe,Te,ot,vt,Et,bn,Ae.data):A.texSubImage3D(Pt,N,Ct,fe,Te,ot,vt,Et,bn,de,Ae),A.pixelStorei(A.UNPACK_ROW_LENGTH,je),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe),A.pixelStorei(A.UNPACK_SKIP_PIXELS,$n),A.pixelStorei(A.UNPACK_SKIP_ROWS,pr),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Sn),N===0&&U.generateMipmaps&&A.generateMipmap(Pt),Y.unbindTexture()},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&Mt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Mt.setTextureCube(T,0):T.isData3DTexture?Mt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Mt.setTexture2DArray(T,0):Mt.setTexture2D(T,0),Y.unbindTexture()},this.resetState=function(){R=0,M=0,E=null,Y.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Nh?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Po?"display-p3":"srgb"}},El=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Tl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return kr("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new P,Vi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},no=class extends Ze{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,ga=new P,Ir=new P,Dr=new P,Ur=new q,va=new q,xg=new At,bc=new P,xa=new P,Sc=new P,Mm=new q,Ou=new q,bm=new q,Al=class extends he{constructor(t=new no){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Xt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new os(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Vi(n,3,0,!1)),Lr.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),xg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Dr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;wc(bc.set(-.5,-.5,0),Dr,a,Ir,i,r),wc(xa.set(.5,-.5,0),Dr,a,Ir,i,r),wc(Sc.set(.5,.5,0),Dr,a,Ir,i,r),Mm.set(0,0),Ou.set(1,0),bm.set(1,1);let o=t.ray.intersectTriangle(bc,xa,Sc,!1,ga);if(o===null&&(wc(xa.set(-.5,.5,0),Dr,a,Ir,i,r),Ou.set(0,1),o=t.ray.intersectTriangle(bc,Sc,xa,!1,ga),o===null))return;let c=t.ray.origin.distanceTo(ga);c<t.near||c>t.far||e.push({distance:c,point:ga.clone(),uv:Ui.getInterpolation(ga,bc,xa,Sc,Mm,Ou,bm,new q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function wc(s,t,e,n,i,r){Ur.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(va.x=r*Ur.x-i*Ur.y,va.y=i*Ur.x+r*Ur.y):va.copy(Ur),s.copy(t),s.x+=va.x,s.y+=va.y,s.applyMatrix4(xg)}var Ec=new P,Sm=new P,Rl=class extends he{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ec.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Ec);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ec.setFromMatrixPosition(t.matrixWorld),Sm.setFromMatrixPosition(this.matrixWorld);let n=Ec.distanceTo(Sm)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},wm=new P,Em=new zt,Tm=new zt,kb=new P,Am=new At,Tc=new P,Bu=new Ne,Rm=new At,zu=new vi,Cl=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nf,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ue),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingSphere.expandByPoint(Tc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(i),t.ray.intersectsSphere(Bu)!==!1&&(Rm.copy(i).invert(),zu.copy(t.ray).applyMatrix4(Rm),!(this.boundingBox!==null&&zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new zt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===nf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Em.fromBufferAttribute(i.attributes.skinIndex,t),Tm.fromBufferAttribute(i.attributes.skinWeight,t),wm.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Tm.getComponent(r);if(a!==0){let o=Em.getComponent(r);Am.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(kb.copy(wm).applyMatrix4(Am),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},io=class extends he{constructor(){super(),this.isBone=!0,this.type="Bone"}},xn=class extends Ee{constructor(t=null,e=1,n=1,i,r,a,o,c,l=ve,h=ve,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cm=new At,Hb=new At,Pl=class s{constructor(t=[],e=[]){this.uuid=Tn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hb;Cm.multiplyMatrices(o,e[r]),Cm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new xn(e,t,t,He,vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new io),this.bones.push(a),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},cs=class extends ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new At,Pm=new At,Ac=[],Lm=new Ue,Vb=new At,_a=new ae,ya=new Ne,Ll=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ue),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Lm.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Lm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ne),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),ya.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nr),Pm.multiplyMatrices(n,Nr),_a.matrixWorld=Pm,_a.raycast(t,Ac);for(let a=0,o=Ac.length;a<o;a++){let c=Ac[a];c.instanceId=r,c.object=this,e.push(c)}Ac.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(i*this.count),i,this.count,hs,vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Gb(s,t){return s.z-t.z}function Wb(s,t){return t.z-s.z}var bf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let a=i[this.index];r.push(a),this.index++,a.start=t.start,a.count=t.count,a.z=e,a.index=n}reset(){this.list.length=0,this.index=0}},is=new At,ku=new At,qb=new At,Xb=new mt(1,1,1),Im=new At,Hu=new Hi,Rc=new Ue,Es=new Ne,Ma=new P,Dm=new P,Yb=new P,Vu=new bf,rn=new ae,Cc=[];function $b(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}var Il=class extends ae{get maxInstanceCount(){return this._maxInstanceCount}constructor(t,e,n=e*2,i){super(new Xt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawInfo=[],this._drawRanges=[],this._reservedRanges=[],this._bounds=[],this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new xn(e,t,t,He,vn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new xn(e,t,t,Co,zi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new xn(e,t,t,He,vn);n.colorSpace=ce.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:c,normalized:l}=a,h=new o.constructor(n*c),u=new ee(h,c,l);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new ee(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.boundingBox,e=this._drawInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,is),this.getBoundingBoxAt(r,Rc).applyMatrix4(is),t.union(Rc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne);let t=this.boundingSphere,e=this._drawInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,is),this.getBoundingSphereAt(r,Es).applyMatrix4(is),t.union(Es)}}addInstance(t){if(this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");this._drawInfo.push({visible:!0,active:!0,geometryIndex:t});let e=this._drawInfo.length-1,n=this._matricesTexture,i=n.image.data;qb.toArray(i,e*16),n.needsUpdate=!0;let r=this._colorsTexture;return r&&(Xb.toArray(r.image.data,e*4),r.needsUpdate=!0),e}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");let i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},r=null,a=this._reservedRanges,o=this._drawRanges,c=this._bounds;this._geometryCount!==0&&(r=a[a.length-1]),e===-1?i.vertexCount=t.getAttribute("position").count:i.vertexCount=e,r===null?i.vertexStart=0:i.vertexStart=r.vertexStart+r.vertexCount;let l=t.getIndex(),h=l!==null;if(h&&(n===-1?i.indexCount=l.count:i.indexCount=n,r===null?i.indexStart=0:i.indexStart=r.indexStart+r.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._geometryCount;return this._geometryCount++,a.push(i),o.push({start:h?i.indexStart:i.vertexStart,count:-1}),c.push({boxInitialized:!1,box:new Ue,sphereInitialized:!1,sphere:new Ne}),this.setGeometryAt(u,t),u}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._reservedRanges[t];if(i&&a.count>o.indexCount||e.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let c=o.vertexStart,l=o.vertexCount;for(let d in n.attributes){let m=e.getAttribute(d),v=n.getAttribute(d);$b(m,v,c);let g=m.itemSize;for(let p=m.count,_=l;p<_;p++){let x=c+p;for(let y=0;y<g;y++)v.setComponent(x,y,0)}v.needsUpdate=!0,v.addUpdateRange(c*g,l*g)}if(i){let d=o.indexStart;for(let m=0;m<a.count;m++)r.setX(d+m,c+a.getX(m));for(let m=a.count,v=o.indexCount;m<v;m++)r.setX(d+m,c);r.needsUpdate=!0,r.addUpdateRange(d,o.indexCount)}let h=this._bounds[t];e.boundingBox!==null?(h.box.copy(e.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,e.boundingSphere!==null?(h.sphere.copy(e.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[t],f=e.getAttribute("position");return u.count=i?a.count:f.count,this._visibilityChanged=!0,t}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this._bounds[t],i=n.box,r=this.geometry;if(n.boxInitialized===!1){i.makeEmpty();let a=r.index,o=r.attributes.position,c=this._drawRanges[t];for(let l=c.start,h=c.start+c.count;l<h;l++){let u=l;a&&(u=a.getX(u)),i.expandByPoint(Ma.fromBufferAttribute(o,u))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this._bounds[t],i=n.sphere,r=this.geometry;if(n.sphereInitialized===!1){i.makeEmpty(),this.getBoundingBoxAt(t,Rc),Rc.getCenter(i.center);let a=r.index,o=r.attributes.position,c=this._drawRanges[t],l=0;for(let h=c.start,u=c.start+c.count;h<u;h++){let f=h;a&&(f=a.getX(f)),Ma.fromBufferAttribute(o,f),l=Math.max(l,i.center.distanceToSquared(Ma))}i.radius=Math.sqrt(l),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){let n=this._drawInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._drawInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._drawInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,i=this._drawInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._drawInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._drawInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}raycast(t,e){let n=this._drawInfo,i=this._drawRanges,r=this.matrixWorld,a=this.geometry;rn.material=this.material,rn.geometry.index=a.index,rn.geometry.attributes=a.attributes,rn.geometry.boundingBox===null&&(rn.geometry.boundingBox=new Ue),rn.geometry.boundingSphere===null&&(rn.geometry.boundingSphere=new Ne);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;let l=n[o].geometryIndex,h=i[l];rn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,rn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,rn.geometry.boundingBox),this.getBoundingSphereAt(l,rn.geometry.boundingSphere),rn.raycast(t,Cc);for(let u=0,f=Cc.length;u<f;u++){let d=Cc[u];d.object=this,d.batchId=o,e.push(d)}Cc.length=0}rn.material=null,rn.geometry.index=null,rn.geometry.attributes={},rn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map(e=>({...e})),this._reservedRanges=t._reservedRanges.map(e=>({...e})),this._drawInfo=t._drawInfo.map(e=>({...e})),this._bounds=t._bounds.map(e=>({boxInitialized:e.boxInitialized,box:e.box.clone(),sphereInitialized:e.sphereInitialized,sphere:e.sphere.clone()})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,c=this._drawInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data;f&&(Im.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Hu.setFromProjectionMatrix(Im,t.coordinateSystem));let v=0;if(this.sortObjects){ku.copy(this.matrixWorld).invert(),Ma.setFromMatrixPosition(n.matrixWorld).applyMatrix4(ku),Dm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(ku);for(let _=0,x=c.length;_<x;_++)if(c[_].visible&&c[_].active){let y=c[_].geometryIndex;this.getMatrixAt(_,is),this.getBoundingSphereAt(y,Es).applyMatrix4(is);let R=!1;if(f&&(R=!Hu.intersectsSphere(Es)),!R){let M=Yb.subVectors(Es.center,Ma).dot(Dm);Vu.push(u[y],M,_)}}let g=Vu.list,p=this.customSort;p===null?g.sort(r.transparent?Wb:Gb):p.call(this,g,n);for(let _=0,x=g.length;_<x;_++){let y=g[_];l[v]=y.start*o,h[v]=y.count,m[v]=y.index,v++}Vu.reset()}else for(let g=0,p=c.length;g<p;g++)if(c[g].visible&&c[g].active){let _=c[g].geometryIndex,x=!1;if(f&&(this.getMatrixAt(g,is),this.getBoundingSphereAt(_,Es).applyMatrix4(is),x=!Hu.intersectsSphere(Es)),!x){let y=u[_];l[v]=y.start*o,h[v]=y.count,m[v]=g,v++}}d.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}},tn=class extends Ze{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new P,Ul=new P,Um=new At,ba=new vi,Pc=new Ne,Gu=new P,Nm=new P,yi=class extends he{constructor(t=new Xt,e=new tn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Dl.fromBufferAttribute(e,i-1),Ul.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Dl.distanceTo(Ul);t.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(i),Pc.radius+=r,t.ray.intersectsSphere(Pc)===!1)return;Um.copy(i).invert(),ba.copy(t.ray).applyMatrix4(Um);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),_=h.getX(v+1),x=Lc(this,t,ba,c,p,_);x&&e.push(x)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=Lc(this,t,ba,c,v,g);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){let p=Lc(this,t,ba,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=Lc(this,t,ba,c,m-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(s,t,e,n,i,r){let a=s.geometry.attributes.position;if(Dl.fromBufferAttribute(a,i),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Ul,Gu,Nm)>n)return;Gu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Gu);if(!(c<t.near||c>t.far))return{distance:c,point:Nm.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,object:s}}var Fm=new P,Om=new P,Gn=class extends yi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fm.fromBufferAttribute(e,i),Om.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fm.distanceTo(Om);t.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nl=class extends yi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends Ze{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bm=new At,Sf=new vi,Ic=new Ne,Dc=new P,Fl=class extends he{constructor(t=new Xt,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(i),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;Bm.copy(i).invert(),Sf.copy(t.ray).applyMatrix4(Bm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Dc.fromBufferAttribute(u,g),zm(Dc,g,c,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,v=d;m<v;m++)Dc.fromBufferAttribute(u,m),zm(Dc,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zm(s,t,e,n,i,r,a){let o=Sf.distanceSqToPoint(s);if(o<e){let c=new P;Sf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var wf=class extends Ee{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:_e,this.magFilter=r!==void 0?r:_e,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Ef=class extends Ee{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=ve,this.minFilter=ve,this.generateMipmaps=!1,this.needsUpdate=!0}},Kr=class extends Ee{constructor(t,e,n,i,r,a,o,c,l,h,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Tf=class extends Kr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=pn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Af=class extends Kr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Bi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ro=class extends Ee{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new q:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],r=[],a=[],o=new P,c=new At;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ce(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new q){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Jr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bd(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Uc=new P,Wu=new Bd,qu=new Bd,Xu=new Bd,Bl=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Uc.subVectors(i[0],i[1]).add(i[0]),l=Uc);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Uc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Wu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),qu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),Xu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Wu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),qu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Xu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Wu.calc(c),qu.calc(c),Xu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function km(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Zb(s,t){let e=1-s;return e*e*t}function Kb(s,t){return 2*(1-s)*s*t}function Jb(s,t){return s*s*t}function Ua(s,t,e,n){return Zb(s,t)+Kb(s,e)+Jb(s,n)}function jb(s,t){let e=1-s;return e*e*e*t}function Qb(s,t){let e=1-s;return 3*e*e*s*t}function t2(s,t){return 3*(1-s)*s*s*t}function e2(s,t){return s*s*s*t}function Na(s,t,e,n,i){return jb(s,t)+Qb(s,e)+t2(s,n)+e2(s,i)}var ao=class extends Rn{constructor(t=new q,e=new q,n=new q,i=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Na(t,i.x,r.x,a.x,o.x),Na(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends Rn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Na(t,i.x,r.x,a.x,o.x),Na(t,i.y,r.y,a.y,o.y),Na(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Rn{constructor(t=new q,e=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Rn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Rn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ua(t,i.x,r.x,a.x),Ua(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Rn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ua(t,i.x,r.x,a.x),Ua(t,i.y,r.y,a.y),Ua(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new q){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(km(o,c.x,l.x,h.x,u.x),km(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Bl,CubicBezierCurve:ao,CubicBezierCurve3:zl,EllipseCurve:Jr,LineCurve:oo,LineCurve3:kl,QuadraticBezierCurve:co,QuadraticBezierCurve3:lo,SplineCurve:ho}),Vl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Hl[i.type]().fromJSON(i))}return this}},Ws=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oo(this.currentPoint.clone(),new q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new co(this.currentPoint.clone(),new q(t,e),new q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ao(this.currentPoint.clone(),new q(t,e),new q(n,i),new q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){let l=new Jr(t,e,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},uo=class s extends Xt{constructor(t=[new q(0,-.5),new q(.5,0),new q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ce(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,f=new q,d=new P,m=new P,v=new P,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let x=n+_*h*i,y=Math.sin(x),R=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*R,a.push(u.x,u.y,u.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);let E=c[3*M+0]*y,C=c[3*M+1],w=c[3*M+0]*R;l.push(E,C,w)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,R=y,M=y+t.length,E=y+t.length+1,C=y+1;r.push(R,M,C),r.push(E,C,M)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Gl=class s extends uo{constructor(t=1,e=1,n=4,i=8){let r=new Ws;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Wl=class s extends Xt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new q;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jr=class s extends Xt{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function _(){let y=new P,R=new P,M=0,E=(e-t)/n;for(let C=0;C<=r;C++){let w=[],b=C/r,I=b*(e-t)+t;for(let O=0;O<=i;O++){let F=O/i,k=F*c+o,G=Math.sin(k),V=Math.cos(k);R.x=I*G,R.y=-b*n+g,R.z=I*V,u.push(R.x,R.y,R.z),y.set(G,E,V).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-b),w.push(m++)}v.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){let b=v[w][C],I=v[w+1][C],O=v[w+1][C+1],F=v[w][C+1];h.push(b,I,F),h.push(I,O,F),M+=6}l.addGroup(p,M,0),p+=M}function x(y){let R=m,M=new q,E=new P,C=0,w=y===!0?t:e,b=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let I=m;for(let O=0;O<=i;O++){let k=O/i*c+o,G=Math.cos(k),V=Math.sin(k);E.x=w*V,E.y=g*b,E.z=w*G,u.push(E.x,E.y,E.z),f.push(0,b,0),M.x=G*.5+.5,M.y=V*.5*b+.5,d.push(M.x,M.y),m++}for(let O=0;O<i;O++){let F=R+O,k=I+O;y===!0?h.push(k,k+1,F):h.push(k+1,k,F),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ql=class s extends jr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ls=class s extends Xt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new P,y=new P,R=new P;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],y),d(e[M+2],R),c(x,y,R,_)}function c(_,x,y,R){let M=R+1,E=[];for(let C=0;C<=M;C++){E[C]=[];let w=_.clone().lerp(y,C/M),b=x.clone().lerp(y,C/M),I=M-C;for(let O=0;O<=I;O++)O===0&&C===M?E[C][O]=w:E[C][O]=w.clone().lerp(b,O/I)}for(let C=0;C<M;C++)for(let w=0;w<2*(M-C)-1;w++){let b=Math.floor(w/2);w%2===0?(f(E[C][b+1]),f(E[C+1][b]),f(E[C][b])):(f(E[C][b+1]),f(E[C+1][b+1]),f(E[C+1][b]))}}function l(_){let x=new P;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let _=new P;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=g(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(y,1-R)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let x=a[_+0],y=a[_+2],R=a[_+4],M=Math.max(x,y,R),E=Math.min(x,y,R);M>.9&&E<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){let y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function m(){let _=new P,x=new P,y=new P,R=new P,M=new q,E=new q,C=new q;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),M.set(a[b+0],a[b+1]),E.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),R.copy(_).add(x).add(y).divideScalar(3);let I=g(R);v(M,b+0,_,I),v(E,b+2,x,I),v(C,b+4,y,I)}}function v(_,x,y,R){R<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Xl=class s extends ls{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Nc=new P,Fc=new P,Yu=new P,Oc=new Ui,Yl=class extends Xt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(zs*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=Oc;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Oc.getNormal(Yu),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],R=u[x],M=Oc[h[_]],E=Oc[h[x]],C=`${y}_${R}`,w=`${R}_${y}`;w in f&&f[w]?(Yu.dot(f[w].normal)<=r&&(d.push(M.x,M.y,M.z),d.push(E.x,E.y,E.z)),f[w]=null):C in f||(f[C]={index0:l[_],index1:l[x],normal:Yu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];Nc.fromBufferAttribute(o,v),Fc.fromBufferAttribute(o,g),d.push(Nc.x,Nc.y,Nc.z),d.push(Fc.x,Fc.y,Fc.z)}this.setAttribute("position",new wt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Oi=class extends Ws{constructor(t){super(t),this.uuid=Tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ws().fromJSON(i))}return this}},n2={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=_g(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=o2(s,t,r,e)),s.length>80*e){o=l=s[0],c=h=s[1];for(let m=e;m<i;m+=e)u=s[m],f=s[m+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return fo(r,a,e,o,c,d,0),a}};function _g(s,t,e,n,i){let r,a;if(i===x2(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Hm(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Hm(r,s[r],s[r+1],a);return a&&Oh(a,a.next)&&(mo(a),a=a.next),a}function qs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oh(e,e.next)||we(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(s,t,e,n,i,r,a){if(!s)return;!a&&r&&f2(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?s2(s,n,i,r):i2(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),mo(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=r2(qs(s),t,e),fo(s,t,e,n,i,r,2)):a===2&&a2(s,t,e,n,i,r):fo(qs(s),t,e,n,i,r,1);break}}}function i2(s){let t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=i>r?i>a?i:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&zr(i,o,r,c,a,l,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function s2(s,t,e,n){let i=s.prev,r=s,a=s.next;if(we(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=Rf(d,m,t,e,n),_=Rf(v,g,t,e,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&zr(o,h,c,u,l,f,x.x,x.y)&&we(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&zr(o,h,c,u,l,f,y.x,y.y)&&we(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&zr(o,h,c,u,l,f,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&zr(o,h,c,u,l,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function r2(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Oh(i,r)&&yg(i,n,n.next,r)&&po(i,r)&&po(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),mo(n),mo(n.next),n=s=r),n=n.next}while(n!==s);return qs(n)}function a2(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m2(a,o)){let c=Mg(a,o);a=qs(a,a.next),c=qs(c,c.next),fo(a,t,e,n,i,r,0),fo(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function o2(s,t,e,n){let i=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=_g(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(p2(l));for(i.sort(c2),r=0;r<i.length;r++)e=l2(i[r],e);return e}function c2(s,t){return s.x-t.x}function l2(s,t){let e=h2(s,t);if(!e)return t;let n=Mg(e,s);return qs(n,n.next),qs(e,e.next)}function h2(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&zr(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),po(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&u2(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function u2(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function f2(s,t,e,n){let i=s;do i.z===0&&(i.z=Rf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,d2(i)}function d2(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function Rf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function p2(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function zr(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function m2(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!g2(s,t)&&(po(s,t)&&po(t,s)&&v2(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||Oh(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oh(s,t){return s.x===t.x&&s.y===t.y}function yg(s,t,e,n){let i=zc(we(s,t,e)),r=zc(we(s,t,n)),a=zc(we(e,n,s)),o=zc(we(e,n,t));return!!(i!==r&&a!==o||i===0&&Bc(s,e,t)||r===0&&Bc(s,n,t)||a===0&&Bc(e,s,n)||o===0&&Bc(e,t,n))}function Bc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zc(s){return s>0?1:s<0?-1:0}function g2(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&yg(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function po(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function v2(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Mg(s,t){let e=new Cf(s.i,s.x,s.y),n=new Cf(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hm(s,t,e,n){let i=new Cf(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cf(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function x2(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var pi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Vm(t),Gm(n,t);let a=t.length;e.forEach(Vm);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Gm(n,e[c]);let o=n2.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Vm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var $l=class s extends Xt{constructor(t=new Oi([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new wt(i,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:_2,x,y=!1,R,M,E,C;p&&(x=p.getSpacedPoints(h),y=!0,f=!1,R=p.computeFrenetFrames(h,!1),M=new P,E=new P,C=new P),f||(g=0,d=0,m=0,v=0);let w=o.extractPoints(l),b=w.shape,I=w.holes;if(!pi.isClockWise(b)){b=b.reverse();for(let A=0,st=I.length;A<st;A++){let tt=I[A];pi.isClockWise(tt)&&(I[A]=tt.reverse())}}let F=pi.triangulateShape(b,I),k=b;for(let A=0,st=I.length;A<st;A++){let tt=I[A];b=b.concat(tt)}function G(A,st,tt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(st,tt)}let V=b.length,Q=F.length;function W(A,st,tt){let pt,Y,Ut,ft=A.x-st.x,Mt=A.y-st.y,L=tt.x-A.x,S=tt.y-A.y,z=ft*ft+Mt*Mt,K=ft*S-Mt*L;if(Math.abs(K)>Number.EPSILON){let Z=Math.sqrt(z),j=Math.sqrt(L*L+S*S),Lt=st.x-Mt/Z,ht=st.y+ft/Z,yt=tt.x-S/j,$t=tt.y+L/j,it=((yt-Lt)*S-($t-ht)*L)/(ft*S-Mt*L);pt=Lt+ft*it-A.x,Y=ht+Mt*it-A.y;let xt=pt*pt+Y*Y;if(xt<=2)return new q(pt,Y);Ut=Math.sqrt(xt/2)}else{let Z=!1;ft>Number.EPSILON?L>Number.EPSILON&&(Z=!0):ft<-Number.EPSILON?L<-Number.EPSILON&&(Z=!0):Math.sign(Mt)===Math.sign(S)&&(Z=!0),Z?(pt=-Mt,Y=ft,Ut=Math.sqrt(z)):(pt=ft,Y=Mt,Ut=Math.sqrt(z/2))}return new q(pt/Ut,Y/Ut)}let dt=[];for(let A=0,st=k.length,tt=st-1,pt=A+1;A<st;A++,tt++,pt++)tt===st&&(tt=0),pt===st&&(pt=0),dt[A]=W(k[A],k[tt],k[pt]);let gt=[],_t,Qt=dt.concat();for(let A=0,st=I.length;A<st;A++){let tt=I[A];_t=[];for(let pt=0,Y=tt.length,Ut=Y-1,ft=pt+1;pt<Y;pt++,Ut++,ft++)Ut===Y&&(Ut=0),ft===Y&&(ft=0),_t[pt]=W(tt[pt],tt[Ut],tt[ft]);gt.push(_t),Qt=Qt.concat(_t)}for(let A=0;A<g;A++){let st=A/g,tt=d*Math.cos(st*Math.PI/2),pt=m*Math.sin(st*Math.PI/2)+v;for(let Y=0,Ut=k.length;Y<Ut;Y++){let ft=G(k[Y],dt[Y],pt);ut(ft.x,ft.y,-tt)}for(let Y=0,Ut=I.length;Y<Ut;Y++){let ft=I[Y];_t=gt[Y];for(let Mt=0,L=ft.length;Mt<L;Mt++){let S=G(ft[Mt],_t[Mt],pt);ut(S.x,S.y,-tt)}}}let le=m+v;for(let A=0;A<V;A++){let st=f?G(b[A],Qt[A],le):b[A];y?(E.copy(R.normals[0]).multiplyScalar(st.x),M.copy(R.binormals[0]).multiplyScalar(st.y),C.copy(x[0]).add(E).add(M),ut(C.x,C.y,C.z)):ut(st.x,st.y,0)}for(let A=1;A<=h;A++)for(let st=0;st<V;st++){let tt=f?G(b[st],Qt[st],le):b[st];y?(E.copy(R.normals[A]).multiplyScalar(tt.x),M.copy(R.binormals[A]).multiplyScalar(tt.y),C.copy(x[A]).add(E).add(M),ut(C.x,C.y,C.z)):ut(tt.x,tt.y,u/h*A)}for(let A=g-1;A>=0;A--){let st=A/g,tt=d*Math.cos(st*Math.PI/2),pt=m*Math.sin(st*Math.PI/2)+v;for(let Y=0,Ut=k.length;Y<Ut;Y++){let ft=G(k[Y],dt[Y],pt);ut(ft.x,ft.y,u+tt)}for(let Y=0,Ut=I.length;Y<Ut;Y++){let ft=I[Y];_t=gt[Y];for(let Mt=0,L=ft.length;Mt<L;Mt++){let S=G(ft[Mt],_t[Mt],pt);y?ut(S.x,S.y+x[h-1].y,x[h-1].x+tt):ut(S.x,S.y,u+tt)}}}X(),nt();function X(){let A=i.length/3;if(f){let st=0,tt=V*st;for(let pt=0;pt<Q;pt++){let Y=F[pt];Dt(Y[2]+tt,Y[1]+tt,Y[0]+tt)}st=h+g*2,tt=V*st;for(let pt=0;pt<Q;pt++){let Y=F[pt];Dt(Y[0]+tt,Y[1]+tt,Y[2]+tt)}}else{for(let st=0;st<Q;st++){let tt=F[st];Dt(tt[2],tt[1],tt[0])}for(let st=0;st<Q;st++){let tt=F[st];Dt(tt[0]+V*h,tt[1]+V*h,tt[2]+V*h)}}n.addGroup(A,i.length/3-A,0)}function nt(){let A=i.length/3,st=0;bt(k,st),st+=k.length;for(let tt=0,pt=I.length;tt<pt;tt++){let Y=I[tt];bt(Y,st),st+=Y.length}n.addGroup(A,i.length/3-A,1)}function bt(A,st){let tt=A.length;for(;--tt>=0;){let pt=tt,Y=tt-1;Y<0&&(Y=A.length-1);for(let Ut=0,ft=h+g*2;Ut<ft;Ut++){let Mt=V*Ut,L=V*(Ut+1),S=st+pt+Mt,z=st+Y+Mt,K=st+Y+L,Z=st+pt+L;Gt(S,z,K,Z)}}}function ut(A,st,tt){c.push(A),c.push(st),c.push(tt)}function Dt(A,st,tt){Ot(A),Ot(st),Ot(tt);let pt=i.length/3,Y=_.generateTopUV(n,i,pt-3,pt-2,pt-1);oe(Y[0]),oe(Y[1]),oe(Y[2])}function Gt(A,st,tt,pt){Ot(A),Ot(st),Ot(pt),Ot(st),Ot(tt),Ot(pt);let Y=i.length/3,Ut=_.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);oe(Ut[0]),oe(Ut[1]),oe(Ut[3]),oe(Ut[1]),oe(Ut[2]),oe(Ut[3])}function Ot(A){i.push(c[A*3+0]),i.push(c[A*3+1]),i.push(c[A*3+2])}function oe(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Hl[i.type]().fromJSON(i)),new s(n,t.options)}},_2={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new q(r,a),new q(o,c),new q(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new q(a,1-c),new q(l,1-u),new q(f,1-m),new q(v,1-p)]:[new q(o,1-c),new q(h,1-u),new q(d,1-m),new q(g,1-p)]}};function y2(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zl=class s extends ls{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},go=class s extends ls{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qr=class s extends Xt{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/i,d=new P,m=new q;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,x=_,y=_+n+1,R=_+n+2,M=_+1;o.push(x,y,M),o.push(y,R,M)}}this.setIndex(o),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Kl=class s extends Xt{constructor(t=new Oi([new q(0,.5),new q(-.5,-.5),new q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new wt(i,3)),this.setAttribute("normal",new wt(r,3)),this.setAttribute("uv",new wt(a,2));function l(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;pi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];pi.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=pi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){let _=v[g],x=_[0]+u,y=_[1]+u,R=_[2]+u;n.push(x,y,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M2(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function M2(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var vo=class s extends Xt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,f=new P,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],x=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let M=R/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(M+y,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let x=h[p][_+1],y=h[p][_],R=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&d.push(x,y,M),(p!==n-1||c<Math.PI)&&d.push(y,R,M)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Jl=class s extends ls{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},jl=class s extends Xt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let v=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ql=class s extends Xt{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new P,f=new P,d=new P,m=new P,v=new P,g=new P,p=new P;for(let x=0;x<=n;++x){let y=x/n*r*Math.PI*2;_(y,r,a,t,d),_(y+.01,r,a,t,m),g.subVectors(m,d),p.addVectors(m,d),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let R=0;R<=i;++R){let M=R/i*Math.PI*2,E=-e*Math.cos(M),C=e*Math.sin(M);u.x=d.x+(E*p.x+C*v.x),u.y=d.y+(E*p.y+C*v.y),u.z=d.z+(E*p.z+C*v.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(x/n),h.push(R/i)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let R=(i+1)*(x-1)+(y-1),M=(i+1)*x+(y-1),E=(i+1)*x+y,C=(i+1)*(x-1)+y;o.push(R,M,C),o.push(M,E,C)}this.setIndex(o),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(h,2));function _(x,y,R,M,E){let C=Math.cos(x),w=Math.sin(x),b=R/y*x,I=Math.cos(b);E.x=M*(2+I)*.5*C,E.y=M*(2+I)*w*.5,E.z=M*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},th=class s extends Xt{constructor(t=new lo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new q,h=new P,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),_(),p()}function g(x){h=t.getPointAt(x/e,h);let y=a.normals[x],R=a.binormals[x];for(let M=0;M<=i;M++){let E=M/i*Math.PI*2,C=Math.sin(E),w=-Math.cos(E);c.x=w*y.x+C*R.x,c.y=w*y.y+C*R.y,c.z=w*y.z+C*R.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){let R=(i+1)*(x-1)+(y-1),M=(i+1)*x+(y-1),E=(i+1)*x+y,C=(i+1)*(x-1)+y;m.push(R,M,C),m.push(M,E,C)}}function _(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)l.x=x/e,l.y=y/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},eh=class extends Xt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new P,r=new P;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],f=u.start,d=u.count;for(let m=f,v=f+d;m<v;m+=3)for(let g=0;g<3;g++){let p=o.getX(m+g),_=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),r.fromBufferAttribute(a,_),Wm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Wm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Wm(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var qm=Object.freeze({__proto__:null,BoxGeometry:ki,CapsuleGeometry:Gl,CircleGeometry:Wl,ConeGeometry:ql,CylinderGeometry:jr,DodecahedronGeometry:Xl,EdgesGeometry:Yl,ExtrudeGeometry:$l,IcosahedronGeometry:Zl,LatheGeometry:uo,OctahedronGeometry:go,PlaneGeometry:Hn,PolyhedronGeometry:ls,RingGeometry:Qr,ShapeGeometry:Kl,SphereGeometry:vo,TetrahedronGeometry:Jl,TorusGeometry:jl,TorusKnotGeometry:Ql,TubeGeometry:th,WireframeGeometry:eh}),nh=class extends Ze{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new mt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Cn=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xo=class extends Ze{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ih=class extends xo{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},sh=class extends Ze{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rh=class extends Ze{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new mt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ah=class extends Ze{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},oh=class extends Ze{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ch=class extends Ze{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new mt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},lh=class extends tn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Fs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function bg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Pf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function zd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function b2(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),u=[],f=[];for(let d=0;d<l.times.length;++d){let m=l.times[d]*i;if(!(m<e||m>=n)){u.push(l.times[d]);for(let v=0;v<h;++v)f.push(l.values[d*h+v])}}u.length!==0&&(l.times=Fs(u,l.times.constructor),l.values=Fs(f,l.values.constructor),a.push(l))}r.tracks=a;let o=1/0;for(let c=0;c<r.tracks.length;++c)o>r.tracks[c].times[0]&&(o=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*o);return r.resetDuration(),r}function S2(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=o.times.length-1,v;if(r<=o.times[0]){let p=h,_=u-h;v=o.values.slice(p,_)}else if(r>=o.times[m]){let p=m*u+h,_=p+u-h;v=o.values.slice(p,_)}else{let p=o.createInterpolant(),_=h,x=u-h;p.evaluate(r),v=p.resultBuffer.slice(_,x)}c==="quaternion"&&new We().fromArray(v).normalize().conjugate().toArray(v);let g=l.times.length;for(let p=0;p<g;++p){let _=p*d+f;if(c==="quaternion")We.multiplyQuaternionsFlat(l.values,_,v,0,l.values,_);else{let x=d-f*2;for(let y=0;y<x;++y)l.values[_+y]-=v[y]}}}return s.blendMode=Dd,s}var w2={convertArray:Fs,isTypedArray:bg,getKeyframeOrder:Sg,sortedArray:Pf,flattenJSON:zd,subclip:b2,makeClipAdditive:S2},Xs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hh=class extends Xs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Us,endingEnd:Us}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ns:r=t,o=2*e-n;break;case Ha:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ns:a=t,c=2*n-e;break;case Ha:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+_*a[l+R]+x*a[c+R]+y*a[u+R];return r}},_o=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},uh=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case Yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&bg(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ml;var Gi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ka;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Pn{};yo.prototype.ValueTypeName="color";var Ys=class extends Pn{};Ys.prototype.ValueTypeName="number";var fh=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)We.slerpFlat(r,0,a,l-o,a,l,c);return r}},$s=class extends Pn{InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=ka;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Pn{};Zs.prototype.ValueTypeName="vector";var Ks=class{constructor(t="",e=-1,n=[],i=Uh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(T2(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Sg(c);c=Pf(c,1,h),l=Pf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ys(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];zd(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let x=f[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new Ys(".morphTargetInfluence["+v+"]",g,p))}c=d.length*a}else{let d=".bones["+e[u].name+"]";n(Zs,d+".position",f,"pos",i),n($s,d+".quaternion",f,"rot",i),n(Zs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function E2(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ys;case"vector":case"vector2":case"vector3":case"vector4":return Zs;case"color":return yo;case"quaternion":return $s;case"bool":case"boolean":return Gi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function T2(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=E2(s.type);if(s.times===void 0){let e=[],n=[];zd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Ni={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Mo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},wg=new Mo,an=class{constructor(t){this.manager=t!==void 0?t:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};an.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Lf=class extends Error{constructor(t,e){super(t),this.response=e}},ni=class extends an{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ni.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Li[t]!==void 0){Li[t].push({onLoad:e,onProgress:n,onError:i});return}Li[t]=[],Li[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let M=0,E=h.length;M<E;M++){let C=h[M];C.onProgress&&C.onProgress(R)}p.enqueue(y),_()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Lf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ni.add(t,l);let h=Li[t];delete Li[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Li[t];if(h===void 0)throw this.manager.itemError(t),l;delete Li[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},If=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ni(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Ks.parse(t[n]);e.push(i)}return e}},Df=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Kr,c=new ni(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(u){c.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(o.minFilter=_e),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else c.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){a[m]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)a[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+v]),a[m].format=f.format,a[m].width=f.width,a[m].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=_e),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},Js=class extends an{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ni.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Ya("img");function c(){h(),Ni.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}},Uf=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=new Gs;r.colorSpace=Fn;let a=new Js(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function c(l){a.load(t[l],function(h){r.images[l]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let l=0;l<t.length;++l)c(l);return r}},Nf=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xn,o=new ni(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:pn,a.wrapT=l.wrapT!==void 0?l.wrapT:pn,a.magFilter=l.magFilter!==void 0?l.magFilter:_e,a.minFilter=l.minFilter!==void 0?l.minFilter:_e,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=Ge),l.mipmapCount===1&&(a.minFilter=_e),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,e&&e(a,l)},n,i),a}},Ff=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=new Ee,a=new Js(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Mi=class extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},dh=class extends Mi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$u=new At,Xm=new P,Ym=new P,bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xm),Ym.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ym),e.updateMatrixWorld(),$u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($u)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Of=class extends bo{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Wr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ph=class extends Mi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Of}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},$m=new At,Sa=new P,Zu=new P,Bf=class extends bo{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new q(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Sa),Zu.copy(n.position),Zu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zu),n.updateMatrixWorld(),i.makeTranslation(-Sa.x,-Sa.y,-Sa.z),$m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($m)}},mh=class extends Mi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zf=class extends bo{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gh=class extends Mi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new zf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},vh=class extends Mi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},xh=class extends Mi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},_h=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},yh=class extends Mi{constructor(t=new _h,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Mh=class s extends an{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new ni(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=s.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let a=t.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new mt().setHex(a.value);break;case"v2":i.uniforms[r].value=new q().fromArray(a.value);break;case"v3":i.uniforms[r].value=new P().fromArray(a.value);break;case"v4":i.uniforms[r].value=new zt().fromArray(a.value);break;case"m3":i.uniforms[r].value=new Zt().fromArray(a.value);break;case"m4":i.uniforms[r].value=new At().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new q().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new q().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){let e={ShadowMaterial:nh,SpriteMaterial:no,RawShaderMaterial:Cn,ShaderMaterial:An,PointsMaterial:so,MeshPhysicalMaterial:ih,MeshStandardMaterial:xo,MeshPhongMaterial:sh,MeshToonMaterial:rh,MeshNormalMaterial:ah,MeshLambertMaterial:oh,MeshDepthMaterial:Qa,MeshDistanceMaterial:to,MeshBasicMaterial:xi,MeshMatcapMaterial:ch,LineDashedMaterial:lh,LineBasicMaterial:tn,Material:Ze};return new e[t]}},So=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},bh=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Sh=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ni(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,m){if(e[m]!==void 0)return e[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),_=Or(g.type,p),x=new os(_,g.stride);return x.uuid=g.uuid,e[m]=x,x}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let a=t.isInstancedBufferGeometry?new bh:new Xt,o=t.data.index;if(o!==void 0){let d=Or(o.type,o.array);a.setIndex(new ee(d,1))}let c=t.data.attributes;for(let d in c){let m=c[d],v;if(m.isInterleavedBufferAttribute){let g=i(t.data,m.data);v=new Vi(g,m.itemSize,m.offset,m.normalized)}else{let g=Or(m.type,m.array),p=m.isInstancedBufferAttribute?cs:ee;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),a.setAttribute(d,v)}let l=t.data.morphAttributes;if(l)for(let d in l){let m=l[d],v=[];for(let g=0,p=m.length;g<p;g++){let _=m[g],x;if(_.isInterleavedBufferAttribute){let y=i(t.data,_.data);x=new Vi(y,_.itemSize,_.offset,_.normalized)}else{let y=Or(_.type,_.array);x=new ee(y,_.itemSize,_.normalized)}_.name!==void 0&&(x.name=_.name),v.push(x)}a.morphAttributes[d]=v}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let v=u[d];a.addGroup(v.start,v.count,v.materialIndex)}let f=t.data.boundingSphere;if(f!==void 0){let d=new P;f.center!==void 0&&d.fromArray(f.center),a.boundingSphere=new Ne(d,f.radius)}return t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},kf=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?So.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new ni(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(c){let l=null;try{l=JSON.parse(c)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(l,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?So.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new ni(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o=JSON.parse(a),c=o.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(l)}),o=this.parseTextures(t.textures,a),c=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,r,c,o,n),h=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(l)}return l}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,i,o,a,e),l=this.parseSkeletons(t.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Oi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Pl().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Sh;for(let r=0,a=t.length;r<a;r++){let o,c=t[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(c);break;default:c.type in qm?o=qm[c.type].fromJSON(c,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}o.uuid=c.uuid,c.name!==void 0&&(o.name=c.name),c.userData!==void 0&&(o.userData=c.userData),n[c.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Mh;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let c=t[a];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Ks.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function o(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return a(h)}else return c.data?{data:Or(c.type,c.data),width:c.width,height:c.height}:null}if(t!==void 0&&t.length>0){let c=new Mo(e);r=new Js(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=t.length;l<h;l++){let u=t[l],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new xn(p.data,p.width,p.height)))}i[u.uuid]=new Di(d)}else{let d=o(u.url);i[u.uuid]=new Di(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(c)}else return a.data?{data:Or(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Js(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let c=t[a],l=c.url;if(Array.isArray(l)){let h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new xn(m.data,m.width,m.height)))}n[c.uuid]=new Di(h)}else{let h=await r(c.url);n[c.uuid]=new Di(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let c=e[o.image],l=c.data,h;Array.isArray(l)?(h=new Gs,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new xn:h=new Ee,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,A2)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Zm),h.wrapT=n(o.wrap[1],Zm)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Km)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Km)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new Vn,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new mt(t.background):a.background=l(t.background)),t.environment!==void 0&&(a.environment=l(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Tl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new El(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Pe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new _i(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new vh(t.color,t.intensity);break;case"DirectionalLight":a=new gh(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new mh(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new xh(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new ph(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"";break;case"HemisphereLight":a=new dh(t.color,t.groundColor,t.intensity);break;case"LightProbe":a=new yh().fromJSON(t);break;case"SkinnedMesh":h=o(t.geometry),u=c(t.material),a=new Cl(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=c(t.material),a=new ae(h,u);break;case"InstancedMesh":h=o(t.geometry),u=c(t.material);let f=t.count,d=t.instanceMatrix,m=t.instanceColor;a=new Ll(h,u,f),a.instanceMatrix=new cs(new Float32Array(d.array),16),m!==void 0&&(a.instanceColor=new cs(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=c(t.material),a=new Il(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._visibility=t.visibility,a._active=t.active,a._bounds=t.bounds.map(v=>{let g=new Ue;g.min.fromArray(v.boxMin),g.max.fromArray(v.boxMax);let p=new Ne;return p.radius=v.sphereRadius,p.center.fromArray(v.sphereCenter),{boxInitialized:v.boxInitialized,box:g,sphereInitialized:v.sphereInitialized,sphere:p}}),a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._geometryCount=t.geometryCount,a._matricesTexture=l(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=l(t.colorsTexture.uuid));break;case"LOD":a=new Rl;break;case"Line":a=new yi(o(t.geometry),c(t.material));break;case"LineLoop":a=new Nl(o(t.geometry),c(t.material));break;case"LineSegments":a=new Gn(o(t.geometry),c(t.material));break;case"PointCloud":case"Points":a=new Fl(o(t.geometry),c(t.material));break;case"Sprite":a=new Al(c(t.material));break;case"Group":a=new di;break;case"Bone":a=new io;break;default:a=new he}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let m=f[d];a.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let m=f[d],v=a.getObjectByProperty("uuid",m.object);v!==void 0&&a.addLevel(v,m.distance,m.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new he}})}},A2={UVMapping:Rh,CubeReflectionMapping:Bi,CubeRefractionMapping:rs,EquirectangularReflectionMapping:Oa,EquirectangularRefractionMapping:Ba,CubeUVReflectionMapping:ta},Zm={RepeatWrapping:mi,ClampToEdgeWrapping:pn,MirroredRepeatWrapping:za},Km={NearestFilter:ve,NearestMipmapNearestFilter:Sd,NearestMipmapLinearFilter:Fr,LinearFilter:_e,LinearMipmapNearestFilter:Ta,LinearMipmapLinearFilter:Ge},Hf=class extends an{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ni.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ni.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Ni.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ni.add(t,c),r.manager.itemStart(t)}},kc,wo=class{static getContext(){return kc===void 0&&(kc=new(window.AudioContext||window.webkitAudioContext)),kc}static setContext(t){kc=t}},Vf=class extends an{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ni(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(c){try{let l=c.slice(0);wo.getContext().decodeAudioData(l,function(u){e(u)}).catch(o)}catch(l){o(l)}},n,i);function o(c){i?i(c):console.error(c),r.manager.itemError(t)}}},Jm=new At,jm=new At,Ts=new At,Gf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Pe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Pe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Ts.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(zs*e.fov*.5)/e.zoom,o,c;jm.elements[12]=-i,Jm.elements[12]=i,o=-a*e.aspect+r,c=a*e.aspect+r,Ts.elements[0]=2*e.near/(c-o),Ts.elements[8]=(c+o)/(c-o),this.cameraL.projectionMatrix.copy(Ts),o=-a*e.aspect-r,c=a*e.aspect-r,Ts.elements[0]=2*e.near/(c-o),Ts.elements[8]=(c+o)/(c-o),this.cameraR.projectionMatrix.copy(Ts)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(jm),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Jm)}},wh=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Qm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Qm(){return(typeof performance>"u"?Date:performance).now()}var As=new P,t0=new We,R2=new P,Rs=new P,Wf=class extends he{constructor(){super(),this.type="AudioListener",this.context=wo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new wh}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(As,t0,R2),Rs.set(0,0,-1).applyQuaternion(t0),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(As.x,i),e.positionY.linearRampToValueAtTime(As.y,i),e.positionZ.linearRampToValueAtTime(As.z,i),e.forwardX.linearRampToValueAtTime(Rs.x,i),e.forwardY.linearRampToValueAtTime(Rs.y,i),e.forwardZ.linearRampToValueAtTime(Rs.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(As.x,As.y,As.z),e.setOrientation(Rs.x,Rs.y,Rs.z,n.x,n.y,n.z)}},Eh=class extends he{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},Cs=new P,e0=new We,C2=new P,Ps=new P,qf=class extends Eh{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Cs,e0,C2),Ps.set(0,0,1).applyQuaternion(e0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Cs.x,n),e.positionY.linearRampToValueAtTime(Cs.y,n),e.positionZ.linearRampToValueAtTime(Cs.z,n),e.orientationX.linearRampToValueAtTime(Ps.x,n),e.orientationY.linearRampToValueAtTime(Ps.y,n),e.orientationZ.linearRampToValueAtTime(Ps.z,n)}else e.setPosition(Cs.x,Cs.y,Cs.z),e.setOrientation(Ps.x,Ps.y,Ps.z)}},Xf=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Th=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){We.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;We.multiplyQuaternionsFlat(t,a,t,e,t,n),We.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=e+o;t[c]=t[c]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},kd="\\[\\]\\.:\\/",P2=new RegExp("["+kd+"]","g"),Hd="[^"+kd+"]",L2="[^"+kd.replace("\\.","")+"]",I2=/((?:WC+[\/:])*)/.source.replace("WC",Hd),D2=/(WCOD+)?/.source.replace("WCOD",L2),U2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hd),N2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hd),F2=new RegExp("^"+I2+D2+U2+N2+"$"),O2=["material","materials","bones","map"],Yf=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P2,"")}static parseTrackName(t){let e=F2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);O2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Yf;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $f=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Tn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,c=t.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=e[d];if(m===void 0){m=c++,e[d]=m,t.push(f);for(let v=0,g=a;v!==g;++v)r[v].push(new me(f,n[v],i[v]))}else if(m<l){o=t[m];let v=--l,g=t[v];e[g.uuid]=m,t[m]=g,e[d]=v,t[v]=f;for(let p=0,_=a;p!==_;++p){let x=r[p],y=x[v],R=x[m];x[m]=y,R===void 0&&(R=new me(f,n[p],i[p])),x[v]=R}}else t[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let c=arguments[a],l=c.uuid,h=e[l];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[l]=u,t[u]=c;for(let d=0,m=i;d!==m;++d){let v=n[d],g=v[u],p=v[h];v[h]=g,v[u]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,c=arguments.length;o!==c;++o){let l=arguments[o],h=l.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],m=--a,v=t[m];e[d.uuid]=u,t[u]=d,e[v.uuid]=f,t[f]=v,t.pop();for(let g=0,p=i;g!==p;++g){let _=n[g],x=_[f],y=_[m];_[u]=x,_[f]=y,_.pop()}}else{let f=--a,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=c.length;f!==d;++f){let m=c[f];u[f]=new me(m,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,c=a[o],l=t[o];e[l]=n,a[n]=c,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Ah=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),c={endingStart:Us,endingEnd:Us};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Z0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/a,l[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Dd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Uh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===K0;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===$0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Ns,i.endingEnd=Ns):(t?i.endingStart=this.zeroSlopeAtStart?Ns:Us:i.endingStart=Ha,e?i.endingEnd=this.zeroSlopeAtEnd?Ns:Us:i.endingEnd=Ha)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=e,o[1]=r+t,c[1]=n,this}},B2=new Float32Array(1),Zf=class extends kn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let v=e&&e._propertyBindings[u].binding.parsedPath;m=new Th(me.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new _o(new Float32Array(2),new Float32Array(2),1,B2),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Ks.findByName(i,t):t,o=a!==null?a.uuid:t,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Uh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Ah(this,a,e,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Ks.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Kf=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},z2=0,Jf=class extends kn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:z2++}),this.name="",this.usage=qa,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}},jf=class extends os{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Qf=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},n0=new At,Eo=class{constructor(t,e,n=0,i=1/0){this.ray=new vi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return n0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n0),this}intersectObject(t,e=!0,n=[]){return td(t,this,n,e),n.sort(i0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)td(t[i],this,n,e);return n.sort(i0),n}};function i0(s,t){return s.distance-t.distance}function td(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)td(r[a],t,e,!0)}}var ed=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},nd=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},id=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},s0=new q,sd=class{constructor(t=new q(1/0,1/0),e=new q(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=s0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,s0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},r0=new P,Hc=new P,rd=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){r0.subVectors(t,this.start),Hc.subVectors(this.end,this.start);let n=Hc.dot(Hc),r=Hc.dot(r0)/n;return e&&(r=Ce(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},a0=new P,ad=class extends he{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Xt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,c=32;a<c;a++,o++){let l=a/c*Math.PI*2,h=o/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new wt(i,3));let r=new tn({fog:!1,toneMapped:!1});this.cone=new Gn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),a0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(a0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ss=new P,Vc=new At,Ku=new At,od=class extends Gn{constructor(t){let e=Eg(t),n=new Xt,i=[],r=[],a=new mt(0,0,1),o=new mt(0,1,0);for(let l=0;l<e.length;l++){let h=e[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new wt(i,3)),n.setAttribute("color",new wt(r,3));let c=new tn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Ku.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Vc.multiplyMatrices(Ku,o.matrixWorld),ss.setFromMatrixPosition(Vc),i.setXYZ(a,ss.x,ss.y,ss.z),Vc.multiplyMatrices(Ku,o.parent.matrixWorld),ss.setFromMatrixPosition(Vc),i.setXYZ(a+1,ss.x,ss.y,ss.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Eg(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,Eg(s.children[e]));return t}var cd=class extends ae{constructor(t,e,n){let i=new vo(e,4,2),r=new xi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},k2=new P,o0=new mt,c0=new mt,ld=class extends he{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new go(e);i.rotateY(Math.PI*.5),this.material=new xi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new ee(a,3)),this.add(new ae(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");o0.copy(this.light.color),c0.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?o0:c0;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(k2.setFromMatrixPosition(this.light.matrixWorld).negate())}},hd=class extends Gn{constructor(t=10,e=10,n=4473924,i=8947848){n=new mt(n),i=new mt(i);let r=e/2,a=t/e,o=t/2,c=[],l=[];for(let f=0,d=0,m=-o;f<=e;f++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);let v=f===r?n:i;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let h=new Xt;h.setAttribute("position",new wt(c,3)),h.setAttribute("color",new wt(l,3));let u=new tn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},ud=class extends Gn{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new mt(r),a=new mt(a);let o=[],c=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,m=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,m);let v=u&1?r:a;c.push(v.r,v.g,v.b),c.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d;o.push(g,0,p),c.push(f.r,f.g,f.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d,o.push(g,0,p),c.push(f.r,f.g,f.b)}}let l=new Xt;l.setAttribute("position",new wt(o,3)),l.setAttribute("color",new wt(c,3));let h=new tn({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},l0=new P,Gc=new P,h0=new P,fd=class extends he{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Xt;i.setAttribute("position",new wt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new tn({fog:!1,toneMapped:!1});this.lightPlane=new yi(i,r),this.add(this.lightPlane),i=new Xt,i.setAttribute("position",new wt([0,0,0,0,0,1],3)),this.targetLine=new yi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),l0.setFromMatrixPosition(this.light.matrixWorld),Gc.setFromMatrixPosition(this.light.target.matrixWorld),h0.subVectors(Gc,l0),this.lightPlane.lookAt(Gc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Gc),this.targetLine.scale.z=h0.length()}},Wc=new P,Re=new as,dd=class extends Gn{constructor(t){let e=new Xt,n=new tn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,v){c(m),c(v)}function c(m){i.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}e.setAttribute("position",new wt(i,3)),e.setAttribute("color",new wt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let l=new mt(16755200),h=new mt(16711680),u=new mt(43775),f=new mt(16777215),d=new mt(3355443);this.setColors(l,h,u,f,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;Re.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),De("c",e,t,Re,0,0,-1),De("t",e,t,Re,0,0,1),De("n1",e,t,Re,-n,-i,-1),De("n2",e,t,Re,n,-i,-1),De("n3",e,t,Re,-n,i,-1),De("n4",e,t,Re,n,i,-1),De("f1",e,t,Re,-n,-i,1),De("f2",e,t,Re,n,-i,1),De("f3",e,t,Re,-n,i,1),De("f4",e,t,Re,n,i,1),De("u1",e,t,Re,n*.7,i*1.1,-1),De("u2",e,t,Re,-n*.7,i*1.1,-1),De("u3",e,t,Re,0,i*2,-1),De("cf1",e,t,Re,-n,0,1),De("cf2",e,t,Re,n,0,1),De("cf3",e,t,Re,0,-i,1),De("cf4",e,t,Re,0,i,1),De("cn1",e,t,Re,-n,0,-1),De("cn2",e,t,Re,n,0,-1),De("cn3",e,t,Re,0,-i,-1),De("cn4",e,t,Re,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function De(s,t,e,n,i,r,a){Wc.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let c=e.getAttribute("position");for(let l=0,h=o.length;l<h;l++)c.setXYZ(o[l],Wc.x,Wc.y,Wc.z)}}var qc=new Ue,pd=class extends Gn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Xt;r.setIndex(new ee(n,1)),r.setAttribute("position",new ee(i,3)),super(r,new tn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&qc.setFromObject(this.object),qc.isEmpty())return;let e=qc.min,n=qc.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},md=class extends Gn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Xt;r.setIndex(new ee(n,1)),r.setAttribute("position",new wt(i,3)),super(r,new tn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},gd=class extends yi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Xt;a.setAttribute("position",new wt(r,3)),a.computeBoundingSphere(),super(a,new tn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Xt;c.setAttribute("position",new wt(o,3)),c.computeBoundingSphere(),this.add(new ae(c,new xi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},u0=new P,Xc,Ju,vd=class extends he{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Xc===void 0&&(Xc=new Xt,Xc.setAttribute("position",new wt([0,0,0,0,1,0],3)),Ju=new jr(0,.5,1,5,1),Ju.translate(0,-.5,0)),this.position.copy(e),this.line=new yi(Xc,new tn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ae(Ju,new xi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{u0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(u0,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},xd=class extends Gn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Xt;i.setAttribute("position",new wt(e,3)),i.setAttribute("color",new wt(n,3));let r=new tn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new mt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},_d=class{constructor(){this.type="ShapePath",this.color=new mt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Ws,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let _=[];for(let x=0,y=p.length;x<y;x++){let R=p[x],M=new Oi;M.curves=R.curves,_.push(M)}return _}function n(p,_){let x=_.length,y=!1;for(let R=x-1,M=0;M<x;R=M++){let E=_[R],C=_[M],w=C.x-E.x,b=C.y-E.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(E=_[M],w=-w,C=_[R],b=-b),p.y<E.y||p.y>C.y)continue;if(p.y===E.y){if(p.x===E.x)return!0}else{let I=b*(p.x-E.x)-w*(p.y-E.y);if(I===0)return!0;if(I<0)continue;y=!y}}else{if(p.y!==E.y)continue;if(C.x<=p.x&&p.x<=E.x||E.x<=p.x&&p.x<=C.x)return!0}}return y}let i=pi.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c,l=[];if(r.length===1)return o=r[0],c=new Oi,c.curves=o.curves,l.push(c),l;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],m=0,v;f[m]=void 0,d[m]=[];for(let p=0,_=r.length;p<_;p++)o=r[p],v=o.getPoints(),a=i(v),a=t?!a:a,a?(!h&&f[m]&&m++,f[m]={s:new Oi,p:v},f[m].s.curves=o.curves,h&&m++,d[m]=[]):d[m].push({h:o,p:v[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,_=0;for(let x=0,y=f.length;x<y;x++)u[x]=[];for(let x=0,y=f.length;x<y;x++){let R=d[x];for(let M=0;M<R.length;M++){let E=R[M],C=!0;for(let w=0;w<f.length;w++)n(E.p,f[w].p)&&(x!==w&&_++,C?(C=!1,u[w].push(E)):p=!0);C&&u[x].push(E)}}_>0&&p===!1&&(d=u)}let g;for(let p=0,_=f.length;p<_;p++){c=f[p].s,l.push(c),g=d[p];for(let x=0,y=g.length;x<y;x++)c.holes.push(g[x].h)}return l}},yd=class extends kn{constructor(t,e){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},Md=class extends Me{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"168"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="168");var H2={ceiling:[.935,.01,85],plaster:[.895,.017,80],doorW:[.88,.018,78],linen:[.885,.019,82],white:[.915,.009,85],paper:[.895,.02,84],rug:[.8,.024,78],ceramicW:[.885,.021,80],boucle:[.69,.031,72],drapeF:[.6,.026,68],concrete:[.6,.014,72],slate:[.47,.011,72],floorWood:[.56,.044,68],deck:[.5,.044,64],wicker:[.66,.066,72],dry:[.77,.055,78],slab:[.505,.046,63],slabM:[.56,.046,65],fabric:[.47,.029,58],walnut:[.405,.033,61],graphite:[.325,.0045,75],fridge:[.28,.004,75],black:[.205,.003,70],marble:[.235,.01,60],ceramic:[.29,.012,58],sink:[.265,.004,70],knitB:[.26,.004,70],hob:[.12,.004,60],ovenG:[.13,.005,55],cone:[.23,.004,70],screenOff:[.11,.004,60],soil:[.26,.025,55],coffee:[.19,.035,45],leather:[.452,.064,52],knit:[.545,.05,57],amber:[.36,.07,56],lemon:[.815,.138,91],leaf:[.52,.046,116],leafE:[.59,.026,128],leafD:[.835,.04,82],label:[.88,.018,84],bark:[.44,.034,62],metal:[.76,.044,80],steelIn:[.7,.012,75],mirror:[.78,.004,80],art0:[.74,.035,72],art1:[.76,.032,74],art2:[.68,.055,66],mag:[.8,.026,78],tv:[.2,.02,60],outer:[.3,.005,70],weave:[.85,.022,80],bough:[.868,.02,82],reed:[.838,.025,76]};function V2(s,t,e){let n=t*Math.cos(e*Math.PI/180),i=t*Math.sin(e*Math.PI/180),r=(s+.3963377774*n+.2158037573*i)**3,a=(s-.1055613458*n-.0638541728*i)**3,o=(s-.0894841775*n-1.291485548*i)**3;return[4.0767416621*r-3.3077115913*a+.2309699292*o,-1.2684380046*r+2.6097574011*a-.3413193965*o,-.0041960863*r-.7034186147*a+1.707614701*o].map(c=>Math.max(0,+c.toFixed(4)))}var zh=Object.fromEntries(Object.entries(H2).map(([s,t])=>[s,V2(...t)]));var kh={bed:{r:[[.4,.25,4.18,3.13]],name:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",area:10.9,size:"3,78 \xD7 2,88 \u043C"},bath:{r:[[4.26,.25,6.54,1.97]],name:"\u0421\u0430\u043D\u0443\u0437\u0435\u043B",area:3.9,size:"2,28 \xD7 1,72 \u043C"},hall:{r:[[4.22,2.09,6.8,3.14],[5.52,3.13,6.8,3.87]],name:"\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F",area:3.5,size:"2,52 \xD7 1,77 \u043C"},log:{r:[[-.05,3.55,.9,6.47]],name:"\u041B\u043E\u0434\u0436\u0438\u044F",area:2.3,size:"0,80 \xD7 2,90 \u043C"},liv:{r:[[.9,3.22,4.16,6.29]],name:"\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F",area:14.4,size:"4,24 \xD7 3,05 \u043C"},kit:{r:[[4.16,3.22,5.45,6.29],[5.44,4.08,6.38,6.29]],name:"\u041A\u0443\u0445\u043D\u044F",area:14.4,size:"4,24 \xD7 3,05 \u043C"}};function na(s,t){for(let e in kh)for(let n of kh[e].r)if(s>=n[0]&&s<=n[2]&&t>=n[1]&&t<=n[3])return e;return"out"}var Vd=`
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
// \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u0430: x \u043F\u043E\u043F\u0435\u0440\u0451\u043A \u0432\u043E\u043B\u043E\u043A\u043D\u0430, y \u0432\u0434\u043E\u043B\u044C, \u0432 \u043C\u0435\u0442\u0440\u0430\u0445; o \u2014 \u0441\u0434\u0432\u0438\u0433 \u0434\u043E\u0441\u043A\u0438; per \u2014 \u043F\u0435\u0440\u0438\u043E\u0434 \u0442\u0430\u0439\u043B\u0430 \u0432 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0448\u0443\u043C\u0430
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
`,G2=`
float dv(float n){return abs(n)/max(length(vec2(dFdx(n),dFdy(n))),1e-5);}
float vn1(float D,float w,float mm){float a=clamp(w/mm,0.,1.);w=max(w,mm);return (1.-smoothstep(w*.42,w*.5+mm*.75,D))*a;}
`,Tg=`
// \u043D\u0438\u0442\u044C: c \u2014 \u043F\u043E\u043F\u0435\u0440\u0451\u043A (\u22121\u20261), lp \u2014 \u0434\u043E\u043B\u044F \u0434\u043B\u0438\u043D\u044B \u0442\u0430\u0439\u043B\u0430, sd \u2014 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u0441\u0434\u0432\u0438\u0433, nt \u2014 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432 \u0441\u043A\u0440\u0443\u0442\u043A\u0438 \u043D\u0430 \u0442\u0430\u0439\u043B, pl \u2014 \u043F\u0440\u044F\u0434\u0435\u0439.
// x \u2014 \u0432\u044B\u0441\u043E\u0442\u0430 \u043A\u0440\u0443\u0433\u043B\u043E\u0439 \u043D\u0438\u0442\u0438 \u0441 \u043A\u0430\u043D\u0430\u0432\u043A\u0430\u043C\u0438 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u044F\u0434\u044F\u043C\u0438, y \u2014 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0432\u0434\u043E\u043B\u044C \u0441\u043A\u0440\u0443\u0442\u043A\u0438 (\u22121\u20261), z \u2014 \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u044C \u043F\u0440\u044F\u0434\u0438
vec3 yarn(float c,float lp,float sd,float nt,float pl,int s){float z=sqrt(max(0.,1.-c*c)),th=asin(clamp(c,-.999,.999))*.3183;float u=lp*nt+th+sd,q=(fract(u*pl)-.5)*2.,ply=sqrt(max(0.,1.-q*q*.94));
  float f=.62*ns(vec2((lp*nt+th*1.35)*pl*5.+sd*31.,lp*nt+sd*17.),ivec2(int(nt*pl*5.),int(nt)),s)+.38*ns(vec2((lp*nt+th*1.2)*pl*11.+sd*13.,lp*nt*2.+sd*7.),ivec2(int(nt*pl*11.),int(nt*2.)),s+1);return vec3(z*(.66+.34*ply),f,ply);}
// \u0432\u043E\u0440\u0441: \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0432\u044B\u0431\u0438\u0432\u0448\u0438\u0435\u0441\u044F \u0432\u043E\u043B\u043E\u0441\u043A\u0438, x \u2014 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435
float hairs(vec2 q,ivec2 per,int s,float len,float w){vec2 i=floor(q),f=q-i;float m=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,per);vec2 r=h2(c,s),t=h2(c,s+3),d=f-vec2(g)-r;float a=6.2832*t.x,X=d.x*cos(a)+d.y*sin(a),Y=d.y*cos(a)-d.x*sin(a);Y-=(t.y-.5)*1.5*X*X;m=max(m,(1.-smoothstep(w*.4,w,abs(Y)))*(1.-smoothstep(len*.5,len,abs(X))));}return m;}
// \u043F\u0435\u0442\u043B\u0438 \u0431\u0443\u043A\u043B\u0435: x \u2014 \u0432\u044B\u0441\u043E\u0442\u0430, y \u2014 \u0432\u043E\u043B\u043E\u043A\u043D\u043E, z \u2014 \u0442\u043E\u043D \u043F\u0435\u0442\u043B\u0438
vec3 curl(vec2 q,ivec2 per,int s,float lift){vec2 i=floor(q),f=q-i;vec3 o=vec3(-1.,0.,0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,per);vec2 r=h2(c,s),t=h2(c,s+3);vec2 d=f-vec2(g)-.5-(r-.5)*.9;float a0=6.2832*t.x;d=vec2(d.x*cos(a0)+d.y*sin(a0),d.y*cos(a0)-d.x*sin(a0));d.y*=1.10+.95*r.x*r.x;d.x*=1.-.22*r.x;float L=length(d),R0=.30+.13*t.y,W=.150+.035*r.y,cc=(L-R0)/W;if(abs(cc)<1.){float an=atan(d.y,d.x)*.15915;vec3 w=yarn(cc,an+.5,r.x*9.,6.,2.,s+7);float h=w.x*.55+.34*sin(6.2832*an+t.y*20.)+lift+.22*(r.y-.5);if(h>o.x)o=vec3(h,w.y,r.x-.5+.5*(w.z-.8));}}return o;}
`,W2=`
// \u043B\u0438\u0441\u0442 \u0432 \u043C\u0435\u0442\u0440\u0430\u0445: x \u2014 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0434\u043E \u043A\u0440\u0430\u044F, y \u2014 \u0434\u043E\u043B\u044F \u0434\u043B\u0438\u043D\u044B, z \u2014 \u043E\u0442\u0441\u0442\u0443\u043F \u043E\u0442 \u0436\u0438\u043B\u043A\u0438
vec3 leaf(vec2 o,float an,float L,float w,float bd){float c=cos(an),s=sin(an);vec2 q=vec2(o.x*c+o.y*s,-o.x*s+o.y*c);float u=q.x/L;q.y+=bd*L*u*u;float t=clamp(u,0.,1.);float hw=w*sin(3.1416*pow(t,.78))*(1.-.18*t);float e=max(-q.x,q.x-L);return vec3(max(abs(q.y)-hw,e),u,q.y);}
// \u0432\u0435\u0442\u0432\u044C \u0441 \u043E\u0447\u0435\u0440\u0451\u0434\u043D\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438: x \u2014 \u043A\u0440\u0430\u0439 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0433\u043E \u043B\u0438\u0441\u0442\u0430, y \u2014 \u0434\u043E\u043B\u044F \u0434\u043B\u0438\u043D\u044B, z \u2014 \u0436\u0438\u043B\u043A\u0430, w \u2014 \u0441\u0442\u0435\u0431\u0435\u043B\u044C
vec4 bough(vec2 p,vec2 T,float X,float amp,float n,float ph,float M,float L,int s){vec4 r=vec4(9.);float P=T.y/M;float w=6.2832*n/T.y;
  float sx=X+amp*sin(p.y*w+ph)+amp*.35*sin(p.y*w*2.+ph*1.7);r.w=abs(mod(p.x-sx+T.x*.5,T.x)-T.x*.5);
  int j0=int(floor(p.y/P));for(int d=-4;d<=1;d++){int j=j0+d,jm=((j%int(M))+int(M))%int(M);vec2 a=h2(ivec2(jm,s),s+3),b=h2(ivec2(jm,s+50),s+5);float y=(float(j)+.5+.28*(a.x-.5))*P;float bx=X+amp*sin(y*w+ph)+amp*.35*sin(y*w*2.+ph*1.7);vec2 o=vec2(mod(p.x-bx+T.x*.5,T.x)-T.x*.5,p.y-y);if((jm&1)==1)o.x=-o.x;
    vec3 l=leaf(o,.94+.52*(a.y-.5),L*(.66+.62*b.x),L*(.066+.026*b.y)*(1.25-.5*b.x),.20+.34*(b.y-.5));if(l.x<r.x)r.xyz=l;}return r;}
`,Ag={walnut:[[1.24,2.7],[2048,1024],1,`float lf=p.x/.155;int li=int(floor(lf));float e=(lf-floor(lf))*155.;e=min(e,155.-e);vec2 o=vec2(h1(ivec2(li,3),2)*7.,h1(ivec2(li,4),2)*9.);vec4 w=wood(p,T,o,3,.85);float tl=h1(ivec2(li,5),7)-.5;
   s.c=A*(1.06+.070*tl+.150*w.w-.30*w.x+.055*w.y);float dk=ss(.22,.80,w.w*.8+w.x*.35);s.c=mix(s.c,A*vec3(.70,.655,.625),.42*dk);s.c*=mix(vec3(1.),vec3(1.025,1.,.965),ss(-.2,-.7,w.w));s.c*=1.-.16*ss(.55,.12,e);s.h=-.020*w.x+.012*w.y-.03*ss(.5,.1,e);s.r=.50+.05*w.x-.02*w.w;`],slab:[[1,1],[1024,2048],1,"vec2 q=vec2(p.x*.62,p.y*2.06);vec2 TT=vec2(.62,2.06);vec4 w=wood(q,TT,vec2(3.3,1.7),21,1.5);float e=ss(.13,0.,p.x+.03*ns(vec2(p.y*7.,1.),ivec2(7,9),4));s.c=A*(1.05+.17*w.w-.30*w.x+.055*w.y);s.c=mix(s.c,A*vec3(.66,.61,.58),.42*ss(.2,.8,w.w*.8+w.x*.35));s.c=mix(s.c,A*vec3(1.55,1.58,1.50),e*.55);s.h=-.02*w.x+.012*w.y;s.r=.50+.05*w.x;"],floorWood:[[1.52,3],[2048,2048],1,`float n=8.,x=p.x/T.x*n;int i=int(floor(x));float fx=x-floor(x);float off=fract(float(i)*.618)*1.5;float y=(p.y+off)/1.5;int j=int(floor(y));float fy=y-floor(y);ivec2 id=ivec2(i%8,((j%2)+2)%2);float r=h1(id,2),r2=h1(id,3);vec2 q=vec2(p.x,p.y);vec4 w=wood(q,T,vec2(r*9.,r2*7.),40,.40+.5*r2);
   s.c=A*(.92+.19*r)*(1.04+.13*w.w-.26*w.x+.05*w.y);s.c=mix(s.c,s.c*vec3(1.03,.985,.93),r2);float dx=min(fx,1.-fx)*190.,dy=min(fy,1.-fy)*1500.,d=min(dx,dy);float g=ss(1.6,.5,d);s.c*=1.-.72*g;s.h=-.03*w.x+.014*w.y-.5*ss(2.6,.6,d);s.r=.50+.06*w.x+.2*g;`],deck:[[.96,2],[512,1024],1,"float x=p.x/.12;int i=int(floor(x));float fx=(x-floor(x))*120.;float r=h1(ivec2(i,1),2);vec4 w=wood(p,T,vec2(r*8.,r*5.),60,.5);s.c=A*(.87+.24*r)*(1.03+.16*w.w-.28*w.x+.06*w.y);float d=min(fx,120.-fx),g=ss(3.4,2.,d);s.c*=1.-.9*g;s.h=-.03*w.x-2.*ss(4.,2.,d)+.25*sin(fx*6.2832/7.5)*ss(5.,8.,d);s.r=.62;"],slate:[[1.2,2.4],[1024,2048],1,`vec2 q=p/vec2(.6,1.2);ivec2 id=ivec2(floor(q));vec2 f=(q-floor(q))*vec2(600.,1200.);float r=h1(id,2);vec2 o=vec2(r*7.,h1(id,4)*9.);float a=fb(p*2.5+o,ivec2(99),7,5),b=fb(p*vec2(1.7,9.)+o+a*.7,ivec2(99),9,4);float g=ns(p*430.,ivec2(99999),3);s.c=A*(1.+.05*(r-.5)+.26*a+.16*b+.035*g);float d=min(min(f.x,600.-f.x),min(f.y,1200.-f.y)),gr=ss(1.5,.7,d);
   // \u0442\u043E\u043D\u043A\u0438\u0435 \u043A\u043E\u0441\u044B\u0435 \u043F\u0440\u043E\u0436\u0438\u043B\u043A\u0438: \u0442\u043E\u043B\u0449\u0438\u043D\u0430 \u0432 \u043C\u0438\u043B\u043B\u0438\u043C\u0435\u0442\u0440\u0430\u0445, \u0440\u0432\u0443\u0442\u0441\u044F \u0438 \u0437\u0430\u0442\u0443\u0445\u0430\u044E\u0442, \u0435\u0441\u0442\u044C \u043D\u0435 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u043B\u0438\u0442\u0435
   float mm=1200./RESX;vec2 m=p+o,k=vec2(m.x*.82+m.y*.57,m.y*.82-m.x*.57);vec2 wb=vec2(fb(m*6.,ivec2(199),21,4),fb(m*6.+.5,ivec2(199),22,4)),wc=vec2(fb(m*26.,ivec2(499),23,3),fb(m*26.+.5,ivec2(499),24,3));
   float n1=ns(k*vec2(3.1,.42)+wb*.10+wc*.020,ivec2(99),13),n2=ns(k*vec2(5.2,1.0)+wb*.15+wc*.032+3.7,ivec2(99),14);float ed=ss(3.,7.,d);
   float m1=ss(-.05,.40,fb(m*2.2,ivec2(99),15,3)+.5*(r-.5)),m2=ss(.10,.45,fb(m*3.4+2.,ivec2(99),16,3)+.4*(r-.5)),tv=clamp(.5+fb(m*11.,ivec2(199),17,3),0.,1.);
   float v=vn1(dv(n1)*mm,(.35+1.1*tv*tv)*m1,mm),v2=vn1(dv(n2)*mm,(.30+.5*tv)*m2,mm);s.c=mix(s.c,A*vec3(1.75,1.70,1.62),ed*clamp(v*.50+v2*.30,0.,.6));s.c=mix(s.c,A*.55,gr);s.h=.05*a+.012*g-.5*ss(2.4,.8,d);s.r=.40+.10*b+.4*gr;`],plaster:[[1.6,1.6],[512,512],1,"float a=fb(p*5.,ivec2(8),1,4),b=fb(p*vec2(26.25,10.),ivec2(42,16),5,3);s.c=A*(1.+.022*a+.012*b);s.h=.10*b+.05*a;s.r=.86;"],weave:[[.91,.6],[2048,2048],1.7,`vec2 k=p/T;float n=176.;float y=k.y*n+.95*ns(vec2(k.x*2.,k.y*37.),ivec2(2,37),3)+.16*ns(vec2(k.x*31.,k.y*73.),ivec2(31,73),8);float i=floor(y),f=fract(y)-.5;int r=int(mod(i,n));float a1=h1(ivec2(r,11),2),a2=h1(ivec2(r,12),4),a3=h1(ivec2(r,13),6);
   float a=ns(vec2(k.x*9.,float(r)+.5),ivec2(9,176),5),b=ns(vec2(k.x*41.,float(r)+.5),ivec2(41,176),6),w=.415+.055*a1+.075*a+.03*b;float c=f/w;
   vec3 tw=yarn(c,k.x,a1*7.,100.+floor(a3*4.)*10.,2.,9);float z=sqrt(max(0.,1.-c*c));float fl=ns(vec2(k.x*26.+a1*9.,k.y*1500.),ivec2(26,1500),7),fl2=ns(vec2(k.x*90.+a2*5.,k.y*900.),ivec2(90,900),17);
   float ribbon=step(.58,a2);float hh=mix(tw.x,pow(z,.62)*(.80+.10*fl),ribbon),fi=mix(tw.y,fl+.5*fl2,ribbon),in1=step(abs(c),1.);
   float cx=k.x*48.,ci=floor(cx),cf=(fract(cx)-.5-.34*ns(vec2(k.y*9.,ci+.5),ivec2(9,48),15)-.10*(h1(ivec2(r,int(ci)),19)-.5))/.026;float up=step(.62,h1(ivec2(r,int(ci)),25));float wz=sqrt(max(0.,1.-cf*cf))*step(abs(cf),1.)*(up>.5?1.:.0);
   float shw=ss(3.4,1.,abs(cf))*(up>.5?1.:0.);hh*=1.-.13*shw;
   float tone=1.02+.13*(a1-.5)-.12*ss(.90,1.,a3)+.06*a;vec3 tint=mix(vec3(1.02,1.,.965),vec3(.985,1.,1.02),a3);
   s.c=A*1.06*mix(.78,1.,in1*ss(0.,.42,hh))*mix(vec3(1.),tone*tint*(.80+.27*hh+.085*fi),in1);s.c=mix(s.c,A*.99*(.76+.24*wz),wz>.05?.80:0.);s.c*=1.+.02*fb(k*vec2(4.,3.),ivec2(4,3),21,3);
   float hr=hairs(k*vec2(150.,99.),ivec2(150,99),31,.85,.035);s.c*=1.+.10*hr*in1;float d=min(p.x,T.x-p.x),sm=ss(.0009,.0003,d);s.c*=1.-.16*sm;s.h=.52*hh*in1+.034*fi*in1+.09*wz+.034*hr-.13*sm;s.r=.82+.06*(1.-hh);`],bough:[[1.06,1.28],[2048,2048],1,`vec2 k=p/T;float pa=ns(k*vec2(530.,60.),ivec2(530,60),1),pb=ns(k*vec2(50.,640.),ivec2(50,640),2),pc=ns(k*420.,ivec2(420),3);float pp=.5*pa+.5*pb+.35*pc;s.c=A*(1.+.013*pp+.012*fb(k*3.,ivec2(3),4,3));s.h=.007*pp;s.r=.86;
   vec4 q[6];q[0]=bough(p,T,.30,.060,1.,2.1,26.,.120,70);q[1]=bough(p,T,.84,.066,1.,4.9,26.,.124,80);q[2]=bough(p,T,.05,.070,1.,.4,24.,.130,90);q[3]=bough(p,T,.58,.064,1.,3.6,24.,.134,100);q[4]=bough(p,T,.20,.074,1.,5.3,22.,.142,110);q[5]=bough(p,T,.73,.070,1.,1.5,22.,.146,120);
   for(int i=0;i<6;i++){int ly=i/2;bool fr=ly==2;vec4 l=q[i];float m=ss(.0004,-.0004,l.x),sm=ss(.0012,.0005,l.w);vec3 tn=ly==2?vec3(.812,.790,.748):ly==1?vec3(.900,.886,.860):vec3(.956,.950,.938);s.c*=1.-(ly==2?.050:.028)*ss(.0055,0.,l.x);float sd=l.z>0.?1.:0.;float g=mix(.965,1.035,l.y)*(1.+.030*(sd-.5))*(1.+.02*pp);vec3 lc=A*tn*g;float rib=ss(.00075,.0002,abs(l.z))*ss(1.,.80,l.y)*ss(-.01,.04,l.y);float vn=ss(.10,.0,abs(fract((l.y*.09+abs(l.z)*1.1)/.0068)-.5))*.35;lc=mix(lc,A*(fr?vec3(.915,.895,.86):vec3(.965,.957,.94)),rib*.85+vn*(fr?.30:.18));float ed=ss(.0011,.0002,abs(l.x+.0005));lc=mix(lc,A*(fr?vec3(.90,.878,.84):vec3(.955,.945,.925)),ed*.55*m);
     float st=max(m,sm);vec3 cc=mix(A*tn*.97,lc,m);s.c=mix(s.c,cc,st);s.h=mix(s.h,(fr?.075:.040)+.012*pp-.035*rib,st);s.r=mix(s.r,fr?.60:.72,st);}
   float d=min(mod(p.x,.53),.53-mod(p.x,.53));float sj=ss(.0008,.0003,d);s.c*=1.-.09*sj;s.h-=.05*sj;`],reed:[[.53,.53],[2048,1024],1,`vec2 k=p/T;float n=204.;float x=k.x*n+.55*ns(vec2(k.x*51.,k.y*2.),ivec2(51,2),3)+.10*ns(vec2(k.x*102.,k.y*19.),ivec2(102,19),8);float i=floor(x),f=fract(x)-.5;int r=int(mod(i,n));float a1=h1(ivec2(r,21),2),a2=h1(ivec2(r,22),4);float a=ns(vec2(float(r)+.5,k.y*7.),ivec2(204,7),5),w=.44+.05*a1+.05*a,c=f/w;
   vec3 t=yarn(c,k.y,a1*7.,76.+floor(a2*4.)*8.,2.,9);float in1=step(abs(c),1.),bd=ns(vec2(k.x*17.,.5),ivec2(17,1),12);
   s.c=A*(1.03+.075*bd)*mix(.70,1.,in1*ss(0.,.45,t.x))*mix(1.,(1.+.11*(a1-.5)-.10*ss(.9,1.,a2)+.05*a)*(.83+.24*t.x+.07*t.y),in1);float hr=hairs(k*vec2(90.,90.),ivec2(90),31,.85,.03);s.c*=1.+.08*hr;
   float e=min(p.x,T.x-p.x),sj=ss(.0008,.0003,e);s.c*=1.-.10*sj;s.h=.55*t.x*in1+.03*t.y*in1+.04*hr-.05*sj;s.r=.76+.06*(1.-t.x);`],concrete:[[1.2,1.2],[1024,1024],1,`float a=fb(p*2.5,ivec2(3),1,5),b=fb(p*20.,ivec2(24),5,3),c=fb(p*vec2(5.,15.)+a*.6,ivec2(6,18),9,4);float cl=ss(-.15,.35,fb(p*5.,ivec2(6),11,3));vec2 j=vec2(ns(p*260.,ivec2(312),12),ns(p*260.+.5,ivec2(312),13))*.0011+vec2(ns(p*90.,ivec2(108),14),ns(p*90.+.5,ivec2(108),15))*.0022;
   vec4 w=wo((p+j)*30.,ivec2(36),7,1.),u=wo((p+j)*85.,ivec2(102),8,1.);float r1=mix(.030,.125,pow(fract(w.z*17.3),3.)),r2=mix(.04,.12,fract(u.z*23.7));float p1=ss(r1,r1*.45,w.x)*step(.80-.30*cl,w.z),p2=ss(r2,r2*.4,u.x)*step(.95-.16*cl,u.z);
   s.c=A*(1.+.15*a+.05*b+.07*c)*(1.-.42*p1)*(1.-.24*p2);s.h=.10*b+.05*c-1.1*p1-.45*p2;s.r=.80+.05*c;`],marble:[[2.4,2.4],[2048,2048],1,`vec2 k=p/2.4;float mm=2400./RESX;vec2 wa=vec2(fb(k*3.,ivec2(3),1,5),fb(k*3.+.37,ivec2(3),2,5));vec2 q=k+wa*.050;vec2 d=vec2(q.x+q.y,q.x-q.y);vec2 wb=vec2(fb(k*16.,ivec2(16),6,4),fb(k*16.+.5,ivec2(16),7,4));vec2 wc=vec2(fb(k*48.,ivec2(48),8,3),fb(k*48.+.5,ivec2(48),9,3));
   float cl=fb(k*4.+wa*1.2,ivec2(4),4,5),c2=fb(k*11.+wa*2.,ivec2(11),17,4),cr=ns(k*300.,ivec2(300),18),c3=ns(k*vec2(130.)+wb*2.,ivec2(130),19);
   float n1=ns(d*vec2(4.,1.)+wb*.085+wc*.018,ivec2(4,1),11),n2=ns(d*vec2(5.,2.)+wb*.10+wc*.022+.3,ivec2(5,2),12),n3=ns(d*vec2(13.,4.)+wb*.21+wc*.045,ivec2(13,4),13),n4=ns(d*vec2(-3.,6.)+wb*.15+wc*.032,ivec2(3,6),14),n5=ns(d*vec2(9.,-7.)+wb*.19+wc*.045,ivec2(9,7),16);
   float D1=dv(n1)*mm,D2=dv(n2)*mm,D3=dv(n3)*mm,D4=dv(n4)*mm,D5=dv(n5)*mm;
   float m1=ss(-.22,.30,fb(k*3.+4.1,ivec2(3),21,3)),m2=ss(-.02,.40,fb(k*4.+2.7,ivec2(4),22,3)),m3=ss(-.05,.35,fb(k*6.+6.2,ivec2(6),23,3)),m4=ss(.08,.42,fb(k*5.+1.2,ivec2(5),26,3)),m5=ss(.02,.38,fb(k*7.+3.3,ivec2(7),27,3));float tv=clamp(.5+fb(k*9.,ivec2(9),24,3),0.,1.);
   float w1=(.8+4.2*pow(tv,2.6))*m1,w2=(.6+1.9*tv*tv)*m2,w3=(.45+.75*tv)*m3,w4=(.6+1.7*tv*tv)*m4,w5=(.40+.5*tv)*m5;
   float v1=vn1(D1,w1,mm),v2=vn1(D2,w2,mm),v3=vn1(D3,w3,mm),v4=vn1(D4,w4,mm),v5=vn1(D5,w5,mm);
   float hl=exp(-D1/11.)*m1*.62+exp(-D2/7.)*m2*.34+exp(-D4/8.)*m4*.30;hl*=.72+.9*c2;
   s.c=A*(1.+.42*cl+.30*c2+.075*c3+.055*cr);s.c=mix(s.c,s.c*vec3(1.10,1.,.88),ss(-.1,.5,cl));s.c+=A*vec3(1.05,.92,.76)*max(0.,hl)*.95;
   vec3 iv=vec3(.62,.555,.455),go=vec3(.42,.265,.125);float gm=ss(-.05,.28,fb(k*4.+9.,ivec2(4),25,2));float in1=.80+.55*c2+.16*c3;
   s.c=mix(s.c,mix(iv,go,gm*.35)*in1,clamp(v1*.88,0.,.92));s.c=mix(s.c,mix(iv,go,gm*.85)*in1,v2*.62);s.c=mix(s.c,mix(iv,go,.35+.5*gm),v3*.34);s.c=mix(s.c,go*in1*1.05,v4*.58);s.c=mix(s.c,mix(iv,go,.5),v5*.22);
   s.h=0.;s.r=.15+.03*cl+.05*v1+.012*cr;`],boucle:[[.2,.2],[1536,1536],2,`vec2 k=p/.20;vec2 wa=.010*vec2(ns(k*9.,ivec2(9),40),ns(k*9.,ivec2(9),50));vec3 a=curl((k+wa)*33.,ivec2(33),1,.0),b=curl((k+wa)*39.+.37,ivec2(39),11,.10),c=curl((k-wa)*46.+.71,ivec2(46),21,.16);vec3 m=a;if(b.x>m.x)m=b;if(c.x>m.x)m=c;float h=clamp(m.x*.5+.42,0.,1.1);
   float hr=hairs(k*70.,ivec2(70),31,.9,.05);h=max(h,.80*hr*ss(.2,.6,h+.3));s.c=A*(.78+.46*h)*(1.+.10*m.y+.10*m.z+.05*hr)*(1.+.045*fb(k*3.,ivec2(3),31,3));s.h=1.4*h+.034*m.y;s.r=.95;`],linen:[[.2,.2],[1024,1024],1,"vec2 n=vec2(200.);vec2 k=p/T;vec2 q=k*n;float i=floor(q.x),j=floor(q.y);float sx=ns(vec2(i+.5,k.y*11.),ivec2(int(n.x),11),1),sy=ns(vec2(k.x*11.,j+.5),ivec2(11,int(n.y)),2),hx=h1(ivec2(int(i),1),5),hy=h1(ivec2(int(j),2),5);float up=mod(i+j,2.);float t=up<.5?sx+.9*(hx-.5):sy+.9*(hy-.5);float cr=fb(k*vec2(3.,4.),ivec2(3,4),14,4);s.c=A*(1.+.075*t+.018*cr);s.h=.03*t+.55*cr;s.r=.90;"],fabric:[[.24,.24],[1024,1024],1,"vec2 n=vec2(160.);vec2 k=p/T;vec2 q=k*n;float i=floor(q.x),j=floor(q.y);float sx=ns(vec2(i+.5,k.y*9.),ivec2(int(n.x),9),1),sy=ns(vec2(k.x*9.,j+.5),ivec2(9,int(n.y)),2),hx=h1(ivec2(int(i),1),5),hy=h1(ivec2(int(j),2),5);float up=mod(i+j,4.);float t=up<2.?sx+1.3*(hx-.5):sy+1.3*(hy-.5);s.c=A*(1.+.085*t+.03*fb(k*3.,ivec2(3),14,3));s.h=.04*t+.35*fb(k*4.,ivec2(4),24,3);s.r=.93;"],drapeF:[[.256,.512],[768,1024],1,"vec2 n=vec2(160.,320.);vec2 k=p/T;vec2 q=k*n;float i=floor(q.x),j=floor(q.y);float sx=ns(vec2(i+.5,k.y*9.),ivec2(int(n.x),9),1),sy=ns(vec2(k.x*4.,j+.5),ivec2(4,int(n.y)),2),hx=h1(ivec2(int(i),1),5),hy=h1(ivec2(int(j),2),5);float up=mod(i+j,2.);float t=up<.5?1.2*sx+.8*(hx-.5):1.5*sy+.9*(hy-.5);s.c=A*(1.+.105*t+.02*fb(k*vec2(2.,3.),ivec2(2,3),14,3));s.h=.06*t;s.r=.92;"],knit:[[.192,.192],[1536,1536],1.5,`vec2 k=p/.192;vec2 q=k*vec2(16.,18.);float i=floor(q.x),x=fract(q.x)-.5,sd=x<0.?-1.:1.,ax=abs(x),j=floor(q.y);float h=-1.,fi=0.,tn=0.;
   for(int m=-1;m<=1;m++){float y=q.y-j-float(m);float t=y*.80;if(t<-.02||t>1.12)continue;int rj=int(mod(j+float(m),18.));float rr=h1(ivec2(int(i),rj),3);float cx=.105+.165*ss(-.05,.95,t)-.030*sin(3.1416*t);float c=(ax-cx)/(.232+.014*rr);if(abs(c)>=1.)continue;
    vec3 w=yarn(c*sd,(j+float(m)+t*1.25)/18.,rr*.25+sd*.17,27.,3.,9);float e=ss(-.02,.14,t)*ss(1.12,.86,t);float z=w.x*.62*(.35+.65*e)+.42*sin(3.1416*clamp(t*.92+.06,0.,1.))-.18*t;if(z>h){h=z;fi=w.y;tn=rr-.5+.6*(w.z-.8);}}
   h=clamp(h,-.10,1.2);float hr=hairs(k*60.,ivec2(60),31,.95,.035)*ss(.1,.5,h),fl=ns(k*70.,ivec2(70),6);s.c=A*(.42+.68*ss(-.10,1.05,h))*(1.+.12*fi+.10*tn+.05*fl+.07*hr);s.h=2.4*h+.10*fi+.22*hr;s.r=.95;`],rug:[[.48,.48],[1536,1536],2.3,`vec2 k=p/.48;float n=64.;vec2 q=k*n+.30*vec2(ns(k*32.,ivec2(32),3),ns(k*32.,ivec2(32),4));float h=-1.,fi=0.,tn=0.;float j0=floor(q.y);
   for(int y=-1;y<=1;y++){float j=j0+float(y),of=.5*mod(j,2.);float i0=floor(q.x-of);for(int x=-1;x<=1;x++){ivec2 id=wr(ivec2(int(i0)+x,int(j)),ivec2(64));vec2 r=h2(id,5),r2=h2(id,8);vec2 d=q-vec2(i0+float(x)+of+.5,j+.5)-(r-.5)*.22;float an=.55+(r2.x-.5)*.9;d=vec2(d.x*cos(an)+d.y*sin(an),d.y*cos(an)-d.x*sin(an));float c=d.y/(.40+.05*r.x),l=d.x/(.72+.08*r.y);if(abs(c)>=1.||abs(l)>=1.)continue;
     vec3 w=yarn(c,d.x*.115+.5,r.x*5.,7.,3.,9);float z=mix(w.x,sqrt(1.-c*c)*.92,.55)*sqrt(1.-l*l)*(.85+.3*r2.y);if(z>h){h=z;fi=w.y;tn=r2.y-.5+.35*(w.z-.8);}}}
   float cl=fb(k*4.,ivec2(4),12,3),hr=hairs(k*110.,ivec2(110),31,.9,.05);h=max(h,.0);s.c=A*(.92+.40*h)*(1.+.15*fi+.14*tn+.06*cl+.06*hr);s.h=1.15*h+.055*fi+.10*hr;s.r=.96;`],leather:[[.24,.24],[1024,1024],1,"vec2 k=p/.24;vec2 q=k+.012*vec2(ns(k*24.,ivec2(24),1),ns(k*24.,ivec2(24),2))+.003*vec2(ns(k*90.,ivec2(90),7),ns(k*90.,ivec2(90),8));float e=edge(q*128.,ivec2(128),3,1.),e2=edge(q*44.,ivec2(44),4,1.);float a=fb(k*4.,ivec2(4),6,4),b=ns(k*300.,ivec2(300),9);float pe=ss(.0,.34,e),cr=ss(.0,.10,e2);float g=pe*(.62+.38*cr);s.c=A*(1.+.10*a)*(.80+.22*g)*(1.+.03*b);s.h=.085*g+.006*b;s.r=.50+.16*(1.-g)+.06*a;"],wicker:[[.12,.06],[1024,512],2,`vec2 k=p/T;float n=10.;float y=k.y*n+.07*ns(vec2(k.x*12.,k.y*10.),ivec2(12,10),3),j=floor(y),f=fract(y)-.5;int r=int(mod(j,n));float a=h1(ivec2(r,5),4),g=ns(vec2(k.x*9.,float(r)+.5),ivec2(9,10),5);float ph=k.x*6.+.5*mod(j,2.),wv=cos(6.2832*ph*.5*2.*.5);wv=cos(3.1416*(k.x*12.+mod(j,2.)));float w=.47+.05*g,c=f/w;
   vec3 t=yarn(c,k.x,a*5.,9.,2.,9);float ax=abs(fract(k.x*6.*2.+.5)-.5);float in1=step(abs(c),1.);float fb1=ns(vec2(k.x*24.+a*7.,k.y*210.),ivec2(24,210),11);float h=(t.x*.7+.30*wv)*in1;
   s.c=A*(.98+.42*max(h,0.)+.10*in1)*(1.+.16*(a-.5)+.12*fb1+.08*t.y+.07*g);s.c*=mix(1.,.80,ss(-.3,-1.,wv));s.h=.80*h+.055*fb1;s.r=.60+.12*(1.-t.x);`],metal:[[.4,.4],[512,512],1,"vec2 k=p/.4;float a=ns(k*vec2(256.,3.),ivec2(256,3),1),b=ns(k*vec2(128.,2.),ivec2(128,2),2);s.c=A*(1.+.025*a+.015*b);s.h=0.;s.r=.40+.05*a+.03*b;"],graphite:[[.8,.8],[512,512],1,"vec2 k=p/.8;float g=ns(k*256.,ivec2(256),1),c=fb(k*4.,ivec2(4),3,4);s.c=A*(1.+.05*c+.03*g);s.h=.012*g;s.r=.50+.03*c;"],ceramic:[[.24,.24],[512,512],1,"vec2 k=p/.24;float c=fb(k*6.,ivec2(6),3,4),g=ns(k*220.,ivec2(220),1);float sp=ss(.55,.75,ns(k*110.,ivec2(110),7));s.c=A*(1.+.18*c)*(1.+.5*sp);s.h=.03*c+.012*g;s.r=.36+.08*c;"],ceramicW:[[.24,.24],[512,512],1,"vec2 k=p/.24;float c=fb(k*6.,ivec2(6),3,4);float sp=ss(.56,.72,ns(k*120.,ivec2(120),7));s.c=mix(A*(1.+.05*c),A*vec3(.42,.34,.27),sp*.55);s.h=.03*c;s.r=.40+.06*c;"]},Pg={graphite:["grain",1,.85,.2],fridge:["grain",1.3,.55,.12],black:["grain",1.2,.7,.16],doorW:["grain",1.2,.45,.05],white:["grain",1.3,.4,.04],ceramic:["grain",.9,.7,.16],ceramicW:["grain",.9,.55,.06],sink:["grain",1.2,.6,.14],slate:["grain",.8,.6,.11],concrete:["grain",.7,.8,.12],knitB:["grain",1,.5,.1],metal:["grain",1.6,.1,.02],leather:["grain",.8,.5,.1],walnut:["pore",1,.9,.62],slabM:["pore",1,.9,.55],slab:["pore",1,.7,.55,.62,2.06],floorWood:["pore",.9,.9,.55],deck:["pore",.8,1,.7],weave:["wool",1.3,.35,.34],reed:["wool",1.3,.35,.3],wicker:["wool",1.2,.3,.3],linen:["linen",1,.95,.55],drapeF:["linen",.625,1,.62],fabric:["twill",.6667,1,.62],boucle:["wool",1,.55,.45],knit:["wool",.8,.6,.5],rug:["wool",.7,.6,.5]},Rg={linen:[[.04,.04],[1024,1024],`vec2 k=p/T;vec2 q=k*40.;float i=floor(q.x),j=floor(q.y);
    float sx=ns(vec2(i+.5,k.y*9.),ivec2(40,9),1),sy=ns(vec2(k.x*9.,j+.5),ivec2(9,40),2),ox=.09*ns(vec2(i+.5,k.y*14.),ivec2(40,14),3),oy=.09*ns(vec2(k.x*14.,j+.5),ivec2(14,40),4);
    float ca=(q.x-i-.5-ox)/(.465+.075*sx),cb=(q.y-j-.5-oy)/(.465+.075*sy);vec3 a=yarn(ca,k.y,h1(ivec2(int(i),1),5)*7.,16.,2.,6),b=yarn(cb,k.x,h1(ivec2(int(j),2),5)*7.,16.,2.,8);
    float za=(mod(i,2.)<.5?-1.:1.)*cos(3.1416*(q.y-.5)),zb=(mod(j,2.)<.5?1.:-1.)*cos(3.1416*(q.x-.5));float ha=abs(ca)<1.?a.x*.60+.40*za:-1.,hb=abs(cb)<1.?b.x*.60+.40*zb:-1.;bool w=ha>hb;float h=max(max(ha,hb),-.45);vec3 y=w?a:b;
    float hr=max(hairs(k*26.,ivec2(26),31,.95,.020),hairs(k*17.+.4,ivec2(17),41,.95,.014));h=max(h,.62*hr);
    s.c=vec3(.5+.34*(h-.48)+.15*y.y*step(-.4,h)+.10*(y.z-.85)+.13*hr);s.h=.30*h+.014*y.y;s.r=.5+.06*(.5-h);`],twill:[[.04,.04],[1024,1024],`vec2 k=p/T;vec2 q=k*40.;float i=floor(q.x),j=floor(q.y);
    float sx=ns(vec2(i+.5,k.y*9.),ivec2(40,9),1),sy=ns(vec2(k.x*9.,j+.5),ivec2(9,40),2),ox=.09*ns(vec2(i+.5,k.y*14.),ivec2(40,14),3),oy=.09*ns(vec2(k.x*14.,j+.5),ivec2(14,40),4);
    float ca=(q.x-i-.5-ox)/(.465+.075*sx),cb=(q.y-j-.5-oy)/(.465+.075*sy);vec3 a=yarn(ca,k.y,h1(ivec2(int(i),1),5)*7.,16.,2.,6),b=yarn(cb,k.x,h1(ivec2(int(j),2),5)*7.,16.,2.,8);
    float za=sin(1.5708*(q.y+i)),zb=-sin(1.5708*(q.x+j));float ha=abs(ca)<1.?a.x*.60+.40*za:-1.,hb=abs(cb)<1.?b.x*.60+.40*zb:-1.;bool w=ha>hb;float h=max(max(ha,hb),-.45);vec3 y=w?a:b;
    float hr=max(hairs(k*26.,ivec2(26),31,.95,.020),hairs(k*17.+.4,ivec2(17),41,.95,.014));h=max(h,.62*hr);
    s.c=vec3(.5+.34*(h-.48)+.15*y.y*step(-.4,h)+.10*(y.z-.85)+.13*hr);s.h=.30*h+.014*y.y;s.r=.5+.06*(.5-h);`],wool:[[.05,.05],[1024,1024],"vec2 k=p/T;float a=ns(k*vec2(60.,200.)+.6*ns(k*12.,ivec2(12),3),ivec2(60,200),1),b=ns(k*vec2(220.,70.)+.6*ns(k*12.,ivec2(12),4),ivec2(220,70),2);float hr=max(hairs(k*22.,ivec2(22),31,.98,.022),max(hairs(k*31.+.3,ivec2(31),41,.98,.024),hairs(k*16.+.6,ivec2(16),51,.98,.014)));s.c=vec3(.47+.07*a+.07*b+.20*hr);s.h=.020*a+.020*b+.055*hr;s.r=.5;"],grain:[[.16,.16],[1024,1024],"vec2 k=p/T;float a=ns(k*104.,ivec2(104),1),b=ns(k*236.,ivec2(236),2),c=ns(k*430.,ivec2(430),3);vec4 w=wo(k*150.+.25*vec2(a,b),ivec2(150),4,1.);float bead=1.-ss(.0,.72,w.x);float h=.52*bead+.22*a+.20*b+.12*c;s.h=.050*h;s.c=vec3(.5+.24*(bead-.42)+.13*b+.10*c);s.r=.5-.22*(bead-.42)+.10*c;"],pore:[[.16,.32],[1024,1024],`vec2 k=p/T;float f1=ns(k*vec2(330.,9.),ivec2(330,9),1),f2=ns(k*vec2(150.,5.),ivec2(150,5),2),f3=ns(k*vec2(480.,40.),ivec2(480,40),3);float P=0.;
    for(int L=0;L<2;L++){ivec2 n=L==0?ivec2(118,30):ivec2(176,46);vec2 q=k*vec2(n);q.x+=.35*ns(k*vec2(6.,3.),ivec2(6,3),40+L);vec2 i=floor(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 g=ivec2(x,y),c=wr(ivec2(i)+g,n);vec2 r=h2(c,11+L*7),r2=h2(c,12+L*7);if(r2.x>(L==0?.62:.55))continue;vec2 d=q-(i+vec2(g)+vec2(.2+.6*r.x,.5+.5*(r.y-.5)));float len=.24+.36*r2.y;float t=abs(d.y)/len;if(t<1.){float wd=(L==0?.105:.085)*sqrt(1.-t*t);P=max(P,ss(wd,wd*.35,abs(d.x))*(.45+.55*r.x));}}}
    s.c=vec3(.5-.40*P+.060*f1+.050*f2+.035*f3);s.h=-.055*P+.010*f1+.008*f3;s.r=.5+.22*P+.05*f1;`]},Cg={art2:[[.5,.7],[512,716],"vec2 q=uv;float n=fb(q*4.,ivec2(99),1,5);vec3 bg=vec3(.80,.72,.60)*(1.+.05*n);float sun=length((q-vec2(.60,.70))*vec2(.72,1.));bg=mix(bg,vec3(.60,.27,.12),ss(.150,.146,sun));for(int i=0;i<5;i++){float f=float(i);float y=.52-.115*f+.055*sin(q.x*(3.1+f*.7)+f*1.9)+.035*ns(vec2(q.x*2.6+f*3.,f),ivec2(99),5);vec3 c=mix(vec3(.62,.45,.29),vec3(.075,.062,.052),pow(f/4.,.75));float m=ss(y+.0025,y-.0025,q.y);float sh=.86+.22*ss(0.,.22,y-q.y);bg=mix(bg,c*sh*(1.+.12*fb(q*vec2(5.,16.)+f,ivec2(99),9,4)),m);}s.c=bg*(1.+.05*ns(q*330.,ivec2(999),3));"],art0:[[1,1.3],[256,340],"vec2 q=(uv-.5)*vec2(1.,1.3);vec3 c=vec3(.78,.70,.58)*(1.+.05*fb(uv*5.,ivec2(99),1,4));float a=length(q-vec2(-.02,.18)),b=length((q-vec2(.05,-.18))*vec2(1.,.82));c=mix(c,vec3(.085,.075,.068),ss(.232,.227,b));c=mix(c,vec3(.52,.25,.12),ss(.176,.171,a));c=mix(c,vec3(.33,.20,.12),ss(.176,.171,a)*ss(.232,.227,b));s.c=c*(1.+.06*ns(uv*200.,ivec2(999),3));"],art1:[[1,1.25],[256,320],"vec2 q=(uv-.5)*vec2(1.,1.25);vec3 c=vec3(.82,.76,.66)*(1.+.04*fb(uv*5.,ivec2(99),1,4));float st=line(q.x+.05*sin(q.y*4.),.008)*step(-.42,q.y)*step(q.y,.34);float lv=0.;for(int i=0;i<7;i++){float t=float(i)/6.;float y=-.24+t*.52;float sd=(i&1)==0?1.:-1.;vec2 o=q-vec2(-.05*sin(y*4.),y);o.x*=sd;float an=.7;o=vec2(o.x*cos(an)+o.y*sin(an),-o.x*sin(an)+o.y*cos(an));float L=.26*(1.-.45*t);float w=.055*(1.-.3*t);float u=o.x/L;float d=abs(o.y)-w*sin(3.1416*clamp(u,0.,1.));lv=max(lv,ss(.004,0.,d)*step(0.,u)*step(u,1.)*(1.-.5*line(o.y,.004)));}c=mix(c,vec3(.16,.13,.095),max(st,lv));s.c=c*(1.+.06*ns(uv*200.,ivec2(999),3));"]},q2="precision highp float;in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Lg(s,t=1,e){let n=new _i(-1,1,1,-1,0,1),i=new Vn,r=new ae(new Hn(2,2));r.frustumCulled=!1,i.add(r);let a=new Uint8Array(256*256*4);{let g=20260;for(let p=0;p<a.length;p+=4){let _=()=>(g=g*48271%2147483647)/2147483647,x=_()*6.2832;a[p]=_()*256,a[p+1]=_()*256,a[p+2]=Math.round(127.5+127.5*Math.cos(x)),a[p+3]=Math.round(127.5+127.5*Math.sin(x))}}let o=new xn(a,256,256);o.needsUpdate=!0;let c={},l=Math.min(8,s.capabilities.getMaxAnisotropy()),h=(g,p,_)=>new Me(g,p,{depthBuffer:!1,wrapS:mi,wrapT:mi,..._}),u=[],f=(g,p,_)=>{let x=new Cn({glslVersion:zn,vertexShader:q2,fragmentShader:"precision highp float;precision highp int;in vec2 uv;out vec4 OUT;"+g,uniforms:{...p,RN:{value:o}},depthTest:!1,depthWrite:!1});u.push([x,_])},d="vec3 en(vec3 c){c=clamp(c,0.,1.);return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}";for(let g in Ag){let[p,_,x,y]=Ag[g],R=Math.max(128,_[0]*t|0),M=Math.max(128,_[1]*t|0),E=(zh[g]||[.5,.5,.5]).map(F=>F.toFixed(4)).join(","),C=F=>`${Vd}${g==="bough"?W2:g==="marble"||g==="slate"?G2:/^(weave|reed|boucle|knit|rug|wicker)$/.test(g)?Tg:""}${d}void main(){vec2 T=vec2(${p[0].toFixed(3)},${p[1].toFixed(3)});vec2 p=uv*T;vec3 A=vec3(${E});S s=S(A,0.,.5);${y.replace(/RESX/g,R+".")}${F}}`,w={generateMipmaps:!0,minFilter:Ge,magFilter:_e,anisotropy:l},b=h(R,M,w),I=h(R,M,{type:ii,format:He,minFilter:ve,magFilter:ve}),O=h(R,M,w);f(C("OUT=vec4(en(s.c),1.);"),{},b),f(C("OUT=vec4(s.h,s.r,0.,1.);"),{},I),f(`uniform sampler2D t;uniform vec2 px,mm;void main(){float a=textureLod(t,uv+vec2(px.x,0.),0.).x,b=textureLod(t,uv-vec2(px.x,0.),0.).x,c=textureLod(t,uv+vec2(0.,px.y),0.).x,d=textureLod(t,uv-vec2(0.,px.y),0.).x;vec4 e=textureLod(t,uv,0.);vec3 n=normalize(vec3((b-a)/(2.*mm.x),(d-c)/(2.*mm.y),${(1/x).toFixed(3)}));float s=0.;for(int i=0;i<8;i++){float q=float(i)*.7854;s+=max(0.,textureLod(t,uv+px*3.*vec2(cos(q),sin(q)),0.).x-e.x);}OUT=vec4(n.xy*.5+.5,1./(1.+s*.35/max(mm.x,.12)),e.y);}`,{t:{value:I.texture},px:{value:new q(1/R,1/M)},mm:{value:new q(p[0]*1e3/R,p[1]*1e3/M)}},O),u[u.length-1].push(I),c[g]={map:b.texture,nor:O.texture,size:p}}for(let g in Rg){let[p,_,x]=Rg[g],y=_[0],R=_[1],M=`${Vd}${/linen|twill|wool/.test(g)?Tg:""}void main(){vec2 T=vec2(${p[0].toFixed(3)},${p[1].toFixed(3)});vec2 p=uv*T;S s=S(vec3(.5),0.,.5);${x}OUT=vec4(s.h,s.r,s.c.x,1.);}`,E=h(y,R,{type:ii,format:He,minFilter:ve,magFilter:ve}),C=h(y,R,{generateMipmaps:!0,minFilter:Ge,magFilter:_e,anisotropy:l});f(M,{},E),f("uniform sampler2D t;uniform vec2 px,mm;void main(){float a=textureLod(t,uv+vec2(px.x,0.),0.).x,b=textureLod(t,uv-vec2(px.x,0.),0.).x,c=textureLod(t,uv+vec2(0.,px.y),0.).x,d=textureLod(t,uv-vec2(0.,px.y),0.).x;vec4 e=textureLod(t,uv,0.);vec2 g=vec2((b-a)/(2.*mm.x),(d-c)/(2.*mm.y));OUT=vec4(g/sqrt(1.+dot(g,g))*.5+.5,e.z,e.y);}",{t:{value:E.texture},px:{value:new q(1/y,1/R)},mm:{value:new q(p[0]*1e3/y,p[1]*1e3/R)}},C),u[u.length-1].push(E),c["det_"+g]={map:C.texture,size:p}}for(let g in Cg){let[,p,_]=Cg[g],x=h(p[0],p[1],{wrapS:pn,wrapT:pn,generateMipmaps:!0,minFilter:Ge,anisotropy:l});f(`${Vd}${d}void main(){S s=S(vec3(.5),0.,.5);${_}OUT=vec4(en(s.c),1.);}`,{},x),c[g]={map:x.texture,size:[1,1]}}let m=new Vn,v=r.geometry;for(let[g]of u){let p=new ae(v,g);p.frustumCulled=!1,m.add(p)}return s.compileAsync(m,n).then(async()=>{for(let g=0;g<u.length;g++){let[p,_,x]=u[g];r.material=p,s.setRenderTarget(_),s.render(i,n),s.setRenderTarget(null),x&&x.dispose(),g%4===3&&(e&&e((g+1)/u.length),await new Promise(y=>setTimeout(y,0)))}for(let[g]of u)g.dispose();return c})}var Gd=`
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`,Ig=`
precision highp float;precision highp int;
in vec3 position,normal;in vec2 uv;in vec2 lm;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform float uCut,uGrow;uniform vec3 cameraPosition,uLC;
out vec3 vP;centroid out vec3 vN;out vec2 vU;centroid out vec2 vL;out vec4 vS;
void main(){vec3 p=position*8.4-.5;p.y=min(p.y,uCut);if(uLC.x>0.&&p.y<-.002){p.y=-.002;if(abs(normal.y)>.5)p=vec3(3.,-.002,3.);}if(p.y>0.){float g=1.-clamp(uGrow/2.8,.01,1.);p.y*=1.-g*g;}vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vU=uv;vL=lm;gl_Position=projectionMatrix*viewMatrix*w;vS=gl_Position;}`,Dg=`
precision highp float;precision highp int;precision highp sampler2D;precision highp samplerCube;
#ifndef LB
#define LB 0.
#endif
in vec3 vP;centroid in vec3 vN;in vec2 vU;centroid in vec2 vL;in vec4 vS;out vec4 O;
uniform vec3 cameraPosition,uCol,uLA,uLB,uLL,uLC,uLd,uB0,uB1,uPP,uEm,uGrade;
uniform sampler2D tA,tB,tL,tC,tS,tMap,tNor;uniform vec3 uLS;uniform vec4 uEp,uLk;uniform vec2 uSk;uniform vec2 uSize;uniform samplerCube tEnv;
uniform float uCut,uRough,uMetal,uSpec,uSheen,uNor,uTime,uRefl,uEnvK,uHot;uniform int uMode;
${Gd}
#ifdef MIRROR
uniform sampler2D tMir;uniform mat4 uMirM;uniform float uMirOn;
#endif
vec3 env(vec3 p,vec3 r,float lod){vec3 a=(uB1-p)/r,b=(uB0-p)/r,m=max(a,b);float t=max(.02,min(min(m.x,m.y),m.z));vec3 q=p+r*t-uPP;return textureLod(tEnv,q,lod+LB).rgb;}
// \u043C\u0435\u0442\u0430\u043B\u043B: \u0447\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u0431\u044B \u0432\u043E\u043A\u0440\u0443\u0433 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u043A\u043B\u0435\u0442\u043A\u0438 \u0440\u0430\u0437\u043C\u044B\u0442\u043E\u0433\u043E \u043A\u0443\u0431\u0430, \u043D\u0430 \u0442\u043E\u043D\u043A\u0438\u0445 \u0440\u0443\u0447\u043A\u0430\u0445 \u043D\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0440\u044F\u0431\u0438
vec3 envS(vec3 p,vec3 r,float lod){float s=.62*exp2(max(0.,lod))/128.;vec3 a=normalize(abs(r.y)<.9?cross(r,vec3(0.,1.,0.)):cross(r,vec3(1.,0.,0.))),b=cross(r,a);float k=max(0.,lod-.25);return .25*(env(p,r+s*(a*.92+b*.38),k)+env(p,r+s*(b*.92-a*.38),k)+env(p,r-s*(a*.92+b*.38),k)+env(p,r-s*(b*.92-a*.38),k));}
#ifdef GLASS
uniform sampler2D tGl;uniform mat4 uGlM;uniform vec4 uGlP;uniform float uGlOn,uGlK;
#endif
#ifdef DET
uniform sampler2D tDet;uniform vec4 uDet;
#endif
// \u043D\u0430\u043A\u043B\u043E\u043D \u043D\u043E\u0440\u043C\u0430\u043B\u0438 \u043F\u043E \u043A\u0430\u0440\u0442\u0435: n \u2014 \u0432 \u043E\u0441\u044F\u0445 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0438 uv
vec3 tilt(vec3 N0,vec3 G,vec3 dx,vec3 dy,vec2 ux,vec2 uy,vec2 n){vec3 c1=cross(dy,G),c2=cross(G,dx);vec3 Tn=c1*ux.x+c2*uy.x,Bn=c1*ux.y+c2*uy.y;float im=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-20));return normalize(N0*sqrt(max(.05,1.-dot(n,n)))+Tn*im*n.x+Bn*im*n.y);}
uniform vec4 uCr[4];
// \u043A\u0430\u0440\u0442\u0430 \u0441\u0432\u0435\u0442\u0430: g \u2014 \u043B\u043E\u0433\u0430\u0440\u0438\u0444\u043C \u044F\u0440\u043A\u043E\u0441\u0442\u0438, r \u0438 b \u2014 \u043B\u043E\u0433\u0430\u0440\u0438\u0444\u043C\u044B \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0439 \u043A \u043D\u0435\u0439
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
#ifdef DET
  // \u043C\u0430\u0442\u043E\u0432\u0430\u044F \u0444\u0430\u043A\u0442\u0443\u0440\u0430 \u0438 \u043F\u043E\u0440\u044B: \u043C\u0435\u043B\u043A\u0438\u0439 \u0441\u043B\u043E\u0439, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u0440\u043E\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0432\u0431\u043B\u0438\u0437\u0438 \u0438 \u0441\u0430\u043C \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u044F\u0435\u0442\u0441\u044F \u0432\u0434\u0430\u043B\u0438
  {vec3 dx=dFdx(vP),dy=dFdy(vP);
#ifdef TEX
   vec2 du=vU,ux=dFdx(vU),uy=dFdy(vU);
#else
   vec3 an=abs(G);bool ax=an.x>an.y&&an.x>an.z,ay=!ax&&an.y>an.z;vec2 du=ax?vP.zy:ay?vP.xz:vP.xy,ux=ax?dx.zy:ay?dx.xz:dx.xy,uy=ax?dy.zy:ay?dy.xz:dy.xy;
#endif
   vec4 e=textureGrad(tDet,du*uDet.xy,ux*uDet.xy,uy*uDet.xy);A*=1.+(e.z-.5)*2.*uDet.w;R=clamp(R*(1.+(e.w-.5)*.8),.05,1.);N=tilt(N,G,dx,dy,ux,uy,(e.xy*2.-1.)*uDet.z);}
#endif
  {vec3 e1=dFdx(vN),e2=dFdy(vN);float vr=.35*(dot(e1,e1)+dot(e2,e2));R=sqrt(min(1.,R*R+min(vr,.30)));}
#ifdef MET
  // \u043A\u0440\u043E\u043C\u043A\u0430 \u0442\u043E\u043D\u043A\u043E\u0439 \u0442\u0440\u0443\u0431\u043A\u0438: \u043D\u043E\u0440\u043C\u0430\u043B\u044C \u0443\u0441\u0440\u0435\u0434\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043F\u0438\u043A\u0441\u0435\u043B\u044E, \u043A\u0440\u0430\u0439 \u043D\u0435 \u0440\u0430\u0441\u043F\u0430\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0441\u0442\u0443\u043F\u0435\u043D\u044C\u043A\u0438
  {float w=min(.45,.45*length(fwidth(vN))),nv=dot(N,V);if(nv<w)N=normalize(N+V*(w-nv));}
#endif
  float NV=max(dot(N,V),.03);
#ifdef LMAP
  vec3 E=dl(texture(tA,vL).rgb,uEp.x,uLk.x,uCr[0])*uLA;if(uLB.x>0.)E+=dl(texture(tB,vL).rgb,uEp.y,uLk.y,uCr[1])*uLB;if(uLL.x>0.)E+=dl(texture(tL,vL).rgb,uEp.z,uLk.z,uCr[2])*uLL;if(uLC.x>0.)E+=dl(texture(tC,vL).rgb,uEp.w,uLk.w,uCr[3])*uLC;
  float rel=1.+1.15*(dot(N,uLd)-dot(G,uLd))+.35*(N.y-G.y);E*=clamp(rel,.35,1.75);
  // \u043F\u0440\u044F\u043C\u043E\u0435 \u0441\u043E\u043B\u043D\u0446\u0435: \u043C\u0430\u0441\u043A\u0430 \u0442\u0435\u043D\u0435\u0439 \u0438\u0437 \u0440\u0430\u0441\u0447\u0451\u0442\u0430, \u0444\u0430\u043A\u0442\u0443\u0440\u0430 \u0438 \u0431\u043B\u0438\u043A \u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435
  vec3 SD=vec3(-.8276,.4862,-.2793);vec3 sun=vec3(0.);float sm=0.,gs=max(dot(G,SD),.06);if(uLS.x>0.){sm=uSk.x*(exp(texture(tS,vL).r*uSk.y)-1.);sun=uLS*sm;E+=sun*clamp(dot(N,SD)/gs,0.,1.9);}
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
  vec3 L=envS(vP,rd,lod)*uRefl;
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
#ifdef MIRROR
  {vec4 m=uMirM*vec4(vP,1.);vec3 mc=textureProj(tMir,m).rgb;vec3 pr=env(vP,reflect(-V,G),0.);col=mix(pr,mc,uMirOn)*vec3(.93,.93,.915);col=mix(col,vec3(.075,.073,.070)*lum(uLC)*(.8+.35*vP.y),uLC.x>0.?.85:0.);}
#endif
#ifdef GLASS
  {float f=.04+.96*pow(1.-max(dot(G,V),0.),5.);vec3 rg;if(uGlOn>.5&&abs(dot(G,uGlP.xyz))>.98&&abs(dot(vP,uGlP.xyz)-uGlP.w)<.03){vec4 m=uGlM*vec4(vP,1.);rg=textureProj(tGl,m).rgb;}else rg=env(vP,reflect(-V,G),.6);f*=mix(uGlK,1.,smoothstep(.1,.4,uMetal));float al=clamp(uMetal+f,0.,1.);O=vec4(rg*f*uRefl+uCol*E*uMetal*.6,al);return;}
#endif
  // \u0441\u0440\u0435\u0437 \u0441\u0442\u0435\u043D \u0432 \u043C\u0430\u043A\u0435\u0442\u0435: \u0442\u0451\u043C\u043D\u044B\u0439 \u0433\u0440\u0430\u0444\u0438\u0442, \u0447\u0442\u043E\u0431\u044B \u043F\u043B\u0430\u043D \u0447\u0438\u0442\u0430\u043B\u0441\u044F
  if(G.y>.9&&vP.y>min(uCut,2.75)-.004)col=vec3(.030,.028,.026)*(1.+.42*lum(uLC));
#ifdef SHAFT
  // \u0433\u0440\u0430\u043D\u044C \u0441\u0442\u0435\u043D\u044B \u0432\u043D\u0443\u0442\u0440\u0438 \u0432\u0435\u043D\u0442\u0448\u0430\u0445\u0442\u044B: \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442 \u043D\u0435 \u0432\u0438\u0434\u043D\u0430, \u0432 \u0440\u0430\u0437\u0440\u0435\u0437\u0435 \u044D\u0442\u043E \u0442\u0435\u043B\u043E \u0441\u0442\u0435\u043D\u044B
  if(uLC.x>0.&&vP.x>5.9&&vP.z>4.08&&vP.z<4.11)col=vec3(.046,.043,.040)*.95*(.12+.42*lum(uLC));
#endif
#ifdef OUTER
  if(uLC.x>0.&&G.y<.5)col=vec3(.046,.043,.040)*(.75+.45*max(0.,dot(G,normalize(vec3(-.5,.35,.6)))))*(.12+.42*lum(uLC));
#endif
  col+=uEm*uHot;
  O=vec4(max(col,0.),1.);
}`,Ug=`
precision highp float;
#ifndef LB
#define LB 0.
#endif
in vec3 vP,vN;in vec2 vU;out vec4 O;uniform float uTime,uHot,uPow;uniform int uMode;uniform vec3 cameraPosition;uniform sampler2D tClock;uniform samplerCube tEnv;uniform vec3 uB0,uB1,uPP;uniform float uRefl;
${Gd}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(p);p=p*2.03+7.1;a*=.5;}return r;}
vec3 fire(vec2 u){vec2 p=vec2((u.x-.5)*3.4,u.y*1.92);float t=uTime;vec3 bg=mix(vec3(.030,.017,.011),vec3(.004,.003,.003),smoothstep(0.,1.1,p.y));float br=step(.06,fract(p.y*4.))*step(.03,fract(p.x*2.+.5*floor(p.y*4.)));bg*=.55+.45*br;
 vec3 c=bg;float heat=0.;for(int i=0;i<3;i++){float f=float(i);vec2 q=p*vec2(1.6+f*.5,1.)+vec2(f*3.7,-t*(1.15+f*.35));float n=fbm(q*2.1+vec2(fbm(q*1.6+t*.25)*1.2,0.));float w=1.05-abs(p.x)*.86;float h=(.95-f*.14)*max(0.,w)*(.75+.35*sin(p.x*4.+f+t*.8)*vn(vec2(t*.7+f,p.x*1.7)));float y=(p.y-.26)/max(h,.05);float fl=smoothstep(0.,.35,n*1.35-y*.95)*smoothstep(-.12,.03,p.y-.24);heat=max(heat,fl*(1.-.22*f));}
 vec3 fc=mix(vec3(.55,.055,.005),vec3(1.7,.55,.07),smoothstep(.15,.75,heat));fc=mix(fc,vec3(2.6,1.7,.75),smoothstep(.72,1.,heat));c=mix(c,fc,smoothstep(.02,.45,heat));c+=vec3(.35,.10,.02)*exp(-length(p-vec2(0.,.35))*1.6)*(.8+.2*sin(t*7.)*vn(vec2(t*3.,1.)));
 for(int i=0;i<3;i++){float f=float(i);vec2 a=p-vec2((f-1.)*.52,.17+.07*mod(f,2.));float an=(f-1.)*.16;a=vec2(a.x*cos(an)+a.y*sin(an),-a.x*sin(an)+a.y*cos(an));float d=length(vec2(max(abs(a.x)-.52,0.),a.y))-.085;float m=smoothstep(.008,-.004,d);float bk=fbm(vec2(a.x*3.,a.y*22.)+f*5.);float em=smoothstep(.45,.8,fbm(a*vec2(7.,13.)+vec2(f,t*.10)))*smoothstep(-.03,.07,a.y+.05);c=mix(c,vec3(.050,.028,.017)*(.4+bk)+vec3(1.4,.30,.03)*em*(.65+.35*sin(t*1.7+f*2.)),m);}
 for(int i=0;i<14;i++){float f=float(i);float k=fract(t*(.10+.05*hash(vec2(f,1.)))+hash(vec2(f,2.)));vec2 s=vec2((hash(vec2(f,3.))-.5)*1.7+.12*sin(t*1.3+f*2.+k*5.),.25+k*1.5);c+=vec3(2.,.7,.12)*smoothstep(.011,0.,length(p-s))*(1.-k);}return c*.55;}
vec3 dunes(vec2 u){vec2 p=vec2(u.x*1.78,u.y);float t=uTime*.02;vec3 c=mix(vec3(.80,.40,.20),vec3(.18,.13,.15),smoothstep(.25,1.,p.y));float s=length(p-vec2(1.18,.50+.01*sin(t)));c=mix(c,vec3(1.35,.72,.32),smoothstep(.115,.112,s));c+=vec3(.55,.22,.07)*exp(-s*3.4);c+=vec3(.20,.10,.06)*fbm(vec2(p.x*1.6+t*1.6,p.y*9.))*smoothstep(.45,.8,p.y);
 for(int i=0;i<6;i++){float f=float(i);float y=.47-.078*f+.05*sin(p.x*(1.5+f*.45)+f*2.3+t*(.6+f*.3))+.018*vn(vec2(p.x*4.+f*9.,f));float m=smoothstep(.002,-.002,p.y-y);vec3 d=mix(vec3(.56,.27,.14),vec3(.026,.020,.020),pow(f/5.,.62));float rim=smoothstep(.05,0.,y-p.y);c=mix(c,d*(1.+rim*.55)*(.92+.16*vn(vec2(p.x*60.,p.y*500.))),m);}return c*.62;}
void main(){vec2 u=vU;vec3 c;if(uMode==0)c=fire(u);else if(uMode==1)c=lin(texture(tClock,u).rgb)*.62;else if(uMode==2)c=dunes(u);else c=vec3(.004);vec2 e=min(u,1.-u);c*=smoothstep(0.,.004,min(e.x,e.y));
 vec3 V=normalize(cameraPosition-vP),N=normalize(vN),r=reflect(-V,N);vec3 a=(uB1-vP)/r,b=(uB0-vP)/r,m=max(a,b);vec3 q=vP+r*min(min(m.x,m.y),m.z)-uPP;float f=.03+.6*pow(1.-max(dot(N,V),0.),5.);O=vec4(c*uHot*uPow+textureLod(tEnv,q,1.5+LB).rgb*f*uRefl,1.);}`,Ng="precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",Fg=`
precision highp float;in vec3 vD;out vec4 O;uniform float uNight,uEve,uStudio,uHot,uTime;uniform vec3 uStA,uStB;${Gd}
float fb4(vec2 q){float r=0.,a=.5;for(int i=0;i<4;i++){r+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return r;}
// \u043C\u044F\u0433\u043A\u0438\u0439 \u043A\u0440\u0430\u0439: \u0433\u043E\u0440\u043E\u0434 \u0447\u0443\u0442\u044C \u043D\u0435 \u0432 \u0444\u043E\u043A\u0443\u0441\u0435, \u043A\u0430\u043A \u043D\u0430 \u0441\u043D\u0438\u043C\u043A\u0435, \u0441\u0434\u0435\u043B\u0430\u043D\u043D\u043E\u043C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B
float sf(float a,float b,float w){return smoothstep(a-w,a+w,b);}
void main(){vec3 d=normalize(vD);float y=d.y,az=atan(d.z,-d.x),dk=max(uNight,uEve);
 // \u043D\u0435\u0431\u043E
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
 // \u0433\u043E\u0440\u043E\u0434: \u043F\u044F\u0442\u044C \u043F\u043B\u0430\u043D\u043E\u0432, \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u0442\u043E\u043D\u0443\u0442 \u0432 \u0434\u044B\u043C\u043A\u0435
 for(int i=0;i<5;i++){float f=float(i)/4.,w=mix(.030,.078,f),e=mix(.0012,.0020,f);float x=az/w+f*31.7,id=floor(x),fx=x-id;vec2 sdx=vec2(id,float(i));float r=hash(sdx),r2=hash(sdx+7.3),r3=hash(sdx+19.1);
  float bw=.42+.52*r2,x0=(1.-bw)*r3,hh=mix(.036,.010,f)+(r*r*r-.12)*mix(.052,.044,f);float roof=hh+step(.62,r3)*step(x0+bw*.30,fx)*step(fx,x0+bw*.62)*mix(.005,.008,f);
  float m=sf(x0,fx,e/w)*(1.-sf(x0+bw,fx,e/w))*(1.-sf(roof,y,e));
  float side=smoothstep(x0+bw*.66,x0+bw*.70,fx);
  vec3 b=mix(vec3(.62,.60,.57),vec3(.50,.45,.40),r2);b*=.80+.36*r;b*=mix(1.12,.70,side);b=mix(b,b*vec3(.95,.52,.40)*mix(1.25,.42,side*.8),uEve);b=mix(b,b*vec3(.030,.029,.034),uNight);
  float nx=floor(mix(9.,14.,f)*bw+2.),ny=mix(330.,150.,f);vec2 g=vec2((fx-x0)/bw*nx,(hh-y)*ny),gi=floor(g),gf=g-gi;float win=sf(.24,gf.x,.10)*(1.-sf(.76,gf.x,.10))*sf(.26,gf.y,.12)*(1.-sf(.78,gf.y,.12));
  float hsh=hash(gi+sdx*3.7),on=step(mix(1.1,.60,max(uNight,uEve*.62)),hsh);vec3 wc=mix(vec3(1.,.60,.27),vec3(1.,.84,.62),hash(gi+id));
  b=mix(b,b*.72,win*(1.-on)*.75);b=mix(hz,b,mix(.24,.80,f));b+=wc*win*on*mix(.0,.62,max(uNight,uEve*.55))*(.25+.75*hash(gi+5.));c=mix(c,b,m);}
 // \u043A\u0440\u043E\u043D\u044B: \u043F\u044F\u0442\u044C \u0440\u044F\u0434\u043E\u0432; \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u0432 \u0434\u044B\u043C\u043A\u0435, \u0431\u043B\u0438\u0436\u043D\u0438\u0435 \u0442\u0435\u043C\u043D\u0435\u0435, \u0432\u0435\u0440\u0445\u0443\u0448\u043A\u0438 \u043B\u043E\u0432\u044F\u0442 \u0441\u0432\u0435\u0442
 for(int i=0;i<5;i++){float f=float(i)/4.,sx=mix(52.,7.5,pow(f,.8)),y0=mix(.006,-.50,f*f*.6+f*.4),am=mix(.013,.090,f);
  float n1=vn(vec2(az*sx,f*9.+2.)),n2=vn(vec2(az*sx*2.3+4.,f*5.+7.)),n3=vn(vec2(az*sx*6.,y*sx*6.)),n4=vn(vec2(az*sx*17.,y*sx*17.));
  float top=y0+am*(n1*1.05+n2*.60+n3*.26+n4*.13-.62),m=1.-sf(top,y,mix(.0016,.0042,f));if(m>0.){
   vec2 tq=vec2(az*sx*1.9,y*sx*2.5);float a=vn(tq+.7*vec2(n2,n3)),b=vn(tq*2.7+4.),b2=vn(tq*7.+9.),b3=vn(tq*18.+2.);float b4=vn(tq*39.+7.);float n=a*.34+b*.26+b2*.19+b3*.13+b4*.08;
   float lit=smoothstep(.24,.82,n+.22*smoothstep(-am*1.2,0.,y-top));float dp=smoothstep(.45,.15,a)*smoothstep(0.,-am,y-top);
   vec3 gd=mix(vec3(.028,.036,.022),vec3(.040,.046,.030),hash(vec2(f,3.))),gl=mix(vec3(.180,.205,.085),vec3(.235,.225,.105),vn(vec2(az*sx*.45,f*3.)));
   vec3 t=mix(gd,gl,lit)*(1.-.55*dp);t=mix(t,mix(vec3(.020,.021,.030),vec3(.150,.098,.072),lit*(.42+.58*pow(s,2.))),uEve);t=mix(t,vec3(.0065,.0070,.0095)*(.5+lit),uNight);
   t=mix(hz*mix(1.,.50,uEve),t,mix(.34,.97,sqrt(f)));
   // \u0444\u043E\u043D\u0430\u0440\u0438 \u0432\u0434\u043E\u043B\u044C \u0434\u043E\u0440\u043E\u0436\u0435\u043A \u0437\u0430\u0436\u0438\u0433\u0430\u044E\u0442\u0441\u044F \u0441 \u0441\u0443\u043C\u0435\u0440\u043A\u0430\u043C\u0438
   if(i>0&&i<4){vec2 lq=vec2(az*mix(30.,12.,f),0.);float li=floor(lq.x),lr=hash(vec2(li,f*7.));vec2 lp=vec2((li+.25+.5*lr)/mix(30.,12.,f),y0-am*(.55+.5*lr));float ld=length((vec2(az,y)-lp)*vec2(cos(y),1.));float lr0=mix(.0030,.0068,f);t+=vec3(1.,.60,.27)*step(.42,lr)*max(uNight,uEve*.55)*(smoothstep(lr0,lr0*.35,ld)*.95+exp(-ld/(lr0*4.5))*.11);}
   c=mix(c,t,m);}}
 vec3 st=mix(uStA,uStB,smoothstep(-.9,.55,y));c=mix(c*1.6,st,uStudio);O=vec4(c*uHot,1.);}`,Wd="precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Og=`precision highp float;precision highp sampler2D;out vec4 O;uniform sampler2D t;uniform vec2 n;const float q[7]=float[7](-5.5,-3.5,-1.5,0.,1.5,3.5,5.5),w[7]=float[7](.40,.72,.96,.5,.96,.72,.40);
void main(){vec2 p=gl_FragCoord.xy;vec3 c=textureLod(t,p/n,0.).rgb,s=c*.25;float k=.25;
 // \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0441\u0430\u043C\u043E\u0433\u043E \u043F\u0438\u043A\u0441\u0435\u043B\u044F \u0442\u043E\u0436\u0435 \u0441\u0442\u0443\u043F\u0435\u043D\u044C\u043A\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0435\u043C \u0441 \u043C\u0435\u0441\u0442\u043D\u044B\u043C \u0441\u0440\u0435\u0434\u043D\u0438\u043C 3\xD73
 vec3 m=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)m+=textureLod(t,(p+vec2(i,j))/n,0.).rgb;m/=9.;vec3 r=abs(m-c)*255.;if(max(r.g,.4*max(r.r,r.b))<1.6)c=m;
 for(int i=0;i<7;i++)for(int j=0;j<7;j++){if(i==3&&j==3)continue;vec3 e=textureLod(t,(p+vec2(q[i],q[j]))/n,0.).rgb,d=abs(e-c)*255.;float v=w[i]*w[j]*(1.-smoothstep(1.3,3.6,d.g))*(1.-smoothstep(3.,8.,max(d.r,d.b)));s+=e*v;k+=v;}
 O=vec4(s/k,1.);}`,Bg="precision highp float;in vec3 position;in vec4 c;uniform vec2 dst;uniform float s,m;flat out ivec2 d;void main(){vec2 o=m<.5?c.zw:c.xy,f=m<.5?c.xy:c.zw;d=ivec2((f-o)*s);gl_Position=vec4((o+position.xy)*s/dst*2.-1.,0.,1.);}",zg="precision highp float;precision highp sampler2D;flat in ivec2 d;out vec4 O;uniform sampler2D a,b,w;uniform vec4 k;uniform float m;void main(){ivec2 p=ivec2(gl_FragCoord.xy)+d;vec4 z=texelFetch(b,p,0);if(m>.5){vec3 q=texelFetch(w,p,0).rgb;float v=min(q.r,min(q.g,q.b))>.9?k.w:clamp(dot(q,k.xyz),0.,1.);z=mix(z,texelFetch(a,p,0),v);}O=z;}",kg=`precision highp float;precision highp int;precision highp sampler2D;out vec4 O;uniform sampler2D t;uniform int s;
void main(){ivec2 p=ivec2(gl_FragCoord.xy),l=p%s,r=min(min(l,s-1-l),ivec2(4));vec3 c=texelFetch(t,p,0).rgb,a=vec3(0.),w=vec3(0.);
 for(int j=-r.y;j<=r.y;j++)for(int i=-r.x;i<=r.x;i++){vec3 v=texelFetch(t,p+ivec2(i,j),0).rgb,d=(v-c)*102.,g=exp(-float(i*i+j*j)*.11-d*d);a+=v*g;w+=g;}O=vec4(a/w,1.);}`,Hg="precision highp float;in vec2 u;out vec4 O;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=texture(t,u).rgb*4.;c+=texture(t,u+px*vec2(-1.,-1.)).rgb+texture(t,u+px*vec2(1.,-1.)).rgb+texture(t,u+px*vec2(-1.,1.)).rgb+texture(t,u+px).rgb;c/=8.;c=min(c,vec3(40.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=1./(1.+l*.06);}O=vec4(c,1.);}",Vg="precision highp float;in vec2 u;out vec4 O;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0);for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a))*((i&1)==0?1.6:1.1);c+=texture(t,u+px*d).rgb;}O=vec4(mix(texture(b,u).rgb,c/8.,k),1.);}",Gg="precision highp float;in vec2 u;out vec4 O;uniform sampler2D t,p;uniform float k,reset;void main(){float s=0.,w=0.;for(int y=0;y<6;y++)for(int x=0;x<6;x++){vec2 q=(vec2(x,y)+.5)/6.;vec3 c=texture(t,q).rgb;float l=log(max(dot(c,vec3(.2126,.7152,.0722)),1e-4));float g=1.4-length(q-.5);s+=l*g;w+=g;}float a=exp(s/w);float o=texture(p,vec2(.5)).r;O=vec4(reset>.5?a:mix(o,a,k),0.,0.,1.);}",Wg=`
precision highp float;in vec2 u;out vec4 O;uniform sampler2D t,b,e;uniform vec2 px;uniform float uKey,uAd,uLo,uHi,uBloom,uVig,uTime,uFade,uSat;uniform vec3 uTint;
vec3 agx(vec3 v){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=M*v;v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
 float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.22));v=l+uSat*(v-l);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(I*v,0.,1.);}
void main(){vec3 c=texture(t,u).rgb;vec3 bl=texture(b,u).rgb;c=mix(c,bl,uBloom);float a=texture(e,vec2(.5)).r;float ex=uKey*pow(clamp(a,uLo,uHi),-uAd);c*=ex*uTint;vec2 q=u-.5;c*=1.-uVig*dot(q,q)*1.5;c=agx(c);
 float n=fract(52.9829189*fract(dot(gl_FragCoord.xy+floor(mod(uTime*24.,64.))*5.588,vec2(.06711056,.00583715))));c+=(n-.5)/200.;O=vec4(c*uFade,1.);}`;var ye=s=>document.querySelector(s),js=s=>[...document.querySelectorAll(s)],Y2={liv:"\u0414\u0438\u0432\u0430\u043D \u0438\u0437 \u0431\u0443\u043A\u043B\u0435 \u0441 \u043E\u0442\u0442\u043E\u043C\u0430\u043D\u043A\u043E\u0439, \u0441\u0442\u043E\u043B\u0438\u043A \u0438\u0437 \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u043C\u0440\u0430\u043C\u043E\u0440\u0430, \u0442\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440 \u0441 \u043A\u0430\u043C\u0438\u043D\u043E\u043C.",kit:"\u0413\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u044B\u0435 \u0444\u0430\u0441\u0430\u0434\u044B, \u043E\u0440\u0435\u0445\u043E\u0432\u044B\u0435 \u0448\u043A\u0430\u0444\u044B, \u043C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0444\u0430\u0440\u0442\u0443\u043A, \u0431\u0430\u0440\u043D\u0430\u044F \u0441\u0442\u043E\u0439\u043A\u0430 \u0438\u0437 \u0441\u043B\u044D\u0431\u0430.",bed:"\u041C\u044F\u0433\u043A\u043E\u0435 \u0438\u0437\u0433\u043E\u043B\u043E\u0432\u044C\u0435, \u043E\u0440\u0435\u0445\u043E\u0432\u044B\u0435 \u0440\u0435\u0439\u043A\u0438, \u0448\u043A\u0430\u0444 \u0441 \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u043C\u0438 \u0441\u0442\u0432\u043E\u0440\u043A\u0430\u043C\u0438 \u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439.",bath:"\u041A\u0440\u0443\u0433\u043B\u043E\u0435 \u0437\u0435\u0440\u043A\u0430\u043B\u043E \u0441 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439, \u0434\u0443\u0448 \u0437\u0430 \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u043C \u0441\u0442\u0435\u043A\u043B\u043E\u043C, \u0441\u0442\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430 \u0432 \u043A\u043E\u043B\u043E\u043D\u043D\u0435.",hall:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E \u0432 \u0440\u043E\u0441\u0442, \u0431\u0430\u043D\u043A\u0435\u0442\u043A\u0430 \u0441 \u043A\u0440\u044E\u0447\u043A\u0430\u043C\u0438, \u043F\u043E\u043B\u043A\u0430 \u0434\u043B\u044F \u043A\u043B\u044E\u0447\u0435\u0439.",log:"\u041A\u0440\u0435\u0441\u043B\u043E, \u0441\u0442\u043E\u043B\u0438\u043A \u0438 \u043E\u043B\u0438\u0432\u0430 \u0443 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0433\u043E \u043E\u0441\u0442\u0435\u043A\u043B\u0435\u043D\u0438\u044F."},Lo={liv:"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F",kit:"\u041A\u0443\u0445\u043D\u044F",bed:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",bath:"\u0421\u0430\u043D\u0443\u0437\u0435\u043B",hall:"\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F",log:"\u041B\u043E\u0434\u0436\u0438\u044F"},Qs=["liv","kit","bed","bath","hall","log"],$2={liv:[2.45,4.75],kit:[4.95,5],bed:[2.1,1.75],bath:[5.35,1.2],hall:[5,2.6],log:[.45,4.75]},qg=s=>s.toFixed(1).replace(".",",");function Xg(s){let{S:t}=s,e={bar:ye("#rooms"),card:ye("#card"),toast:ye("#toast"),tip:ye("#tip"),map:ye("#map"),labels:ye("#labels"),panel:ye("#panel"),help:ye("#help")},n,i;e.bar.innerHTML=Qs.map(M=>`<button type="button" data-r="${M}">${Lo[M]}</button>`).join(""),e.labels.innerHTML=Qs.map(M=>`<button type="button" class="lab" data-l="${M}" tabindex="-1"><b>${Lo[M]}</b>${M==="kit"?"":`<i>${qg(s.ROOMS[M].area)} \u043C\xB2</i>`}</button>`).join(""),ye("#sw").innerHTML=Qs.map(M=>`<div class="row"><span>${Lo[M]}</span>${M==="log"?"<em></em>":`<button type="button" class="sw" role="switch" data-s="${M}" data-k="led" aria-label="${Lo[M]}: \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430"><u></u>\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430</button>`}<button type="button" class="sw" role="switch" data-s="${M}" data-k="main" aria-label="${Lo[M]}: \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0432\u0435\u0442"><u></u>\u0421\u0432\u0435\u0442</button></div>`).join(""),ye(".chips").innerHTML=s.WALLS.map(M=>`<button type="button" class="chip" data-w="${M}"><u></u>${s.WNAME[M]}</button>`).join("");let r=s.ROOMS,a=Qs.filter(M=>M!=="kit").map(M=>`<g data-m="${M}">${(M==="liv"?[[1.205,3.23,5.44,6.28],[5.44,4.09,6.02,6.28],[6.02,5.63,6.37,6.28]]:M==="hall"?[[4.26,2.09,6.78,3.13],[5.52,3.13,6.78,3.86]]:M==="log"?[[.06,3.56,.86,6.46]]:r[M].r).map(E=>`<rect x="${E[0]}" y="${E[1]}" width="${E[2]-E[0]}" height="${E[3]-E[1]}"/>`).join("")}</g>`).join("");e.map.innerHTML=`<svg viewBox="-.1 0 7.17 6.7" aria-hidden="true"><path class="w" d="M0 0H6.97V6.54H0V3.4H0Z"/>${a}<g id="drs"></g><g id="dot"><path d="M0 0L-.62 -1.05A1.22 1.22 0 0 1 .62 -1.05Z"/><circle r=".17"/></g></svg>`,e.map.addEventListener("click",M=>{let E=e.map.querySelector("svg").getBoundingClientRect(),C=(M.clientX-E.left)/E.width*7.17-.1,w=(M.clientY-E.top)/E.height*6.7;s.mapGo(C,w)});let o=ye("#dot"),c=ye("#drs"),l="";document.addEventListener("click",M=>{let E=M.target.closest("button");if(!E){M.target.closest("#panel")||f();return}let C=E.dataset;s.wake(3),C.r?s.goRoom(C.r):C.l?s.setView("walk",C.l):C.light?s.setLight(C.light):C.s?s.toggleSwitch(C.s,C.k):C.tv?s.setTV(+C.tv):C.w?s.setWall(C.w,t.view==="walk"?t.room:null):C.a&&m[C.a](E),!E.closest("#panel")&&C.a!=="panel"&&C.a!=="walls"&&f()});let h={light:"[data-a=panel]",walls:"[data-a=walls]"},u=()=>{for(let M in h)ye(h[M]).setAttribute("aria-expanded",e.panel.classList.contains("on")&&e.panel.dataset.tab===M)},f=()=>{e.panel.classList.remove("on"),u()},d=M=>{let E=e.panel.dataset.tab===M;e.panel.classList.toggle("on",E?void 0:!0),e.panel.dataset.tab=M,e.panel.setAttribute("aria-label",M==="walls"?"\u041E\u0431\u043E\u0438":"\u0421\u0432\u0435\u0442 \u0438 \u044D\u043A\u0440\u0430\u043D"),u()},m={view:()=>s.setView(t.view==="top"?"walk":"top",t.view==="top"?t.room||"liv":null),panel:()=>d("light"),walls:()=>d("walls"),hide:()=>R.hide(),tour:()=>s.toggleTour(),photo:()=>s.photo(),help:()=>{e.help.showModal?e.help.showModal():e.help.setAttribute("open","")},close:()=>e.help.close(),reset:()=>s.reset(),alloff:()=>{let M=Qs.some(E=>s.swOn(E,"main")||s.swOn(E,"led"));for(let E of Qs)for(let C of["main","led"])s.toggleSwitch(E,C,!M)},start:()=>s.setView("walk","liv"),reload:()=>location.reload()};e.help.addEventListener("click",M=>{M.target===e.help&&e.help.close()});let v=ye("#joy"),g=ye("#joy i"),p=null,_=M=>{let E=v.getBoundingClientRect(),C=E.width/2,w=(M.clientX-E.left-C)/(C*.72),b=(M.clientY-E.top-C)/(C*.72),I=Math.hypot(w,b);I>1&&(w/=I,b/=I),s.joy.x=w,s.joy.z=b,g.style.transform=`translate(${w*C*.5}px,${b*C*.5}px)`,s.wake(2)};v.addEventListener("pointerdown",M=>{p=M.pointerId,v.setPointerCapture(p),_(M)}),v.addEventListener("pointermove",M=>{M.pointerId===p&&_(M)});let x=()=>{p=null,s.joy.x=s.joy.z=0,g.style.transform=""};v.addEventListener("pointerup",x),v.addEventListener("pointercancel",x);let y={x:0,y:0,z:0},R={progress(M){ye("#load u").style.transform=`scaleX(${Math.min(1,M)})`,ye("#load span").textContent=Math.round(Math.min(1,M)*100)+" %"},ready(){document.body.classList.add("ready"),setTimeout(()=>{ye("#load").remove(),document.body.classList.add("in")},900),R.sync(),setTimeout(()=>{t.view==="top"&&R.toast(s.coarse?"\u041A\u0440\u0443\u0442\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438":"\u041A\u0440\u0443\u0442\u0438\u0442\u0435 \u043C\u044B\u0448\u044C\u044E. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438",5200)},2600)},fail(M){ye("#load").innerHTML=`<p>${/webgl2|WebGL/i.test(M.message||"")?"\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u0441\u0432\u0435\u0436\u0435\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 Chrome \u0438\u043B\u0438 Safari.":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0443\u0440. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437."}</p><button type="button" data-a="reload">\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C</button>`},sync(){document.body.dataset.view=t.view,document.body.dataset.light=t.light;for(let w of js("[data-light]"))w.tagName==="BUTTON"&&w.setAttribute("aria-pressed",w.dataset.light===t.light);for(let w of js("[data-r]"))w.setAttribute("aria-current",t.view==="walk"&&w.dataset.r===t.room?"true":"false");let M=t.view==="walk"?s.WZ[t.room]:"all",E=M==="all"?new Set(Object.values(t.wall)).size===1?t.wall.liv:"":t.wall[M];ye("#walls h3").textContent=M==="all"?"\u0421\u0442\u0435\u043D\u044B \u0432\u043E \u0432\u0441\u0435\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0435":M?"\u0421\u0442\u0435\u043D\u044B: "+{liv:"\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0438 \u043A\u0443\u0445\u043D\u044F",bed:"\u0441\u043F\u0430\u043B\u044C\u043D\u044F",hall:"\u043F\u0440\u0438\u0445\u043E\u0436\u0430\u044F"}[M]:t.room==="bath"?"\u0421\u0442\u0435\u043D\u044B: \u0437\u0434\u0435\u0441\u044C \u043A\u0435\u0440\u0430\u043C\u043E\u0433\u0440\u0430\u043D\u0438\u0442":"\u0421\u0442\u0435\u043D\u044B: \u0437\u0434\u0435\u0441\u044C \u0431\u0435\u0442\u043E\u043D",ye(".chips").hidden=!M;for(let w of js("[data-w]"))w.setAttribute("aria-pressed",w.dataset.w===E);for(let w of js("[data-s]"))w.setAttribute("aria-checked",s.swOn(w.dataset.s,w.dataset.k));for(let w of js("[data-tv]"))w.setAttribute("aria-pressed",+w.dataset.tv===t.tv);ye("[data-a=tour]").setAttribute("aria-pressed",t.tour),ye("[data-a=tour] span").textContent=t.tour?"\u0421\u0442\u043E\u043F":"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430",ye("[data-a=view] span").textContent=t.view==="top"?"\u0412\u043E\u0439\u0442\u0438":"\u041C\u0430\u043A\u0435\u0442";let C=Qs.some(w=>s.swOn(w,"main")||s.swOn(w,"led"));ye("[data-a=alloff]").textContent=C?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0441\u0451":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0441\u0451",t.view==="top"?e.card.classList.remove("on"):t.room&&e.card.dataset.r!==t.room&&R.room(t.room)},room(M){e.card.dataset.r=M;let E=s.ROOMS[M];e.card.innerHTML=`<h2>${E.name}</h2><p class="n">${qg(E.area)} \u043C\xB2<i>${E.size}</i></p><p>${Y2[M]}</p>`,e.card.classList.add("on"),clearTimeout(i),i=setTimeout(()=>e.card.classList.remove("on"),6500);for(let C of js("[data-r]")){let w=C.dataset.r===M;if(C.setAttribute("aria-current",w),w){let b=e.bar;b.scrollTo({left:C.offsetLeft-b.clientWidth/2+C.offsetWidth/2,behavior:"smooth"})}}},toast(M,E=2400){e.toast.textContent=M,e.toast.classList.add("on"),clearTimeout(n),n=setTimeout(()=>e.toast.classList.remove("on"),E)},tip(M,E,C){e.tip.classList.toggle("on",!!M),M&&(e.tip.textContent=M,e.tip.style.transform=`translate(${E+14}px,${C+16}px)`)},chips(M){for(let E of js("[data-w]"))E.querySelector("u").style.backgroundImage=`url(${M[E.dataset.w]})`},hide(){let M=document.body.classList.toggle("bare"),E=ye("#eye");M&&f(),E.setAttribute("aria-pressed",M),E.setAttribute("aria-label",M?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438":"\u0421\u043F\u0440\u044F\u0442\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438")},frame(M,E,C,w){let b=t.view==="top"&&!w;if(e.labels.classList.toggle("on",b),b)for(let O of e.labels.children){let[F,k]=$2[O.dataset.l],G=M.matrixWorldInverse.elements,V=M.projectionMatrix.elements,Q=.9,W=G[0]*F+G[4]*Q+G[8]*k+G[12],dt=G[1]*F+G[5]*Q+G[9]*k+G[13],gt=G[2]*F+G[6]*Q+G[10]*k+G[14];O.style.transform=`translate(${(W*V[0]/-gt*.5+.5)*E}px,${(.5-dt*V[5]/-gt*.5)*C}px) translate(-50%,-50%)`}else o.setAttribute("transform",`translate(${s.me.x.toFixed(3)} ${s.me.z.toFixed(3)}) rotate(${(-s.me.yaw*180/Math.PI).toFixed(1)})`);let I="";for(let O of Object.values(s.doors))I+=O.cur.toFixed(2);I!==l&&(l=I,c.innerHTML=Object.values(s.doors).map(O=>{let F=O.w,k=O.cur,G=O.ax==="Z"?Math.sin(k)*F:Math.cos(k)*F,V=O.ax==="Z"?Math.cos(k)*F:-Math.sin(k)*F;return`<path d="M${O.x} ${O.z}l${G.toFixed(3)} ${V.toFixed(3)}"/>`}).join(""))}};return addEventListener("keydown",M=>{M.key==="Escape"&&f()}),R}if(new URLSearchParams(location.search).get("dbg")){window.ERR=[];let s=console.error;console.error=(...t)=>{let e=t.map(String).join(" ");ERR.push((e.match(/ERROR:[^\n]*/g)||[e.slice(0,300)]).join(" | ")),s(...t)},addEventListener("error",t=>ERR.push(t.message)),addEventListener("unhandledrejection",t=>ERR.push(String(t.reason)))}var Z2=s=>document.querySelector(s),ie=(s,t,e)=>Math.max(t,Math.min(e,s)),ne=(s,t,e)=>s+(t-s)*e,Hh=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2,Wt=P,ci=new URLSearchParams(location.search),Go=matchMedia("(pointer:coarse)").matches,ps=ci.has("calm")||matchMedia("(prefers-reduced-motion:reduce)").matches,Ke=ci.get("q")==="low"||ci.get("q")==="lite"||Go&&ci.get("q")!=="high",ms={get:s=>{try{return sessionStorage.getItem(s)}catch{return null}},set:(s,t)=>{try{t===null?sessionStorage.removeItem(s):sessionStorage.setItem(s,t)}catch{}}};Ke&&ms.get("kv-run")&&ms.set("kv-lite","1");ms.set("kv-run","1");var hr=ci.get("q")==="lite"||Ke&&!!ms.get("kv-lite"),Yn=Z2("#c"),Ht=new eo({canvas:Yn,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});Ht.toneMapping=ti;Ht.outputColorSpace=si;Ht.autoClear=!0;Ht.setClearColor(0,1);Ht.debug.checkShaderErrors=!!ci.get("dbg");var $i=ii,Si=new Vn,kt=new Pe(50,1,.04,80),et={view:"top",light:"day",sw:{},tv:0,halo:!0,room:null,ready:!1,tour:!1,wall:{liv:"weave",bed:"bough",hall:"reed"}};for(let s of["bed","bath","hall","liv","kit","log"])et.sw[s]={main:null,led:null};var Yg={day:[.85,1,1.24],eve:[.93,1,1.14],night:[.92,1,1.17],top:[1,1,1]},$g={bath:[.92,1,1.17],hall:[.9,1,1.18]},Zg={log:{day:.7,eve:.86,night:.86}},K2={log:.5},qi={},Wo={day:{A:[1,1,1],S:[1,.84,.64],C:1,B:0,L:.35,key:1.34},eve:{A:[.185,.15,.15],S:[.58,.285,.125],C:.3,B:.34,L:.8,key:.62},night:{A:[.0095,.012,.0175],S:[0,0,0],C:.16,B:.17,L:1.1,key:.54}},Rt={wb:new Wt(1,1,1),A:new Wt(1,1,1),Sn:new Wt(1,.84,.64),C:1,key:1,night:0,eve:0,studio:1,top:1,haloK:1},ds=["bed","bath","hall","log","liv","kit","out"],ar={bed:[[.41,0,.26],[3.6,2.75,3.12],[2.25,1.35,1.95]],bath:[[4.27,0,.27],[6.53,2.75,1.96],[5.45,1.45,1.25]],hall:[[4.23,0,2.1],[6.79,2.75,3.27],[5,1.45,2.62]],log:[[.05,0,3.58],[.86,2.75,6.45],[.47,1.45,4.55]],liv:[[1.21,0,3.24],[5.44,2.75,6.27],[2.75,1.35,4.35]],kit:[[1.21,0,3.24],[5.44,2.75,6.27],[5.12,1.78,4.5]]};ar.out=ar.liv;var J2={bed:[[-.85,.25,0],[0,.9,.1]],bath:[[-.2,.7,.5],[0,.8,.4]],hall:[[-.5,.7,.3],[0,.95,0]],log:[[-.9,.3,0],[0,.9,0]],liv:[[-.85,.3,.1],[0,.92,-.1]],kit:[[-.8,.4,0],[0,.92,0]],out:[[-.6,.7,.3],[0,.8,.2]]},Ie={};for(let s of ds)Ie[s]={uLA:{value:new Wt},uLS:{value:new Wt},uLB:{value:new Wt},uLL:{value:new Wt},uLC:{value:new Wt},uLd:{value:new Wt(0,1,0)},uB0:{value:new Wt(...ar[s][0])},uB1:{value:new Wt(...ar[s][1])},uPP:{value:new Wt(...ar[s][2])},tEnv:{value:null},b:0,l:0};var jt={uCr:{value:[new zt,new zt,new zt,new zt]},uTime:{value:0},uRefl:{value:1},uGrow:{value:ps?2.75+1:0},tA:{value:null},tB:{value:null},tL:{value:null},tC:{value:null},tS:{value:null},uEp:{value:new zt},uLk:{value:new zt},uSk:{value:new q},uHotB:{value:0},tGl:{value:null},uGlM:{value:new At},uGlP:{value:new zt},uGlOn:{value:0},uGlK:{value:1}},Oe={};for(let s of["N","S","E","W","wi","in"])Oe[s]={value:2.75+1,to:2.75+1};var Zo=(s,t)=>et.sw[s][t]??(t==="main"?Wo[et.light].B>0:Wo[et.light].L>.2),Jh=(s,t)=>{let e=Wo[et.light];return Zo(s,t)?t==="main"?e.B||.55:e.L>.2?e.L:.8:0};var jh=0;function la(){jh=0,wi=!0,hn(4)}var wi=!0,j2=new Wt;function qo(s){let t=Wo[et.light],e=ps?1:1-Math.exp(-s*3.4),n=!1,i=(c,l,h)=>{let u=h-c[l];Math.abs(u)>5e-4?(c[l]+=u*e,n=!0):c[l]=h};i(Rt.A,"x",t.A[0]),i(Rt.A,"y",t.A[1]),i(Rt.A,"z",t.A[2]),i(Rt.Sn,"x",t.S[0]),i(Rt.Sn,"y",t.S[1]),i(Rt.Sn,"z",t.S[2]),i(Rt,"C",t.C),i(Rt,"key",t.key*(et.view==="walk"&&Zg[et.room]?Zg[et.room][et.light]:1)),i(Rt,"night",et.light==="night"?1:0),i(Rt,"eve",et.light==="eve"?1:0),i(Rt,"top",Yt&&Yt.from!==et.view?ie((kt.position.y-2.7)/2.2,0,1):et.view==="top"?1:0),i(Rt,"haloK",et.halo?1:0);let r=et.view==="top"?Yg.top:$g[et.room]&&et.light==="day"?$g[et.room]:Yg[et.light];i(Rt.wb,"x",r[0]),i(Rt.wb,"y",r[1]),i(Rt.wb,"z",r[2]);for(let c of ds){let l=Ie[c],h=c==="out"?"liv":c;i(l,"b",Jh(h,"main")),i(l,"l",Jh(h,"led"));let u=c==="out"?.5:1;l.uLA.value.copy(Rt.A).multiplyScalar(qi.A*ne(1,.62,Rt.top)),l.uLS.value.copy(Rt.Sn).multiplyScalar(qi.S*ne(1,.62,Rt.top)),l.uLB.value.set(1,1.08,1.2).multiplyScalar(qi.B*l.b*u*(K2[c]||1)),l.uLL.value.set(1.07,1.12,1.17).multiplyScalar(qi.L*l.l*u*(c==="bath"?ne(.45,1,Rt.haloK):1)),l.uLC.value.set(1,1-.14*Rt.eve-.06*Rt.night,1-.3*Rt.eve+.05*Rt.night).multiplyScalar(qi.C*Rt.C*Rt.top);let f=ie(Rt.A.y*1.6,0,1),[d,m]=J2[c];l.uLd.value.set(ne(m[0],d[0],f),ne(m[1],d[1],f),ne(m[2],d[2],f)),Rt.top>.01&&l.uLd.value.lerp(j2.set(-.35,.85,.4),Rt.top*.6)}for(let c of mv){let l=c.userData.r&&Ie[c.userData.r];c.uniforms.uHot.value=c.userData.k==="led"?l?l.l:.5:c.userData.k==="halo"?Ie.bath.l*Rt.haloK:c.userData.k==="bulb"?l?l.b:.5:1}jt.uGlK.value=ne(ne(.24,.4,Rt.eve),1,Rt.night),yn.uniforms.uNight.value=Rt.night,yn.uniforms.uEve.value=Rt.eve,yn.uniforms.uStudio.value=Rt.top,yn.uniforms.uHot.value=ne(ne(1.55,.75,Rt.eve),.3,Rt.night)*ne(1,.62,Rt.top);let a=yn.uniforms.uStA.value,o=yn.uniforms.uStB.value;return a.set(1.02,.9,.75).multiplyScalar(ne(ne(1,.1,Rt.eve),.085,Rt.night)),o.set(1.5,1.38,1.2).multiplyScalar(ne(ne(1,.1,Rt.eve),.085,Rt.night)),n}var Q2={floorWood:[.56,0,.85,.02,1],walnut:[.62,0,.75,.05,1],slab:[.52,0,.9,.03,1],slabM:[.6,0,.8,.04,1],slate:[.6,0,.8,.02,1],deck:[.66,0,.8,.03,1],plaster:[.88,0,.6,0,.8],ceiling:[.95,0,.4,0,0],concrete:[.8,0,.8,0,1],marble:[.14,0,1.15,0,0],graphite:[.68,0,.75,.12,1],fridge:[.56,0,1,.06,0],black:[.62,0,.85,.08,0],metal:[.36,1,1,0,.3],ceramic:[.56,0,.9,.06,1],ceramicW:[.58,0,.85,.05,1],boucle:[.96,0,.35,.75,.75],fabric:[.93,0,.4,.55,.7],linen:[.92,0,.4,.35,.7],knit:[.95,0,.35,.65,.8],drapeF:[.93,0,.4,.45,.8],rug:[.97,0,.3,.55,.6],leather:[.56,0,.9,.12,1],weave:[.88,0,.7,.1,1],bough:[.84,0,.9,0,1],reed:[.76,0,.8,.08,1],leaf:[.52,0,.9,0,0],bark:[.8,0,.6,0,0],amber:[.1,0,1.3,0,0],paper:[.9,0,.5,0,0],wicker:[.62,0,.9,.1,1],white:[.56,0,.8,.03,0],lemon:[.4,0,1,.1,0],doorW:[.64,0,.75,.05,0],dry:[.9,0,.4,.4,0],coffee:[.12,0,1,0,0],sink:[.55,0,.9,.05,0],hob:[.07,0,1.2,0,0],cone:[.7,0,.7,0,0],soil:[.95,0,.3,0,0],steelIn:[.24,1,1,0,0],knitB:[.9,0,.5,.3,0],ovenG:[.06,0,1.2,0,0],screenOff:[.09,0,1.1,0,0],art0:[.85,0,.6,0,0],art1:[.85,0,.6,0,0],art2:[.85,0,.6,0,0],mag:[.45,0,.9,0,0],whisky:[.08,0,1.3,0,0],mark:[.4,0,1,0,0],leafE:[.6,0,.8,.25,0],leafD:[.95,0,.3,.5,0],label:[.86,0,.6,0,0]},Kg={slabM:"walnut",fridge:"metalD",doorW:null},tS={slabM:[2.3,2.6,2.4]},qd={led:[1,.76,.5,5.2],halo:[1,.84,.66,4.4],bulb:[1,.84,.66,13]},mv=[],Jg=new Map;var ri,oa={liv:"liv",kit:"liv",bed:"bed",hall:"hall"},lp=["weave","bough","reed","plaster"],gv={weave:"\u041F\u043B\u0435\u0442\u0435\u043D\u0438\u0435",bough:"\u0412\u0435\u0442\u0432\u0438",reed:"\u041F\u043E\u043B\u043E\u0441\u0430",plaster:"\u041A\u0440\u0430\u0441\u043A\u0430"},eS=s=>oa[s]?et.wall[oa[s]]:"plaster";function vv(s,t){if(!lp.includes(s))return;let e=t?[oa[t]].filter(Boolean):["liv","bed","hall"];if(e.length){for(let n of e)et.wall[n]=s;for(let n of vs)n.userData.mat==="plaster"&&e.includes(oa[n.userData.room])&&(n.material=xv(n.userData));la(),ge.sync(),ge.toast("\u0421\u0442\u0435\u043D\u044B: "+gv[s].toLowerCase())}}function nS(){let e=new Me(132,88,{depthBuffer:!1}),n=new Uint8Array(11616*4),i={},r=new Vn,a=new _i(-1,1,1,-1,0,1);for(let o of lp){let c=ri[o],l={weave:.11,bough:.46,reed:.15,plaster:.5}[o],h=new Cn({glslVersion:zn,vertexShader:Wd,fragmentShader:"precision highp float;in vec2 u;out vec4 O;uniform sampler2D a,n;uniform vec2 k;void main(){vec4 q=texture(n,u*k+.21);vec2 e=q.xy*2.-1.;O=vec4(texture(a,u*k+.21).rgb*q.z*(1.+.55*dot(e,vec2(-.6,.6))),1.);}",uniforms:{a:{value:c.map},n:{value:c.nor},k:{value:new q(l/c.size[0],l*88/132/c.size[1])}},depthTest:!1}),u=new ae(new Hn(2,2),h);u.frustumCulled=!1,r.clear(),r.add(u),Ht.setRenderTarget(e),Ht.render(r,a),Ht.readRenderTargetPixels(e,0,0,132,88,n),Ht.setRenderTarget(null);let f=document.createElement("canvas");f.width=132,f.height=88;let d=f.getContext("2d"),m=d.createImageData(132,88);for(let v=0;v<88;v++)m.data.set(n.subarray((87-v)*132*4,(88-v)*132*4),v*132*4);d.putImageData(m,0,0),i[o]=f.toDataURL("image/png"),h.dispose(),u.geometry.dispose()}return e.dispose(),i}function xv(s){let t=s.mat==="plaster"&&oa[s.room]?{...s,mat:eS(s.room)}:s,e=t.mat==="plaster"&&(t.room==="log"||t.room==="out"),n=[t.mat,t.lm,t.room,t.clip].join("|"),i=Jg.get(n);if(i)return i;let r=Q2[t.mat]||[.6,0,1,0,0],a=Ie[t.room]||Ie.out,o=t.mat in Kg?Kg[t.mat]:t.mat,c=o&&ri[o],l={LB:Ke?"0.":"1."},h={...iS(a),uTime:jt.uTime,uRefl:jt.uRefl,uGrow:jt.uGrow,uCut:Oe[t.clip]||Oe.in,tA:jt.tA,tB:jt.tB,tL:jt.tL,tC:jt.tC,tS:jt.tS,uEp:jt.uEp,uLk:jt.uLk,uCr:jt.uCr,uSk:jt.uSk,uCol:{value:new Wt(...zh[t.mat]||[.5,.5,.5])},uRough:{value:r[0]},uMetal:{value:r[1]},uSpec:{value:r[2]},uSheen:{value:r[3]},uNor:{value:e?2.4:r[4]},uEm:{value:new Wt},uHot:{value:1},uGrade:{value:new Wt(...e?[.7,.655,.585]:tS[t.mat]||[1,1,1])}};r[1]===1&&(l.MET=1),ci.has("nolm")?l.NOLM=1:t.lm&&(l.LMAP=1),c&&(l.TEX=1,h.tMap={value:c.map},h.uSize={value:new q(...c.size)},c.nor&&r[4]>0&&(l.NOR=1,h.tNor={value:c.nor}));let u=Pg[t.mat];if(u&&ri){let m=ri["det_"+u[0]];l.DET=1,h.tDet={value:m.map},h.uDet={value:new zt(u[1]/m.size[0]*(u[4]||1),u[1]/m.size[1]*(u[5]||1),u[2],u[3])}}let f=Dg,d={};if(/^leaf/.test(t.mat)&&(l.LEAF=1),t.mat==="marble"&&t.room==="bath"&&(l.OCC=1),t.mat==="outer"&&(l.OUTER=1),s.mat==="plaster"&&t.room==="kit"&&(l.SHAFT=1),(t.mat==="glass"||t.mat==="smoked")&&(l.GLASS=1,Object.assign(h,{tGl:jt.tGl,uGlM:jt.uGlM,uGlP:jt.uGlP,uGlOn:jt.uGlOn,uGlK:jt.uGlK}),h.uCol.value.set(...t.mat==="glass"?[.5,.55,.53]:[.05,.042,.036]),h.uMetal.value=t.mat==="glass"?.03:.5,d={transparent:!0,depthWrite:!1,blending:To,blendSrc:Ao,blendDst:ks,blendEquation:ui}),qd[t.mat]){let m=qd[t.mat];h.uEm.value.set(m[0],m[1],m[2]).multiplyScalar(m[3]),h.uCol.value.set(.35,.33,.3)}return/^disp/.test(t.mat)&&(l.TEX=1,h.tMap={value:No[t.mat]},h.uSize={value:new q(1,1)},h.uCol.value.setScalar(0),h.uGrade.value.setScalar(0),l.DISP=1,f=f.replace("col+=uEm*uHot;","col+=lin(texture(tMap,vU).rgb)*1.6;")),t.mat==="mark"&&h.uCol.value.set(.34,.33,.31),t.mat==="whisky"&&h.uCol.value.set(.36,.13,.02),t.mat==="mirror"&&(l.MIRROR=1,h.tMir={value:null},h.uMirM={value:new At},h.uMirOn={value:0}),t.mat==="tv"&&(f=Ug,h.uMode=zo.uMode,h.uPow=zo.uPow,h.tClock=zo.tClock),i=new Cn({glslVersion:zn,vertexShader:Ig,fragmentShader:f,defines:l,uniforms:h,side:/leaf|glass|smoked|art|mag|mirror|tv|disp|mark/.test(t.mat)?Bn:ei,...d}),qd[t.mat]&&(i.userData={k:t.mat,r:t.room},mv.push(i)),Jg.set(n,i),i}var iS=({uLA:s,uLS:t,uLB:e,uLL:n,uLC:i,uLd:r,uB0:a,uB1:o,uPP:c,tEnv:l})=>({uLA:s,uLS:t,uLB:e,uLL:n,uLC:i,uLd:r,uB0:a,uB1:o,uPP:c,tEnv:l}),sr=(s,t,e)=>{let n=document.createElement("canvas");n.width=s,n.height=t;let i=n.getContext("2d");e(i,s,t);let r=new ro(n);return r.flipY=!0,r.colorSpace=Qn,r.anisotropy=4,r},No={},zo={uMode:{value:0},uPow:{value:1},tClock:{value:null}},jg=-1,Xd,sS=()=>new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"});function rS(){let s='"JetBrains Mono Variable",monospace',t='"Onest Variable",sans-serif',e=(n,i,r,a,o,c,l="left")=>{n.font=o,n.fillStyle=c,n.textAlign=l,n.textBaseline="middle",n.fillText(i,r,a)};No.dispW=sr(320,110,(n,i,r)=>{n.fillStyle="#050505",n.fillRect(0,0,i,r),e(n,"0:48",22,44,`500 50px ${s}`,"#f3e2c8"),e(n,"\u0425\u043B\u043E\u043F\u043E\u043A 40\xB0",24,88,`400 19px ${t}`,"#a5937b"),n.strokeStyle="#c9824f",n.lineWidth=6,n.beginPath(),n.arc(262,55,32,-1.57,2.6),n.stroke(),n.strokeStyle="#2b2520",n.beginPath(),n.arc(262,55,32,2.6,4.7),n.stroke()}),No.dispO=sr(260,90,(n,i,r)=>{n.fillStyle="#050505",n.fillRect(0,0,i,r),e(n,"180\xB0",i/2,r/2+3,`500 46px ${s}`,"#f0b27a","center")}),No.dispC=sr(200,80,(n,i,r)=>{n.fillStyle="#050505",n.fillRect(0,0,i,r),e(n,"93\xB0",i/2,r/2+2,`500 42px ${s}`,"#f3e2c8","center")}),No.dispI=sr(300,200,(n,i,r)=>{let a=n.createLinearGradient(0,0,0,r);a.addColorStop(0,"#26221e"),a.addColorStop(1,"#0d0c0b"),n.fillStyle=a,n.fillRect(0,0,i,r),e(n,"\u0412\u0445\u043E\u0434\u043D\u0430\u044F \u0434\u0432\u0435\u0440\u044C",20,34,`500 21px ${t}`,"#f1eadf"),e(n,"\u0437\u0430\u043A\u0440\u044B\u0442\u0430",20,62,`400 18px ${t}`,"#a5937b"),n.fillStyle="#c9824f",n.beginPath(),n.roundRect(20,130,122,46,12),n.fill(),e(n,"\u041E\u0442\u043A\u0440\u044B\u0442\u044C",81,154,`500 19px ${t}`,"#1a1512","center"),n.strokeStyle="#5a5047",n.lineWidth=2,n.beginPath(),n.roundRect(158,130,122,46,12),n.stroke(),e(n,"\u041E\u0442\u0432\u0435\u0442\u0438\u0442\u044C",219,154,`500 19px ${t}`,"#f1eadf","center")}),hp()}function hp(){let s=sS();if(s===jg)return;jg=s;let t='"Onest Variable",sans-serif',e=new Date,n=sr(1280,724,(i,r,a)=>{let o=i.createRadialGradient(r*.78,a*.15,40,r*.5,a*.5,r*.8);o.addColorStop(0,"#6b4428"),o.addColorStop(.45,"#2f211a"),o.addColorStop(1,"#100d0b"),i.fillStyle=o,i.fillRect(0,0,r,a),i.textBaseline="alphabetic",i.fillStyle="#f4eadb",i.font=`300 250px ${t}`,i.letterSpacing="-10px",i.fillText(s,84,420),i.letterSpacing="0px",i.font=`400 44px ${t}`,i.fillStyle="#d3b494";let c=e.toLocaleDateString("ru",{weekday:"long",day:"numeric",month:"long"});i.fillText(c[0].toUpperCase()+c.slice(1),98,506)});Xd&&Xd.dispose(),Xd=n,zo.tClock.value=n}var yn=new Cn({glslVersion:zn,vertexShader:Ng,fragmentShader:Fg,side:Qe,depthWrite:!1,uniforms:{uNight:{value:0},uEve:{value:0},uStudio:{value:1},uHot:{value:1},uTime:jt.uTime,uStA:{value:new Wt},uStB:{value:new Wt}}}),ru=new ae(new ki(2,2,2),yn);ru.frustumCulled=!1;ru.renderOrder=5;Si.add(ru);var ur=new ae(new Hn(60,60).rotateX(-Math.PI/2).translate(3.485,-.07,3.27),new Cn({glslVersion:zn,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec3 p;out vec4 O;uniform float k;uniform vec3 c;float bx(vec4 r){vec2 q=abs(p.xz-.5*(r.xy+r.zw))-.5*(r.zw-r.xy);return length(max(q,0.))+min(max(q.x,q.y),0.);}void main(){float d=min(min(bx(vec4(.40,.25,6.78,3.18)),bx(vec4(5.48,3.10,6.78,3.96))),min(min(bx(vec4(1.05,3.10,5.52,6.28)),bx(vec4(5.40,3.90,6.37,6.28))),bx(vec4(.02,3.56,1.15,6.46))));vec2 q2=abs(p.xz-vec2(4.25,2.75))-vec2(3.2,3.0);float d2=length(max(q2,0.))+min(max(q2.x,q2.y),0.);float s=.50*exp(-max(d+.02,0.)*9.)+.34*smoothstep(1.7,-.5,d2);O=vec4(vec3(.05,.036,.026)*s*0.,clamp(s,0.,.9)*k);}",uniforms:{k:{value:1},c:{value:new Wt}},transparent:!0,depthWrite:!1}));ur.renderOrder=6;Si.add(ur);var gs=new ae(new Qr(.105,.125,48).rotateX(-Math.PI/2),new Cn({glslVersion:zn,vertexShader:"precision highp float;in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;out vec4 O;uniform float a;void main(){O=vec4(vec3(1.,.93,.82)*a,a);}",uniforms:{a:{value:0}},transparent:!0,depthWrite:!1,blending:To,blendSrc:Ao,blendDst:ks}));gs.renderOrder=9;gs.visible=!1;Si.add(gs);var ia=async(s,t)=>{let e=window.__A&&window.__A[s];if(e){let c=atob(e.d||e),l=new Uint8Array(c.length);for(let u=0;u<c.length;u++)l[u]=c.charCodeAt(u);let h=new Blob([l]);return e.z&&(h=await new Response(h.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),h}let n=await fetch(s+(window.__V?"?"+window.__V:""));if(!n.ok)throw new Error(s+" "+n.status);if(!t||!n.body)return n.blob();let i=+n.headers.get("content-length")||0,r=n.body.getReader(),a=[],o=0;for(;;){let{done:c,value:l}=await r.read();if(c)break;a.push(l),o+=l.length,t(i?Math.min(1,o/i):.5)}return new Blob(a)},Ye={},Zi={},vs=[],Qg="DecompressionStream"in window,In;function aS(){let s=sr(2048,1382,(t,e,n)=>{t.fillStyle="#e8dfcf",t.fillRect(0,0,e,n);let i=(h,u)=>`${h} ${u}px "Onest Variable",sans-serif`,r="#2b221b";t.save(),t.beginPath(),t.rect(96,104,832,1080),t.clip();let a=t.createLinearGradient(0,104,0,760);a.addColorStop(0,"#b79a78"),a.addColorStop(.55,"#d9c3a2"),a.addColorStop(1,"#ead9bd"),t.fillStyle=a,t.fillRect(96,104,832,1080),t.fillStyle="#b4602f",t.beginPath(),t.arc(560,470,112,0,7),t.fill(),[[640,"#c29a6b",46,.0052,.4],[742,"#a3784c",58,.0043,2.2],[858,"#7c5737",52,.005,4.1],[990,"#4a3324",40,.0061,1.2]].forEach(([h,u,f,d,m])=>{t.fillStyle=u,t.beginPath(),t.moveTo(96,1184);for(let v=96;v<=928;v+=4)t.lineTo(v,h+Math.sin(v*d+m)*f+Math.sin(v*d*2.3+m*2)*f*.28);t.lineTo(928,1184),t.fill()});let o=7,c=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<5200;h++)t.fillStyle=c()<.5?"rgba(255,244,222,.07)":"rgba(40,24,12,.06)",t.fillRect(96+c()*832,104+c()*1080,14+c()*70,1+c()*1.6);t.restore(),t.fillStyle="#7a6a59",t.textBaseline="alphabetic",t.font=i(400,17),t.fillText("\u0414\u044E\u043D\u044B, \u0443\u0442\u0440\u043E. \u0413\u0443\u0430\u0448\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u043D\u0435",96,1222),t.font=i(500,17),t.fillText("46",96,1312),t.fillText("47",1932,1312),t.fillStyle="#9a5a30",t.fillText("\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B",1120,122),t.fillStyle=r,t.letterSpacing="-2.6px",t.font=i(500,84),t.fillText("\u0422\u0451\u043F\u043B\u044B\u0439 \u0433\u0440\u0430\u0444\u0438\u0442",1116,226),t.letterSpacing="0px",t.font=i(400,27),t.fillStyle="#5d4e40",t.fillText("\u041F\u043E\u0447\u0435\u043C\u0443 \u0442\u0451\u043C\u043D\u0430\u044F \u043A\u0443\u0445\u043D\u044F \u043D\u0435 \u0434\u0435\u043B\u0430\u0435\u0442 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u043C\u0435\u043D\u044C\u0448\u0435",1120,280),t.fillRect(1120,324,832,1.5);let l=[["\u0422\u0451\u043C\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442 \u043C\u0435\u043D\u044C\u0448\u0435 \u0441\u0432\u0435\u0442\u0430, \u0447\u0435\u043C \u0431\u0435\u043B\u044B\u0439, \u0438 \u0433\u043B\u0430\u0437 \u0445\u0443\u0436\u0435 \u0432\u0438\u0434\u0438\u0442, \u0433\u0434\u0435 \u043A\u043E\u043D\u0447\u0430\u0435\u0442\u0441\u044F \u0448\u043A\u0430\u0444 \u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441\u0442\u0435\u043D\u0430. \u0413\u0440\u0430\u043D\u0438\u0446\u0430 \u043F\u0440\u043E\u043F\u0430\u0434\u0430\u0435\u0442, \u043A\u0443\u0445\u043D\u044F \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0451\u0442 \u0441\u043F\u043E\u0440\u0438\u0442\u044C \u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u043E\u0439.","\u0423\u0441\u043B\u043E\u0432\u0438\u0439 \u0434\u0432\u0430. \u0420\u044F\u0434\u043E\u043C \u043D\u0443\u0436\u043D\u0430 \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u043D\u0435\u0432\u043D\u043E\u0439 \u0441\u0432\u0435\u0442: \u0441\u0442\u0435\u043D\u0430 \u0441 \u043E\u0431\u043E\u044F\u043C\u0438 \u0438\u043B\u0438 \u0434\u0438\u0432\u0430\u043D. \u0418 \u0443 \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u043E\u0434\u0442\u043E\u043D, \u0438\u043D\u0430\u0447\u0435 \u0433\u0440\u0430\u0444\u0438\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u0443\u0431\u043E\u043C \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u0441\u0438\u043D\u0438\u043C.","\u041E\u0440\u0435\u0445 \u0441\u0442\u0430\u0432\u044F\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0440\u0443\u043A\u0430 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u043C\u0435\u0431\u0435\u043B\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C: \u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0430 \u0431\u0430\u0440\u0430, \u0442\u0443\u043C\u0431\u0430, \u0440\u0443\u0447\u043A\u0430 \u0434\u0432\u0435\u0440\u0438. \u041C\u0430\u0441\u043B\u043E \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u043E\u0440\u044B \u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0438\u0441\u0443\u043D\u043E\u043A. \u0420\u0430\u0437 \u0432 \u0433\u043E\u0434 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u0442\u0438\u0440\u0430\u044E\u0442 \u0442\u0435\u043C \u0436\u0435 \u043C\u0430\u0441\u043B\u043E\u043C, \u0438 \u043C\u0435\u043B\u043A\u0438\u0435 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0443\u0445\u043E\u0434\u044F\u0442."],["\u041B\u0451\u043D \u043C\u043D\u0451\u0442\u0441\u044F, \u0438 \u044D\u0442\u043E \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E. \u0421\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u0448\u0442\u043E\u0440\u0435 \u043B\u043E\u0432\u0438\u0442 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0441\u0432\u0435\u0442 \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043D\u0438\u0442\u044C. \u0413\u043B\u0430\u0434\u0438\u0442\u044C \u0435\u0451 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043D\u0435 \u043D\u0443\u0436\u043D\u043E, \u0445\u0432\u0430\u0442\u0438\u0442 \u043F\u043E\u0432\u0435\u0441\u0438\u0442\u044C \u0442\u043A\u0430\u043D\u044C \u0432\u043B\u0430\u0436\u043D\u043E\u0439.","\u0421\u0432\u0435\u0442 \u0434\u0435\u043B\u044F\u0442 \u043D\u0430 \u0442\u0440\u0438 \u0441\u043B\u043E\u044F. \u0412\u0435\u0440\u0445\u043D\u0438\u0439 \u043D\u0443\u0436\u0435\u043D \u0434\u043B\u044F \u0443\u0431\u043E\u0440\u043A\u0438, \u0441\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u043B\u044F \u0435\u0434\u044B \u0438 \u0447\u0442\u0435\u043D\u0438\u044F, \u043D\u0438\u0436\u043D\u0438\u0439 \u0434\u043B\u044F \u0432\u0435\u0447\u0435\u0440\u0430. \u041B\u0435\u043D\u0442\u044B \u043F\u043E\u0434 \u0431\u0430\u0440\u043E\u043C \u0445\u0432\u0430\u0442\u0430\u0435\u0442, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0439\u0442\u0438 \u0437\u0430 \u0432\u043E\u0434\u043E\u0439 \u0438 \u043D\u0438\u043A\u043E\u0433\u043E \u043D\u0435 \u0440\u0430\u0437\u0431\u0443\u0434\u0438\u0442\u044C.","\u041A\u0430\u043C\u0435\u043D\u044C \u0441 \u0431\u0435\u043B\u043E\u0439 \u043F\u0440\u043E\u0436\u0438\u043B\u043A\u043E\u0439 \u0434\u0435\u0440\u0436\u0438\u0442 \u0432\u0441\u044E \u043A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044E: \u0432 \u043D\u0451\u043C \u0435\u0441\u0442\u044C \u0438 \u0442\u0451\u043C\u043D\u044B\u0439 \u0442\u043E\u043D \u0444\u0430\u0441\u0430\u0434\u043E\u0432, \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0442\u043E\u043D \u0441\u0442\u0435\u043D. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0435\u0433\u043E \u043A\u043B\u0430\u0434\u0443\u0442 \u043E\u0434\u0438\u043D \u0440\u0430\u0437, \u043D\u0430 \u0444\u0430\u0440\u0442\u0443\u043A \u0438 \u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0443, \u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0438\u0433\u0434\u0435 \u043D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u044E\u0442."]];t.fillStyle=r,t.font=i(400,21),l.forEach((h,u)=>{let f=372;for(let d of h){let m="";for(let v of d.split(" ")){let g=m?m+" "+v:v;t.measureText(g).width>392?(t.fillText(m,1120+u*440,f),f+=31,m=v):m=g}t.fillText(m,1120+u*440,f),f+=47}}),a=t.createLinearGradient(944,0,1104,0),a.addColorStop(0,"rgba(60,42,26,0)"),a.addColorStop(.5,"rgba(60,42,26,.34)"),a.addColorStop(1,"rgba(60,42,26,0)"),t.fillStyle=a,t.fillRect(944,0,160,n)});return s.minFilter=Ge,s.generateMipmaps=!0,s}function oS(){let s=sr(1024,1024,t=>{t.fillStyle="#e9dfcd",t.fillRect(0,0,1024,1024);let e="#2b211a",n="#8b4c27",i=(a,o)=>`${a} ${o}px "Onest Variable",sans-serif`,r=(a,o,c,l,h,u=e,f=0)=>{t.font=i(l,h),t.letterSpacing=f+"px",t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.fillText(a,o+f/2,c)};t.save(),t.scale(.8827586206896552,.5818181818181818),t.strokeStyle=e,t.lineWidth=3,t.strokeRect(150,40,860,800),t.lineWidth=9,t.strokeRect(168,58,824,764),r("\u0412\u042B\u0414\u0415\u0420\u0416\u041A\u0410 \u0412 \u0414\u0423\u0411\u0415",580,135,500,44,e,12),r("12",580,385,300,380,n,-12),r("\u043B\u0435\u0442",580,585,400,62,n,2),t.fillStyle=e,t.fillRect(400,660,360,3),r("\u041E\u0414\u041D\u041E\u0421\u041E\u041B\u041E\u0414\u041E\u0412\u042B\u0419",580,710,500,40,e,10),r("0,7 \u043B     43 %",580,770,400,34,e,3),t.restore(),t.save(),t.translate(512,512),t.scale(1.0448979591836736,.8827586206896552),r("\u0434\u0443\u0431 \u0438 \u043C\u043E\u0445",245,190,400,74,e,-1),t.fillStyle=n,t.fillRect(205,262,80,4),r("\u043C\u044B\u043B\u043E \u0434\u043B\u044F \u0440\u0443\u043A",245,330,400,36,e,1),r("300 \u043C\u043B",245,500,400,30,e,1),t.restore()});return s.generateMipmaps=!0,s.minFilter=Ge,s.anisotropy=8,s}var ko={},on={K:["A","S","B","L","C"],at:{}};async function cS(){if(!ko.A)return;let s=ko.A.width,t=s/256,e=JSON.parse(await(await ia("door.json")).text()),n=e.cols*t,i=e.rows*t,r=[...on.K,"W"],a=await Promise.all(r.map(g=>ia(`door_${g}_${s}.webp`))),o=new Float32Array(e.n*12),c=new Float32Array(e.n*16),l=new Uint32Array(e.n*6);e.t.forEach((g,p)=>{for(let _=0;_<4;_++)o.set([_&1,_>>1,0],(p*4+_)*3),c.set([g%e.grid,g/e.grid|0,p%e.cols,p/e.cols|0],(p*4+_)*4);l.set([0,1,2,2,1,3].map(_=>_+p*4),p*6)});let h=new Xt;h.setAttribute("position",new ee(o,3)),h.setAttribute("c",new ee(c,4)),h.setIndex(new ee(l,1));let u=fr(zg,{a:Dn(),b:Dn(),w:Dn(),k:{value:new zt},m:{value:0},s:{value:t},dst:Ko()});u.vertexShader=Bg;let f=new ae(h,u);f.frustumCulled=!1,on.sc=new Vn().add(f),on.M=u,on.r=s;let d=fr(kg,{t:Dn(),s:{value:t}}),m=g=>{g.generateMipmaps=!1,g.minFilter=g.magFilter=ve},v=g=>{let p=new Me(n,i,g==="S"?{format:hs,type:$i,depthBuffer:!1}:{type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2",depthBuffer:!1});return m(p.texture),p};for(let[g,p]of r.entries()){let _=await createImageBitmap(a[g],{premultiplyAlpha:"none",colorSpaceConversion:"none"}),x=new Ee(_);if(x.flipY=!1,m(x),x.needsUpdate=!0,Ht.initTexture(x),_.close(),p==="W"){u.uniforms.w.value=x;continue}let y=v(p),R=v(p);d.uniforms.t.value=x,sa(d,y),x.dispose(),u.uniforms.m.value=0,u.uniforms.b.value=ko[p].texture,u.uniforms.dst.value.set(n,i),Ht.setRenderTarget(R),Ht.render(on.sc,pp),Ht.setRenderTarget(null),on.at[p]={a:y,c:R,k:new zt}}d.dispose(),on.on=!0,hn(3)}var tr=new zt;function _v(){if(!on.on)return!1;["door_hall","door_bed","door_bath","door_bal"].forEach((i,r)=>{let a=Ye[i];tr.setComponent(r,a?ie((a.cur-a.ang)/((a.ang?0:a.open)-a.ang),0,1):0)});let s={A:Rt.A.y,S:Rt.Sn.y*2,B:1,L:.8,C:Rt.top*4},t=on.K.map(i=>{let r=on.at[i].k;return[Math.max(Math.abs(r.x-tr.x),Math.abs(r.y-tr.y),Math.abs(r.z-tr.z),Math.abs(r.w-tr.w)),i]}).filter(i=>i[0]>1e-4).sort((i,r)=>r[0]*(.02+s[r[1]])-i[0]*(.02+s[i[1]]));if(!t.length)return!1;let e=on.M.uniforms,n=Ht.autoClear;Ht.autoClear=!1,e.m.value=1,e.dst.value.set(on.r,on.r),e.k.value.copy(tr);for(let[,i]of t.slice(0,Ke?1:5)){let r=on.at[i];e.a.value=r.a.texture,e.b.value=r.c.texture,Ht.setRenderTarget(ko[i]),Ht.render(on.sc,pp),r.k.copy(tr)}return Ht.setRenderTarget(null),Ht.autoClear=n,t.length<=(Ke?1:5)&&(wi=!0),!0}async function lS(s){let t={},e=(m,v)=>g=>{t[m]=g*v,s(Object.values(t).reduce((p,_)=>p+_,0))},n=hr?2048:Ke?3072:4096,i=window.__LMS||n,r=window.__BASE||"",[a,o,c,...l]=await Promise.all([ia(r+"apt.json"),ia(r+(Qg?"apt.gz":"apt.raw"),e("b",.35)),ia(r+"lm.json"),...["A","B","L","C","S"].map(m=>ia(`${r}${m}_${i}.webp`,e(m,.09)))]);In=JSON.parse(await a.text());let h=Ip(await(Qg?new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))):o).arrayBuffer(),In,In.size),u=JSON.parse(await c.text()),f=ci.has("raw")?null:fr(Og,{t:Dn(),n:Ko()});for(let[m,v]of["A","B","L","C","S"].entries()){let g=await createImageBitmap(l[m],{premultiplyAlpha:"none",colorSpaceConversion:"none"}),p=new Ee(g),_=v==="S",x=g.width,y=M=>{M.generateMipmaps=!Ke,M.minFilter=Ke?_e:Ge,M.anisotropy=Ke?1:4};p.flipY=!1,p.format=_?hs:He,f?(p.generateMipmaps=!1,p.minFilter=_e):y(p),p.needsUpdate=!0,l[m]=null,Ht.initTexture(p),g.close();let R=p;if(f){let M=new Me(x,x,_?{format:hs,type:$i,depthBuffer:!1}:{type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2",depthBuffer:!1});y(M.texture),f.uniforms.t.value=p,f.uniforms.n.value.set(x,x),ko[v]=M,sa(f,M),Ht.setRenderTarget(null),p.dispose(),R=M.texture}jt["t"+v].value=R,qi[v]=u[v].k,_?jt.uSk.value.set(u[v].eps,u[v].K):(jt.uEp.value.setComponent(m,u[v].eps),jt.uLk.value.setComponent(m,u[v].K),jt.uCr.value[m].set(...u[v].c))}f&&f.dispose(),await document.fonts.ready.catch(()=>0),await Promise.race([Promise.all([document.fonts.load('500 20px "JetBrains Mono Variable"',"0"),document.fonts.load('400 20px "Onest Variable"',"\u04160")]),new Promise(m=>setTimeout(m,2500))]).catch(()=>0),rS(),ri=await Lg(Ht,hr?.5:Ke?.75:1,e("t",.15)),ri.label={map:oS(),size:[1,1]},ri.mag={map:aS(),size:[1,1]};let d=m=>{for(let v of[ri[m].map,ri[m].nor])v&&(v.wrapS=v.wrapT=mi)};for(let m in ri)ri[m].nor&&d(m);for(let m of In.hits)if(m.door){let v=m.door,g=new di;g.matrixAutoUpdate=!1,Ye[m.id]={...v,g,cur:v.ang,to:v.ang,id:m.id},Si.add(g)}for(let[m,v]of In.meshes.entries()){if(v.i0=m,v.mat==="concrete"&&v.room==="out"&&v.clip==="in"&&v.g==="s")continue;let g=new Xt,p=(E,C,w,b,I)=>new ee(new E(h,C,w*b),b,I);g.setAttribute("position",p(Uint16Array,v.p,v.vc,3,!0)),g.setAttribute("normal",new Vi(new os(new Int8Array(h,v.n,v.vc*4),4),3,0,!0)),g.setAttribute("uv",p(Float32Array,v.u,v.vc,2)),v.lm?g.setAttribute("lm",p(Uint16Array,v.l,v.vc,2,!0)):g.setAttribute("lm",new ee(new Uint8Array(v.vc*2),2,!0)),g.setIndex(new ee(v.w===4?new Uint32Array(h,v.i,v.ic):new Uint16Array(h,v.i,v.ic),1));let _=new Uint16Array(h,v.p,v.vc*3),x=new Ue,y=new Wt;for(let E=0;E<v.vc;E++)x.expandByPoint(y.set(_[E*3],_[E*3+1],_[E*3+2]).multiplyScalar(8.4/65535).subScalar(.5));g.boundingBox=x,g.boundingSphere=x.getBoundingSphere(new Ne);let R=new ae(g,xv(v));R.matrixAutoUpdate=!1,R.userData=v;let M=Ye[v.g];R.material.transparent&&(R.renderOrder=8),(Zi[v.g]??=[]).push(R),vs.push(R),(M?M.g:Si).add(R)}for(let m of Object.values(Ye))up(m)}var or=new At,yv=new At;function up(s){s.g.matrix.makeTranslation(s.x,0,s.z).multiply(or.makeRotationY(s.cur-s.ang)).multiply(yv.makeTranslation(-s.x,0,-s.z)),s.g.matrixWorldNeedsUpdate=!0}var Qh={},Vh=0,tp=0,Xo=Object.keys(ar).filter(s=>s!=="out"),tv=()=>new Zr(Ke?256:512,{type:$i,generateMipmaps:!0,minFilter:Ge}),Yh;function hS(){Yh=tv();for(let s of Xo){let t=tv(),e=new $r(.05,60,t);e.position.set(...ar[s][2]),e.updateMatrixWorld(!0),Qh[s]={t,c:e},Ie[s].tEnv.value=t.texture}Ie.out.tEnv.value=Qh.liv.t.texture}function ev(s){let t={};for(let e in Oe)t[e]=Oe[e].value,Oe[e].value=s?s[e]:2.75+1;return t}function fp(s){dp(s);let t=ev(),e=jt.uGrow.value,n=Zi.ceil.map(u=>u.visible),i=yn.uniforms.uStudio.value,r=yn.uniforms.uHot.value,a=vs.filter(u=>!u.visible),o=ds.map(u=>Ie[u].uLC.value.clone()),c=ds.map(u=>Ie[u].uLA.value.clone()),l=ds.map(u=>Ie[u].uLS.value.clone());a.forEach(u=>u.visible=!0),Zi.ceil.forEach(u=>u.visible=!0),jt.uGrow.value=2.75+1,ur.visible=gs.visible=!1,yn.uniforms.uStudio.value=0,yn.uniforms.uHot.value=ne(ne(1.55,.75,Rt.eve),.3,Rt.night),ds.forEach(u=>{Ie[u].uLC.value.setScalar(0),Ie[u].uLA.value.copy(Rt.A).multiplyScalar(qi.A),Ie[u].uLS.value.copy(Rt.Sn).multiplyScalar(qi.S)});for(let u of cr)u.mesh&&(u.mesh.material.uniforms.uMirOn.value=0);jt.uGlOn.value=0;let h=Qh[s];h.c.renderTarget=Yh,h.c.update(Ht,Si),[h.t,Yh]=[Yh,h.t],Ie[s].tEnv.value=h.t.texture,s==="liv"&&(Ie.out.tEnv.value=h.t.texture),ds.forEach((u,f)=>{Ie[u].uLC.value.copy(o[f]),Ie[u].uLA.value.copy(c[f]),Ie[u].uLS.value.copy(l[f])}),ev(t),jt.uGrow.value=e,Zi.ceil.forEach((u,f)=>u.visible=n[f]),a.forEach(u=>u.visible=!1),ur.visible=et.view==="top",yn.uniforms.uStudio.value=i,yn.uniforms.uHot.value=r}function nv(s=2){for(let t=0;t<s;t++)for(let e of Xo)fp(e);wi=!1}var cr=[],Wn=new Pe,ep=new Me(8,8,{type:$i,samples:4}),np=new Me(8,8,{type:$i,samples:4}),Yo=!hr,ip=!ci.has("nocrop");function uS(){for(let[i,r,a]of[["mirrorB",.303,1],["mirrorH",3.275,-1]])for(let o of Zi[i]||[]){let c=o.geometry.attributes.position,l=[9,9,-9,-9];for(let h=0;h<c.count;h++){let u=c.getX(h)*8.4-.5,f=c.getY(h)*8.4-.5;l[0]=Math.min(l[0],u),l[1]=Math.min(l[1],f),l[2]=Math.max(l[2],u),l[3]=Math.max(l[3],f)}cr.push({mesh:o,ax:"z",c:r,n:a,b:l})}let s=new Wt,t=new Wt,e=new Wt,n=new Wt;for(let i of[0,1])for(let r of vs)if(/^(glass|smoked)$/.test(r.userData.mat)&&!!Ye[r.userData.g]==!!i&&r.userData.room!=="out"){let a=r.geometry.index.array,o=r.geometry.attributes.position,c=(l,h)=>l.fromBufferAttribute(o,h).multiplyScalar(8.4).subScalar(.5);for(let l=0;l<a.length;l+=3){if(c(s,a[l]),c(t,a[l+1]),c(e,a[l+2]),n.crossVectors(t.clone().sub(s),e.clone().sub(s)),n.length()/2<.06)continue;n.normalize();let u=Math.abs(n.x)>.99?"x":Math.abs(n.z)>.99?"z":0;if(!u)continue;let f=u==="x"?"z":"x",d=[Math.min(s[f],t[f],e[f]),Math.min(s.y,t.y,e.y),Math.max(s[f],t[f],e[f]),Math.max(s.y,t.y,e.y)],m=cr.find(v=>v.glass&&v.ax===u&&Math.abs(v.c-s[u])<.03&&Math.min(v.b[2],d[2])>Math.max(v.b[0],d[0])-(i?.4:.12));m&&!i&&Math.abs(m.c-s[u])<.012&&(m.lo=Math.min(m.lo,s[u]),m.hi=Math.max(m.hi,s[u])),m?m.b=[Math.min(m.b[0],d[0]),Math.min(m.b[1],d[1]),Math.max(m.b[2],d[2]),Math.max(m.b[3],d[3])]:i||cr.push({glass:1,ax:u,c:s[u],lo:s[u],hi:s[u],b:d})}}}var iv=new Hi,fS=new At,dS=new At().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Io=new Ue,sp="",rp=!ci.has("novis");function dp(...s){let t=rp&&In.vis,e=!t||s.some(r=>!t.cells[r]),n=0;e||t.doors.forEach((r,a)=>{let o=Ye[r];o&&o.cur===0&&o.to===0&&(n|=1<<a)});let i=e?"*":s.join()+n;if(i!==sp){sp=i;for(let r of vs){let a=r.userData.i0*2;r.layers.mask=e||s.some(o=>parseInt(t.cells[o].substr(a,2),16)>>n&1)?1:0}}}var Mv=()=>et.view==="walk"&&!Yt||et.free?na(kt.position.x,kt.position.z):"out";function pS(s,t,e,n){let i=s.ax==="z",[r,a,o,c]=s.b,l=.04,h=[[r-l,a-l],[o+l,a-l],[o+l,c+l],[r-l,c+l]].map(([_,x])=>(i?new zt(_,x,s.c,1):new zt(s.c,x,_,1)).applyMatrix4(t)),u=[];for(let _=0;_<4;_++){let x=h[_],y=h[(_+1)%4],R=.02;x.w>R&&u.push(x),x.w>R!=y.w>R&&u.push(x.clone().lerp(y,(R-x.w)/(y.w-x.w)))}if(u.length<3)return null;let f=u.map(_=>_.x/_.w*e),d=u.map(_=>_.y/_.w*n),m=ie(Math.floor(Math.min(...f))-2,0,e),v=ie(Math.ceil(Math.max(...f))+2,0,e),g=ie(Math.floor(Math.min(...d))-2,0,n),p=ie(Math.ceil(Math.max(...d))+2,0,n);return v-m<2||p-g<2?null:[m,g,v-m,p-g]}function sv(s,t,e,n){let i=s.ax==="z",r=i?new At().set(1,0,0,0,0,1,0,0,0,0,-1,2*s.c,0,0,0,1):new At().set(-1,0,0,2*s.c,0,1,0,0,0,0,1,0,0,0,0,1);Wn.projectionMatrix.copy(kt.projectionMatrix),Wn.matrixAutoUpdate=Wn.matrixWorldAutoUpdate=!1;let a=new At().multiplyMatrices(r,kt.matrixWorld).multiply(new At().makeScale(-1,1,1));Wn.matrixWorld.copy(a),Wn.matrixWorldInverse.copy(a).invert(),Wn.position.setFromMatrixPosition(a),Wn.matrix.copy(a);let o=Wn.projectionMatrix,c=new On(i?new Wt(0,0,t):new Wt(t,0,0),-t*(s.c+t*(s.glass?5e-4:.004))).applyMatrix4(Wn.matrixWorldInverse),l=new zt(c.normal.x,c.normal.y,c.normal.z,c.constant),h=new zt((Math.sign(l.x)+o.elements[8])/o.elements[0],(Math.sign(l.y)+o.elements[9])/o.elements[5],-1,(1+o.elements[10])/o.elements[14]);l.multiplyScalar(2/l.dot(h)),n.copy(dS).multiply(o).multiply(Wn.matrixWorldInverse),o.elements[2]=l.x,o.elements[6]=l.y,o.elements[10]=l.z+1,o.elements[14]=l.w;let u=ip?pS(s,n,e.width,e.height):[0,0,e.width,e.height];if(!u)return!1;e.viewport.set(...u);let f=e.width/u[2],d=e.height/u[3],m=f-2*u[0]/e.width*f-1,v=d-2*u[1]/e.height*d-1;for(let g=0;g<16;g+=4)o.elements[g]=o.elements[g]*f+o.elements[g+3]*m,o.elements[g+1]=o.elements[g+1]*d+o.elements[g+3]*v;Wn.projectionMatrixInverse.copy(o).invert();{let g=(s.b[0]+s.b[2])/2,p=s.c+t*.05;dp(Mv(),i?na(g,p):na(p,g))}return gs.visible=!1,Ht.setRenderTarget(e),Ht.render(Si,Wn),Ht.setRenderTarget(null),!0}function mS(){for(let n of cr)n.mesh&&(n.mesh.material.uniforms.uMirOn.value=0);if(jt.uGlOn.value=0,et.view==="top"||Yt)return;iv.setFromProjectionMatrix(fS.multiplyMatrices(kt.projectionMatrix,kt.matrixWorldInverse));let s=null,t=null;for(let n of cr){if(n.glass&&!Yo)continue;let i=n.ax==="z",r=kt.position[n.ax]-n.c,a=n.n||Math.sign(r)||1,o=r*a;if(o<.03||o>5)continue;n.glass&&(n.c=a>0?n.hi:n.lo);let[c,l,h,u]=n.b;if(i?(Io.min.set(c,l,n.c-.02),Io.max.set(h,u,n.c+.02)):(Io.min.set(n.c-.02,l,c),Io.max.set(n.c+.02,u,h)),!iv.intersectsBox(Io))continue;let f=g=>i?ov(g,n.c+a*.06):ov(n.c+a*.06,g);if(!f((c+h)/2)&&!f(c+.05)&&!f(h-.05))continue;let d=kt.position[i?"x":"z"],m=ie(d,c,h)-d,v=(h-c)*(u-l)/(o*o+m*m+.3)*(.35+.65*o/Math.hypot(o,m));n.glass?(!t||v>t.k)&&(t={m:n,n:a,k:v}):(!s||o<s.d)&&(s={m:n,n:a,d:o})}let e=t&&new At;if(t&&!sv(t.m,t.n,np,e)&&(t=null),s){let n=s.m.mesh.material.uniforms;s.m.mesh.visible=!1;let i=sv(s.m,s.n,ep,n.uMirM.value);s.m.mesh.visible=!0,i&&(n.tMir.value=ep.texture,n.uMirOn.value=1)}t&&(jt.uGlM.value.copy(e),jt.tGl.value=np.texture,jt.uGlP.value.set(t.m.ax==="x"?1:0,0,t.m.ax==="z"?1:0,t.m.c),jt.uGlOn.value=1)}var bv=new Vn,pp=new as,mp=new ae(new Hn(2,2));mp.frustumCulled=!1;bv.add(mp);var fr=(s,t)=>new Cn({glslVersion:zn,vertexShader:Wd,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1}),Ko=()=>({value:new q}),Dn=()=>({value:null}),Gh=fr(Hg,{t:Dn(),px:Ko(),first:{value:0}}),Wh=fr(Vg,{t:Dn(),b:Dn(),px:Ko(),k:{value:.55}}),Do=fr(Gg,{t:Dn(),p:Dn(),k:{value:.1},reset:{value:1}}),ap=fr(Wg,{t:Dn(),b:Dn(),e:Dn(),px:Ko(),uKey:{value:.3},uAd:{value:.62},uLo:{value:.03},uHi:{value:3},uBloom:{value:.07},uVig:{value:.22},uTime:jt.uTime,uFade:{value:1},uSat:{value:1.1},uTint:{value:new Wt(1,1,1)}}),gS=ap.uniforms,Fo={k:.3,ad:.62,top:1.5,adTop:.12},sa=(s,t)=>{mp.material=s,Ht.setRenderTarget(t),Ht.render(bv,pp)},nr,ra=[],Ho=[],$h=[0,1].map(()=>new Me(1,1,{type:$i,depthBuffer:!1,minFilter:ve,magFilter:ve})),Oo=0,tu=!0,gp=+ci.get("dpr")||devicePixelRatio||1,op=Math.min(gp,Ke?hr?1.75:2.5:2),rv=Math.min(1,gp),cn=Math.min(gp,hr?1.5:2),Mn=1,ln=1;function $o(){Mn=innerWidth,ln=innerHeight,Ht.setPixelRatio(cn),Ht.setSize(Mn,ln,!1);let s=Math.max(2,Math.floor(Mn*cn)),t=Math.max(2,Math.floor(ln*cn));[nr,...ra,...Ho].forEach(i=>i&&i.dispose()),nr=new Me(s,t,{type:$i,samples:4,depthBuffer:!0,stencilBuffer:!1}),ra=[],Ho=[];let e=s,n=t;for(let i=0;i<6;i++)e=Math.max(2,e>>1),n=Math.max(2,n>>1),ra.push(new Me(e,n,{type:$i,depthBuffer:!1})),i<5&&Ho.push(new Me(e,n,{type:$i,depthBuffer:!1}));ep.setSize(Math.max(2,s*(Ke?.85:1)|0),Math.max(2,t*(Ke?.85:1)|0)),np.setSize(Math.max(2,s*.6|0),Math.max(2,t*.6|0)),kt.aspect=Mn/ln,hn(2)}function eu(s){Ht.info.reset(),mS(),gs.visible=aa>.01,gs.material.uniforms.a.value=aa*.85,dp(Mv()),Ht.setRenderTarget(nr),Ht.render(Si,kt);let t=nr;ra.forEach((n,i)=>{Gh.uniforms.t.value=t.texture,Gh.uniforms.px.value.set(1/t.width,1/t.height),Gh.uniforms.first.value=i?0:1,sa(Gh,n),t=n});for(let n=4;n>=0;n--)Wh.uniforms.t.value=t.texture,Wh.uniforms.b.value=ra[n].texture,Wh.uniforms.px.value.set(1/t.width,1/t.height),sa(Wh,Ho[n]),t=Ho[n];Do.uniforms.t.value=ra[3].texture,Do.uniforms.p.value=$h[Oo].texture,Do.uniforms.k.value=1-Math.exp(-s*2.6),Do.uniforms.reset.value=tu?1:0,Oo^=1,sa(Do,$h[Oo]),tu=!1;let e=ap.uniforms;e.uTint.value.copy(Rt.wb),e.uKey.value=Fo.k*Rt.key*ne(1,Fo.top,Rt.top),e.uAd.value=ne(Fo.ad,Fo.adTop,Rt.top),e.t.value=nr.texture,e.b.value=t.texture,e.e.value=$h[Oo].texture,e.px.value.set(1/nr.width,1/nr.height),sa(ap,null)}var bi=.19,Xn,Ln,Bo,Xi=.08,ha=s=>{let t=s.w;return s.ax==="Z"?[s.x-.05,s.x+.05,Math.min(s.z,s.z+t),Math.max(s.z,s.z+t)]:[Math.min(s.x,s.x+t),Math.max(s.x,s.x+t),s.z-.05,s.z+.05]},Jo=s=>Math.abs(s.cur)<.9&&Math.abs(s.to)<.9;function vS(){return[...In.cols,...Object.values(Ye).filter(Jo).map(ha)]}function xS(s,t){for(let e=0;e<4;e++){let n=!1;for(let i of t){let r=ie(s.x,i[0],i[1]),a=ie(s.z,i[2],i[3]),o=s.x-r,c=s.z-a,l=o*o+c*c;if(!(l>=bi*bi))if(n=!0,l>1e-9){let h=Math.sqrt(l),u=(bi-h)/h;s.x+=o*u,s.z+=c*u}else{let h=[s.x-i[0],i[1]-s.x,s.z-i[2],i[3]-s.z],u=h.indexOf(Math.min(...h));u===0?s.x=i[0]-bi:u===1?s.x=i[1]+bi:u===2?s.z=i[2]-bi:s.z=i[3]+bi}}if(!n)break}return s}var cp=(s,t,e,n=bi)=>{for(let i of e){let r=s-ie(s,i[0],i[1]),a=t-ie(t,i[2],i[3]);if(r*r+a*a<n*n-1e-6)return!1}return s>0&&t>.2&&s<6.97&&t<6.5};function _S(){Ln=Math.ceil(7/Xi),Bo=Math.ceil(6.6/Xi),Xn=new Uint8Array(Ln*Bo);for(let e=0;e<Bo;e++)for(let n=0;n<Ln;n++){let i=(n+.5)*Xi,r=(e+.5)*Xi;Xn[e*Ln+n]=cp(i,r,In.cols,bi-.015)?cp(i,r,In.cols,.3)?2:1:0}let s=[yS(5,2.62)],t=new Uint8Array(Ln*Bo);for(t[s[0]]=1;s.length;){let e=s.pop();for(let n of[1,-1,Ln,-Ln])Xn[e+n]&&!t[e+n]&&(t[e+n]=1,s.push(e+n))}for(let e=0;e<Xn.length;e++)t[e]||(Xn[e]=0)}var yS=(s,t)=>ie(Math.floor(t/Xi),0,Bo-1)*Ln+ie(Math.floor(s/Xi),0,Ln-1),Zh=s=>(s%Ln+.5)*Xi,Kh=s=>(Math.floor(s/Ln)+.5)*Xi,av=(s,t)=>{let e=-1,n=1e9;for(let i=0;i<Xn.length;i++)if(Xn[i]){let r=(Zh(i)-s)**2+(Kh(i)-t)**2;r<n&&(n=r,e=i)}return e};function Sv(s,t,e,n){let i=av(s,t),r=av(e,n),a=Xn.length,o=new Float32Array(a).fill(1e9),c=new Int32Array(a).fill(-1),l=[[0,i]],h=new Float32Array(a).fill(1e9);h[i]=0;let u=p=>Math.hypot(Zh(p)-Zh(r),Kh(p)-Kh(r));for(;l.length;){let p=0;for(let x=1;x<l.length;x++)l[x][0]<l[p][0]&&(p=x);let[,_]=l.splice(p,1)[0];if(_===r)break;if(o[_]!==-1){o[_]=-1;for(let[x,y]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let R=_+x+y*Ln;if(!Xn[R]||o[R]===-1||x&&y&&(!Xn[_+x]||!Xn[_+y*Ln]))continue;let M=h[_]+Math.hypot(x,y)*Xi*(Xn[R]===2?1:1.9);M<h[R]&&(h[R]=M,c[R]=_,l.push([M+u(R),R]))}}}let f=[],d=r;for(;d!==-1&&(f.push([Zh(d),Kh(d)]),d!==i);)d=c[d];f.reverse();let m=(p,_)=>{let x=Math.ceil(Math.hypot(_[0]-p[0],_[1]-p[1])/.04);for(let y=0;y<=x;y++){let R=y/x;if(!cp(ne(p[0],_[0],R),ne(p[1],_[1],R),In.cols,bi+.02))return!1}return!0},v=[f[0]],g=0;for(;g<f.length-1;){let p=f.length-1;for(;p>g+1&&!m(f[g],f[p]);)p--;v.push(f[p]),g=p}return v}var MS=()=>In.cols.filter(s=>s[4]>2.2);function ov(s,t){let e=kt.position.x,n=kt.position.z,i=[...MS(),...Object.values(Ye).filter(Jo).map(ha)],r=Math.ceil(Math.hypot(s-e,t-n)/.05);for(let a=1;a<r;a++){let o=a/r,c=ne(e,s,o),l=ne(n,t,o);for(let h of i)if(c>h[0]&&c<h[1]&&l>h[2]&&l<h[3])return!1}return!0}var vp=1.6,en={th:.42,ph:1.02,d:13,tx:3.45,tz:3.25,vth:0,vph:0},be={...en},rt={x:5,z:2.6,yaw:0,pitch:0,vx:0,vz:0},ca={x:0,z:0},Fe={},Ve={yaw:0,pitch:0},It=null,Yt=null,aa=0,wv={bed:[3.05,2.55,1.35,.95,1],bath:[5.35,1.74,5.25,.3,1.32],hall:[4.55,2.62,6.5,2.75,1.35],liv:[1.6,3.88,4.6,5.3,1],kit:[4.72,3.75,5.45,5.75,1.2],log:[.46,3.98,.42,5.9,.95]},bS={liv:[1.75,4.2,4.3,5.6,.95],kit:[4.45,3.6,5.4,5.9,1.1],bed:[3.75,2.75,1.9,.8,.95],bath:[4.75,1.62,5.7,.4,1.05],hall:[4.75,2.95,6.5,2.35,1.2],log:[.46,3.9,.5,6,1]},xp=s=>(Mn/ln<.8?bS:wv)[s],oi=1,rr=1,SS=s=>2*Math.atan(Math.tan(s*Math.PI/360)/rr)*180/Math.PI,Yd=()=>{let s=Mn/ln;return s>=1?58:ie(2*Math.atan(Math.tan(27*Math.PI/180)/s)*180/Math.PI,60,80)},cv=()=>{let s=Mn/ln,t=Math.tan(34/2*Math.PI/180);return s>=1.15?6/t/Math.min(1.35,Math.max(1,s*.8))*1.02:(s<.8?4.72:4.25)/(t*s)},Ev=()=>Mn/ln<.8?{th:.24,ph:.7,d:cv(),tx:3.22,tz:3.31}:{th:.42,ph:1.02,d:cv(),tx:3.45,tz:3.25},lv=(s,t,e)=>{let n=Math.sin(s.ph),i=new Wt(s.tx,.55,s.tz),r=new Wt(i.x+Math.sin(s.th)*n*s.d,i.y+Math.cos(s.ph)*s.d,i.z+Math.cos(s.th)*n*s.d);t.copy(r),e.setFromRotationMatrix(or.lookAt(r,i,new Wt(0,1,0)))},hv=(s,t)=>{s.set(rt.x,vp,rt.z),t.setFromEuler(new mn(rt.pitch,rt.yaw,0,"YXZ"))},_p=(s,t,e,n,i)=>({yaw:Math.atan2(s-e,t-n),pitch:Math.atan2((i??1.35)-vp,Math.hypot(e-s,n-t))});function dr(s,t){if(s===et.view&&!t)return;oi=rr=1,ou(!0),It=null;let e=kt.position.clone(),n=kt.quaternion.clone(),i=kt.fov,r=et.view;if(s==="walk"){let a=t||"liv",o=xp(a);if(r==="walk")return au(a);rt.x=o[0],rt.z=o[1],Object.assign(rt,_p(o[0],o[1],o[2],o[3],o[4])),Ve={yaw:rt.yaw,pitch:rt.pitch},et.room=a}et.view=s,Yt={t:0,T:ps?.01:2.3,p0:e,q0:n,f0:i,from:r},hn(3),ge.sync()}function au(s){if(et.view==="top")return dr("walk",s);let t=xp(s);jo(t[0],t[1],{room:s,end:_p(t[0],t[1],t[2],t[3],t[4])})}function jo(s,t,e={}){let n=Sv(rt.x,rt.z,s,t);if(n.length<2){e.end&&(It={P:[[rt.x,rt.z]],i:0,end:e.end,room:e.room}),hn(3);return}It={P:n,i:1,...e,v:0},hn(3)}function Tv(s,t){let e=Ye[s];if(!e)return;let n=Math.abs(e.to)>.5,i=t??!n;if(!i){let r=ha(e);if(et.view==="walk"&&rt.x>r[0]-.16&&rt.x<r[1]+.16&&rt.z>r[2]-.16&&rt.z<r[3]+.16){ge.toast("\u0412\u044B \u0441\u0442\u043E\u0438\u0442\u0435 \u0432 \u043F\u0440\u043E\u0451\u043C\u0435");return}}e.to=i?e.open:0,e.auto=!1,hn(3)}var wS=s=>Math.abs(Ye[s].to)>.5,qh=[],er=null,$d=25,fs=op,Zd=0,Xh=0;function Av(s){if(Zd>0){Zd--;return}if(qh.push(s),qh.length<40)return;let t=qh.sort((n,i)=>n-i)[20];qh.length=0,Xh=t<18.5?Xh+1:0,Xh>14&&fs<op&&(fs=Math.min(op,fs*1.16),Xh=0),t>42&&cn<=1.4&&Yo&&!er&&(Yo=!1);let e=n=>{cn=n,$o(),Zd=6};if(er){let n=er;if(er=null,n.dir<0&&t>n.m*.88)return $d=Math.max($d,n.m*1.25),e(n.pr);if(n.dir>0&&t>21)return fs=n.pr,e(n.pr)}t>$d&&cn>rv?(er={dir:-1,m:t,pr:cn},e(Math.max(rv,cn*.82)),fs=Math.min(fs,er.pr)):t<18.5&&cn<fs-.02&&(er={dir:1,m:t,pr:cn},e(Math.min(fs,cn*1.15)))}var Vo=0,ai=5;function hn(s=1){ai=Math.max(ai,s)}var ge=Xg({setWall:vv,WZ:oa,WALLS:lp,WNAME:gv,S:et,setView:dr,goRoom:au,setLight:yp,toggleSwitch:nu,nextTV:bp,setTV:Mp,toggleTour:TS,photo:ES,toggleHalo:Rv,swOn:Zo,ROOMS:kh,SPOT:wv,me:rt,coarse:Go,mapGo:(s,t)=>et.view==="top"?0:jo(s,t),reset:()=>{Object.assign(be,Ev()),hn(3)},wake:hn,doors:Ye,joy:ca});function yp(s){et.light=s;for(let t in et.sw)et.sw[t]={main:null,led:null};la(),ge.sync()}function nu(s,t="main",e){et.sw[s][t]=e??!Zo(s,t),la(),ge.sync()}function Rv(){et.halo=!et.halo,Zo("bath","led")||(et.sw.bath.led=!0,et.halo=!0),la(),ge.sync()}function Mp(s){et.tv=s,zo.uMode.value=s,hp(),la(),ge.sync()}function bp(){Mp((et.tv+1)%4),ge.toast(["\u041A\u0430\u043C\u0438\u043D","\u0427\u0430\u0441\u044B","\u0414\u044E\u043D\u044B \u043D\u0430 \u0437\u0430\u043A\u0430\u0442\u0435","\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"][et.tv])}function ES(){let s=cn;cn=Math.max(Ke?2.5:2,s),$o(),Sp(),eu(0),Yn.toBlob(async t=>{if(cn=s,$o(),!t)return ge.toast("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A");let e=new File([t],"kvartira.jpg",{type:"image/jpeg"});if(Go&&navigator.canShare&&navigator.canShare({files:[e]})){try{await navigator.share({files:[e]})}catch{}return}let n=document.createElement("a");n.href=URL.createObjectURL(t),n.download="kvartira.jpg",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),4e3),ge.toast("\u0421\u043D\u0438\u043C\u043E\u043A \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D")},"image/jpeg",.93)}var _n=null,Kd=["hall","kit","liv","log","bed","bath"];function TS(){if(et.tour)return ou();et.tour=!0,ge.sync(),_n={i:-1,wait:0},et.view==="top"&&(dr("walk","hall"),et.tour=!0,_n={i:0,wait:3.2}),hn(3),ge.sync()}function ou(s){et.tour&&(et.tour=!1,_n=null,s||(It=null),ge.sync())}function AS(s){if(!_n||Yt||It||(ai=Math.max(ai,.5),Ve.yaw+=Math.sin(_n.wait*.9)*.05*s,_n.wait-=s,_n.wait>0))return;if(_n.i++,_n.i>=Kd.length){et.tour=!1,_n=null,dr("top"),ge.sync();return}let t=xp(Kd[_n.i]);for(let e of Object.values(Ye))Jo(e);jo(t[0],t[1],{room:Kd[_n.i],end:_p(t[0],t[1],t[2],t[3],t[4]),slow:.8}),_n.wait=3.4}function Sp(){if(Yt&&et.view==="top"!=(Yt.from==="top")){let t=Hh(ie(Yt.t/Yt.T,0,1)),e=et.view==="top"?1-t:t,n=1.6,i=Math.cos(rt.pitch),r=[rt.x-Math.sin(rt.yaw)*i*n,vp+Math.sin(rt.pitch)*n,rt.z-Math.cos(rt.yaw)*i*n],a=Hh(ie(e*1.35,0,1)),o=new Wt(ne(en.tx,r[0],a),ne(.55,r[1],a),ne(en.tz,r[2],a)),c=Math.exp(ne(Math.log(en.d),Math.log(n),e)),l=en.th+iu(rt.yaw,en.th)*Hh(ie(e*1.15,0,1)),h=ne(en.ph,Math.PI/2+rt.pitch,Math.pow(e,2.6)),u=new Wt(o.x+Math.sin(l)*Math.sin(h)*c,o.y+Math.cos(h)*c,o.z+Math.cos(l)*Math.sin(h)*c),f=new We().setFromRotationMatrix(or.lookAt(u,o,new Wt(0,1,0)));Yt.o||(Yt.o=Yt.p0.clone().sub(u)),kt.position.copy(u).addScaledVector(Yt.o,(1-t)**3),kt.quaternion.slerpQuaternions(Yt.q0,f,ie(t*4,0,1));let d=ne(34,Yd(),Math.pow(e,1.6));kt.fov=ne(Yt.f0,d,ie(t*4,0,1))}else if(Yt){let t=new Wt,e=new We,n=Hh(ie(Yt.t/Yt.T,0,1));et.view==="top"?lv(en,t,e):hv(t,e),kt.position.lerpVectors(Yt.p0,t,n),kt.quaternion.slerpQuaternions(Yt.q0,e,n),kt.fov=ne(Yt.f0,et.view==="top"?34:Yd(),n)}else et.view==="top"?(lv(en,kt.position,kt.quaternion),kt.fov=34):(hv(kt.position,kt.quaternion),kt.fov=SS(Yd()));kt.near=kt.position.y>3.2?.5:.04,kt.updateProjectionMatrix(),kt.updateMatrixWorld(!0),ru.position.set(0,0,0);let s=kt.position.y<2.75-.02;Zi.ceil&&Zi.ceil.forEach(t=>t.visible=s),ur.visible=!s,ur.material.uniforms.k.value=Rt.top}function Cv(s,t){let e=!1;if(jt.uTime.value=t%3600,jt.uGrow.value<2.75+1&&(jt.uGrow.value=Math.min(2.75+1,jt.uGrow.value+s*(.35+jt.uGrow.value*1.5)),e=!0),(It||_n||Math.hypot(rt.vx,rt.vz)>.15)&&(oi=1),oi!==rr){let o=oi-rr;rr=Math.abs(o)<.002?oi:rr+o*(ps?1:1-Math.exp(-s*9)),e=!0}AS(s),Yt&&(Yt.t+=s,e=!0,Yt.t>=Yt.T&&(Yt=null,ge.sync()));let n=1-Math.exp(-s*(ps?60:9));if(et.view==="top")for(let o of["th","ph","d","tx","tz"]){let c=be[o]-en[o];Math.abs(c)>1e-4&&(en[o]+=c*n,e=!0)}if(et.view==="walk"&&!Yt){let o=(Fe.KeyD||Fe.ArrowRight&&Fe.ShiftLeft?1:0)-(Fe.KeyA||Fe.ArrowLeft&&Fe.ShiftLeft?1:0)+ca.x,c=(Fe.KeyW||Fe.ArrowUp?1:0)-(Fe.KeyS||Fe.ArrowDown?1:0)-ca.z;Fe.ShiftLeft||(Ve.yaw+=((Fe.ArrowLeft||Fe.KeyQ?1:0)-(Fe.ArrowRight||Fe.KeyE?1:0))*s*1.7);let l=Math.hypot(o,c);if(l>.05){It&&(It=null),ou(!0);let v=1.55*Math.min(1,l)/l,g=Math.cos(rt.yaw),p=Math.sin(rt.yaw);Jd=(o*g-c*p)*v,jd=(-o*p-c*g)*v}else Jd=jd=0;let h=1-Math.exp(-s*10);if(rt.vx+=(Jd-rt.vx)*h,rt.vz+=(jd-rt.vz)*h,It){let v=It.P[It.i],g=It.i<It.P.length?It.P.slice(It.i).reduce((p,_,x,y)=>p+Math.hypot(_[0]-(x?y[x-1][0]:rt.x),_[1]-(x?y[x-1][1]:rt.z)),0):0;if(v&&g>.02){let p=It.slow||1.35;It.v=Math.min(p,(It.v||0)+s*2.2,.25+g*1.7);let _=It.v*s,x=LS(v);for(x&&(x.to||(x.auto=!0),x.to=x.open,Math.abs(x.cur)<.8&&lr(x)<.75&&(_=0));_>0&&It.i<It.P.length;){let R=It.P[It.i],M=R[0]-rt.x,E=R[1]-rt.z,C=Math.hypot(M,E);C<=_?(rt.x=R[0],rt.z=R[1],_-=C,It.i++):(rt.x+=M/C*_,rt.z+=E/C*_,_=0)}let y=CS(.75);g>.9||!It.end?Qd(y?Math.atan2(rt.x-y[0],rt.z-y[1]):Ve.yaw,-.06,s*(It.end||g>.4?3:0)):Qd(It.end.yaw,It.end.pitch,s*3.2)}else It.end?(Qd(It.end.yaw,It.end.pitch,s*4),Math.abs(iu(It.end.yaw,Ve.yaw))<.01&&(It=null)):It=null;e=!0}else if(Math.hypot(rt.vx,rt.vz)>.004){let v=xS({x:rt.x+rt.vx*s,z:rt.z+rt.vz*s},vS());Math.hypot(v.x-rt.x,v.z-rt.z)<.2*Math.hypot(rt.vx,rt.vz)*s&&RS(s),rt.x=v.x,rt.z=v.z,e=!0}Ve.pitch=ie(Ve.pitch,-1.25,1.2);let u=1-Math.exp(-s*(ps?60:16)),f=iu(Ve.yaw,rt.yaw),d=Ve.pitch-rt.pitch;Math.abs(f)+Math.abs(d)>2e-4&&(rt.yaw+=f*u,rt.pitch+=d*u,e=!0);let m=na(rt.x,rt.z);m!=="out"&&m!==et.room&&(et.room=m,ge.room(m))}for(let o of Object.values(Ye))o.auto&&!o.ang&&o.to&&o.cur===o.to&&!PS(o)&&(lr(o)>.95||lr(o)>.4&&Math.hypot(rt.x-o.x,rt.z-o.z)>Math.abs(o.w)+.3)&&(o.auto=!1,o.to=0,e=!0);for(let o of Object.values(Ye))if(o.cur!==o.to){let c=o.to-o.cur,l=ps?9:2.4*s*ie(Math.abs(c)*2.2+.12,.12,1);o.cur=Math.abs(c)<=l?o.to:o.cur+Math.sign(c)*l,up(o),e=!0,o.cur===o.to&&(wi=!0)}let i=et.view==="top",r=Math.sin(en.th),a=Math.cos(en.th);if(Oe.S.to=i&&a>.2?0:2.75+1,Oe.N.to=i&&a<-.2?0:2.75+1,Oe.E.to=i&&r>.2?0:2.75+1,Oe.W.to=i&&r<-.2?0:2.75+1,Oe.wi.to=i?2.06:2.75+1,!(Yt&&Yt.from==="top"&&Yt.t<Yt.T*.35))for(let o in Oe){let c=Oe[o],l=c.to>2.75?2.75+.001:c.to;c.value>2.75+.01&&(c.value=2.75+.001);let h=l-c.value;Math.abs(h)>.002?(c.value+=h*(jt.uGrow.value<.6?1:1-Math.exp(-s*6)),e=!0):c.value=l}for(let o of vs){let c=o.userData,l=c.clip.length===1,h=c.mat==="outer";(l||h)&&(o.visible=(!l||Oe[c.clip].value>(h||/concrete|plaster|slate/.test(c.mat)?.012:.5))&&(!h||Rt.top>.01))}return aa>0&&(aa=Math.max(0,aa-s*1.1),e=!0),_v()&&(e=!0),qo(s)&&(e=!0,wi=!0,jh=0),Sp(),e}var Jd=0,jd=0,Uo=0;function RS(s){if(Uo+=s,Uo>.5){for(let t of Object.values(Ye))Jo(t)&&lr(t)<.32&&(ge.toast("\u0414\u0432\u0435\u0440\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u0430. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043D\u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C"),Uo=-4);Uo>0&&(Uo=0)}}var iu=(s,t)=>{let e=(s-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Qd=(s,t,e)=>{let n=1-Math.exp(-e);Ve.yaw+=iu(s,Ve.yaw)*n,Ve.pitch+=(t-Ve.pitch)*n},lr=s=>{let t=ha(s);return Math.hypot(rt.x-ie(rt.x,t[0],t[1]),rt.z-ie(rt.z,t[2],t[3]))};function CS(s){let t=rt.x,e=rt.z;for(let n=It.i;n<It.P.length;n++){let i=It.P[n],r=Math.hypot(i[0]-t,i[1]-e);if(r>=s)return[t+(i[0]-t)*s/r,e+(i[1]-e)*s/r];s-=r,t=i[0],e=i[1]}return Math.hypot(t-rt.x,e-rt.z)>.25?[t,e]:null}function PS(s){if(!It)return!1;let t=ha(s),e=rt.x,n=rt.z;for(let i=It.i;i<It.P.length;i++){let r=It.P[i],a=Math.max(1,Math.ceil(Math.hypot(r[0]-e,r[1]-n)/.05));for(let o=0;o<=a;o++){let c=ne(e,r[0],o/a),l=ne(n,r[1],o/a);if(c>t[0]-.08&&c<t[1]+.08&&l>t[2]-.08&&l<t[3]+.08)return!0}e=r[0],n=r[1]}return!1}function LS(){let s=rt.x,t=rt.z,e=1.6;for(let n=It.i;n<It.P.length&&e>0;n++){let i=It.P[n],r=Math.ceil(Math.hypot(i[0]-s,i[1]-t)/.05);for(let a=1;a<=r&&e>0;a++){let o=ne(s,i[0],a/r),c=ne(t,i[1],a/r);e-=.05;for(let l of Object.values(Ye))if(Jo(l)||Math.abs(l.cur)<1.2&&l.to){let h=ha(l);if(o>h[0]-.08&&o<h[1]+.08&&c>h[2]-.08&&c<h[3]+.08)return l}}s=i[0],t=i[1]}return null}var qn=new vi,uv=new Eo,fv=new q;function cu(s,t){fv.set(s/Mn*2-1,1-t/ln*2),uv.setFromCamera(fv,kt),qn.copy(uv.ray);let e=[],n=new Ue,i=new Wt,r=et.view==="top";for(let l of In.hits)if(l.door){let h=Ye[l.id],u=h.cur-0,f=Math.abs(h.w),d=Math.sign(h.w),m=h.ax==="Z"?new Wt(Math.sin(u)*d,0,Math.cos(u)*d):new Wt(Math.cos(u)*d,0,-Math.sin(u)*d);or.makeBasis(m,new Wt(0,1,0),new Wt().crossVectors(m,new Wt(0,1,0))).setPosition(h.x,0,h.z);let v=qn.clone().applyMatrix4(yv.copy(or).invert());n.min.set(.02,0,-.05),n.max.set(f,r?2.05:2.13,.05),v.intersectBox(n,i)&&e.push([i.applyMatrix4(or).distanceTo(qn.origin),l.id])}else l.b?(n.min.set(l.b[0],l.b[1],l.b[2]),n.max.set(l.b[3],l.b[4],l.b[5]),qn.intersectBox(n,i)&&e.push([i.distanceTo(qn.origin),l.id])):r||qn.intersectSphere(new Ne(new Wt(...l.p),l.r),i)&&e.push([i.distanceTo(qn.origin)-.02,l.id]);let a=1e9;for(let l of In.cols)if(l[4]>2.2){let h=l[4];if(r){let u=(l[2]+l[3])/2,f=(l[0]+l[1])/2;h=u>6.2?Oe.S.value:u<.2?Oe.N.value:f>6.2?Oe.E.value:f<.3?Oe.W.value:2.06}n.min.set(l[0],0,l[2]),n.max.set(l[1],Math.min(h,2.75),l[3]),qn.intersectBox(n,i)&&(a=Math.min(a,i.distanceTo(qn.origin)))}e.sort((l,h)=>l[0]-h[0]);let o=-qn.origin.y/qn.direction.y,c=o>0?qn.at(o,new Wt):null;return{id:e.length&&e[0][0]<a+.12?e[0][1]:null,floor:c&&(r||o<a)?c:null}}var IS=s=>s.startsWith("door_")?wS(s)?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":s==="tv"?"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u044D\u043A\u0440\u0430\u043D":s==="mirror"?"\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0437\u0435\u0440\u043A\u0430\u043B\u0430":s.startsWith("sw_")?"\u0421\u0432\u0435\u0442":null;function wp(s){s.startsWith("door_")?Tv(s):s==="tv"?bp():s==="mirror"?Rv():s.startsWith("sw_")?(nu(s.slice(3)),ge.toast(Zo(s.slice(3),"main")?"\u0421\u0432\u0435\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u0421\u0432\u0435\u0442 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D")):s==="mirrorH"&&nu("hall","led")}var Yi=new Map,ir=0,su=0,Pv=0;Yn.addEventListener("pointerdown",s=>{Yn.setPointerCapture(s.pointerId),Yi.set(s.pointerId,{x:s.clientX,y:s.clientY,b:s.button}),su=Yi.size>1?99:0,Pv=performance.now(),ir=0,ou(),hn(3)});Yn.addEventListener("pointermove",s=>{let t=Yi.get(s.pointerId);if(!t){!Go&&et.ready&&!Yt&&DS(s.clientX,s.clientY);return}let e=s.clientX-t.x,n=s.clientY-t.y;if(t.x=s.clientX,t.y=s.clientY,su+=Math.abs(e)+Math.abs(n),!(su<6&&Yi.size===1)){if(hn(2),Yi.size===2){let[i,r]=[...Yi.values()],a=Math.hypot(i.x-r.x,i.y-r.y);if(et.view==="top")ir&&(be.d=ie(be.d*ir/a,3.2,34)),dv(e/2,n/2);else if(ir&&!Yt){oi=rr=ie(oi*a/ir,1,5);let o=kt.fov/ln*Math.PI/360;Ve.yaw+=e*o,Ve.pitch=ie(Ve.pitch+n*o,-1.25,1.2)}ir=a;return}if(et.view==="top")t.b===2||s.shiftKey?dv(e,n):(be.th-=e*.0062,be.ph=ie(be.ph-n*.0045,.12,1.32));else{let i=kt.fov/ln*Math.PI/180*(Go?1.25:1.05);Ve.yaw+=e*i,Ve.pitch=ie(Ve.pitch+n*i,-1.25,1.2),It&&It.end&&(It.end=null)}}});var dv=(s,t)=>{let e=be.d*.0011,n=Math.cos(be.th),i=Math.sin(be.th);be.tx=ie(be.tx-(s*n+t*i)*e,.3,6.6),be.tz=ie(be.tz-(-s*i+t*n)*e,.3,6.2)},Lv=s=>{if(!Yi.get(s.pointerId)||(Yi.delete(s.pointerId),ir=0,su>9||performance.now()-Pv>550||!et.ready||Yt||s.type==="pointercancel"))return;let e=cu(s.clientX,s.clientY);if(e.id&&(et.view==="walk"||e.id!=="mirrorH"))return wp(e.id);if(!e.floor)return;let n=na(e.floor.x,e.floor.z);if(et.view==="top"){n!=="out"&&dr("walk",n);return}gs.position.set(e.floor.x,.012,e.floor.z),aa=1,jo(e.floor.x,e.floor.z)};Yn.addEventListener("pointerup",Lv);Yn.addEventListener("pointercancel",Lv);Yn.addEventListener("contextmenu",s=>s.preventDefault());var pv=0;function DS(s,t){let e=performance.now();if(e-pv<60)return;pv=e;let n=cu(s,t),i=n.id&&IS(n.id);Yn.style.cursor=i?"pointer":"grab",ge.tip(i,s,t)}Yn.addEventListener("pointerleave",()=>ge.tip(null));Yn.addEventListener("wheel",s=>{s.preventDefault(),et.view==="top"?be.d=ie(be.d*Math.exp(s.deltaY*.0011),3.2,34):Yt||(oi=ie(oi*Math.exp(-s.deltaY*.0014),1,5)),hn(2)},{passive:!1});addEventListener("keydown",s=>{if(s.target.closest&&s.target.closest("input,select,textarea")||s.ctrlKey||s.metaKey||s.altKey||(Fe[s.code]=!0,s.repeat))return;hn(3),et.view==="top"&&/Arrow/.test(s.code)&&(be.th+=s.code==="ArrowLeft"?-.3:s.code==="ArrowRight"?.3:0,be.ph=ie(be.ph+(s.code==="ArrowUp"?-.12:s.code==="ArrowDown"?.12:0),.12,1.32));let t=+s.key;if(t>=1&&t<=6&&au(["liv","kit","bed","bath","hall","log"][t-1]),s.code==="KeyL"&&yp({day:"eve",eve:"night",night:"day"}[et.light]),s.code==="KeyT"&&bp(),s.code==="KeyV"&&dr(et.view==="top"?"walk":"top",et.room),s.code==="KeyH"&&ge.hide(),s.code==="KeyF"&&et.view==="walk"){let n=cu(Mn/2,ln/2).id;if(!n){let i=Object.values(Ye).sort((r,a)=>lr(r)-lr(a))[0];lr(i)<1.3&&(n=i.id)}n&&wp(n)}});addEventListener("keyup",s=>{Fe[s.code]=!1});addEventListener("blur",()=>{for(let s in Fe)Fe[s]=!1});addEventListener("resize",$o);document.addEventListener("visibilitychange",()=>{Vo=0,hn(3)});function Iv(s){if(requestAnimationFrame(Iv),document.hidden)return;let t=s/1e3,e=Vo?t-Vo:.016;if(!et.ready)return;let n=Math.min(.05,e),i=ai>0||Yi.size||Object.values(Fe).some(Boolean)||Math.hypot(ca.x,ca.z)>.02,r=et.tv!==3&&et.tv!==1&&(et.view==="top"||et.room==="liv"||et.room==="kit"||et.room==="log");if(!i&&e<(r?1/32:.5))return;Vo=t;let a=Cv(n,t);ai=a?Math.max(ai,.4):ai-n,et.tv===1&&hp(),jh+=n,wi&&jh>(Yt?9:.12)&&(fp(Xo[Vh]),Vh++,Vh>=Xo.length&&(Vh=0,++tp>=2&&(tp=0,wi=!1)),ai=Math.max(ai,.3)),eu(n),ge.frame(kt,Mn,ln,Yt),i&&a&&e<.2&&!Yt&&Av(e*1e3)}(async()=>{try{if(!Ht.capabilities.isWebGL2&&!Ht.getContext().texelFetchOffset)throw new Error("webgl2");Ht.info.autoReset=!1,Ht.extensions.get("EXT_color_buffer_float"),Ht.extensions.get("EXT_color_buffer_half_float"),Ht.extensions.get("OES_texture_float_linear"),await lS(s=>ge.progress(s)),hS(),uS(),_S(),Mn=innerWidth,ln=innerHeight,Object.assign(be,Ev()),Object.assign(en,be),ps||(en.th=be.th-.55,en.d=be.d*1.12),et.ready=!0,$o(),qo(9);for(let s of ds)Ie[s].b=Jh(s==="out"?"liv":s,"main"),Ie[s].l=Jh(s==="out"?"liv":s,"led");qo(9),Sp(),await Ht.compileAsync(Si,kt);for(let s of Xo)fp(s),await new Promise(t=>setTimeout(t,0));wi=!0,tp=1,ge.chips(nS()),ge.ready(),setTimeout(()=>cS().catch(s=>console.warn("\u0441\u0432\u0435\u0442 \u0434\u0432\u0435\u0440\u0435\u0439",s)),1200),setTimeout(()=>ms.set("kv-run",null),6e3),Vo=0,hn(4),requestAnimationFrame(Iv)}catch(s){console.error(s),ge.fail(s)}})();Yn.addEventListener("webglcontextlost",s=>{if(s.preventDefault(),!document.hidden&&Ke){if(hr)return ge.fail(new Error("lost"));ms.set("kv-lite","1")}ms.set("kv-run",null),document.hidden?addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()});addEventListener("pagehide",()=>ms.set("kv-run",null));for(let s of["gesturestart","gesturechange"])document.addEventListener(s,t=>t.preventDefault(),{passive:!1});window.APT={DL:on,doorStep:_v,poseDoor:up,get zoom(){return oi},set zoom(s){oi=s},setWall:vv,planes:cr,get visOn(){return rp},set visOn(s){rp=s,sp=""},get crop(){return ip},set crop(s){ip=s},get glassOn(){return Yo},set glassOn(s){Yo=s},put(s,t,e){It=null,rt.x=s,rt.z=t,rt.vx=rt.vz=0,rt.yaw=e,Ve={yaw:e,pitch:0}},XK:Fo,cur:Rt,sky:yn,pace:Av,get pr(){return cn},low:Ke,lite:hr,S:et,me:rt,orb:en,goal:be,doors:Ye,setView:dr,goRoom:au,setLight:yp,toggleSwitch:nu,toggleDoor:Tv,setTV:Mp,walkTo:jo,path:Sv,FIN:gS,BASE:Wo,LM:qi,RU:Ie,renderer:Ht,relight:la,groups:Zi,CUT:Oe,snap(s,t){t&&(et.light=t),et.room=s,et.view="walk",Yt=null,It=null,jt.uGrow.value=2.75+1;for(let e=0;e<40;e++)qo(.2);et.view="walk",Rt.top=0;for(let e in Oe)Oe[e].value=2.75+.001;vs.forEach(e=>e.visible=!0),qo(9),nv(2),tu=!0},at(s,t,e,n,i,r,a=62){return kt.position.set(s,t,e),kt.quaternion.setFromRotationMatrix(or.lookAt(kt.position,new Wt(n,i,r),new Wt(0,1,0))),kt.fov=a,kt.near=.03,kt.updateProjectionMatrix(),kt.updateMatrixWorld(!0),Zi.ceil.forEach(o=>o.visible=t<2.75),ur.visible=t>2.75,tu=!0,eu(.016),[Ht.info.render.triangles,Ht.info.render.calls]},cubes:Qh,THREE:Bh,scene:Si,meshes:vs,freeze(s){et.ready=!s},run(s,t=60){let e=performance.now()/1e3;for(let n=0;n<s*t;n++)e+=1/t,Cv(1/t,e);return wi&&nv(1),eu(.016),ge.frame(kt,Mn,ln,Yt),{view:et.view,room:et.room,x:+rt.x.toFixed(2),z:+rt.z.toFixed(2),yaw:+rt.yaw.toFixed(2),route:!!It,fly:!!Yt}},keys:Fe,pickAt:cu,use:wp,joy:ca,exposure(){let s=new Uint16Array(4);return Ht.readRenderTargetPixels($h[Oo],0,0,1,1,s),Fd.fromHalfFloat(s[0])},info:()=>({pr:cn,W:Mn,HH:ln,low:Ke,tri:Ht.info.render.triangles,calls:Ht.info.render.calls,wakeT:ai,probeDirty:wi,fly:!!Yt,route:It&&It.i})};})();
