// A four-stroke engine cut open: one stroke per beat, so the crank turns twice per loop. Raymarched; cut faces are painted.
float bx(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0)-r; }
float cy(vec2 r,float h,float R,float H){ vec2 d=vec2(length(r)-R,abs(h)-H); return min(max(d.x,d.y),0.0)+length(max(d,0.0)); }
float cap2(vec2 p,vec2 a,vec2 b,float r){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0))-r; }
float ext(float d,float z,float h){ vec2 w=vec2(d,abs(z)-h); return min(max(w.x,w.y),0.0)+length(max(w,0.0)); }
float gTh,gPy; vec2 gPin; float gIn,gEx;
void setup(){
  // two turns per loop, four strokes
  gTh = iPhase * 2.0;
  float s = iLoop * 4.0;
  // crank pin on its circle
  gPin = vec2(sin(gTh), cos(gTh)) * 0.31;
  gPin.y -= 0.78;
  // piston height from the rod length
  float x = gPin.x, rod = 0.86;
  gPy = gPin.y + sqrt(rod*rod - x*x);
  // valves: in on stroke 1, out on 4
  gIn = s < 1.0 ? sin(PI*s) : 0.0;
  gEx = s > 3.0 ? sin(PI*(s-3.0)) : 0.0;
}
vec2 mn(vec2 a,float d,float id){ return d<a.x?vec2(d,id):a; }
vec2 map(vec3 p){ vec2 r=vec2(1e3,0.0);
  float fin=0.045*smoothstep(-0.2,0.2,cos(p.y*42.0))*step(-0.12,p.y)*step(p.y,0.86);
  float body=cy(p.xz,p.y-0.33,0.56+fin,0.55); float head=bx(p-vec3(0,0.98,0),vec3(0.60,0.13,0.56),0.03);
  float caseO=cy(p.xy-vec2(0,-0.78),p.z,0.66,0.44);
  float solid=min(min(body,head),caseO);
  float bore=cy(p.xz,p.y-0.20,0.42,0.68); float caseI=cy(p.xy-vec2(0,-0.78),p.z,0.57,0.36);
  float port=min(cap2(p.xy,vec2(-0.22,0.92),vec2(-0.75,1.04),0.075),cap2(p.xy,vec2(0.22,0.92),vec2(0.75,1.04),0.075)); port=max(port,abs(p.z)-0.09);
  float hollow=min(min(bore,caseI),port); float shell=max(solid,-hollow); shell=max(shell,p.z);
  r=mn(r,shell,p.z>-0.004?2.0:(hollow<0.012?3.0:1.0));
  vec3 q=p-vec3(0,gPy,0); float ring=0.012*(smoothstep(0.012,0.006,abs(q.y-0.13))+smoothstep(0.012,0.006,abs(q.y-0.07)));
  float pis=cy(q.xz,q.y-0.03,0.405-ring,0.19); pis=max(pis,-bx(q-vec3(0,-0.16,0.0),vec3(0.12,0.17,0.9),0.02)); r=mn(r,pis,4.0);
  float rod=min(cap2(p.xy,gPin,vec2(0,gPy),0.05),min(length(p.xy-gPin)-0.125,length(p.xy-vec2(0,gPy))-0.09)); r=mn(r,ext(rod,p.z-0.06,0.055)-0.008,5.0);
  vec2 c=p.xy-vec2(0,-0.78); vec2 m=rot(c,gTh); float web=min(max(length(c)-0.47,m.y-0.02),cap2(m,vec2(0),vec2(0,0.31),0.13)); r=mn(r,ext(web,p.z+0.14,0.06)-0.01,6.0);
  r=mn(r,cy(p.xy-gPin,p.z-0.04,0.062,0.17),7.0); r=mn(r,cy(p.xy-vec2(0,gPy),p.z-0.04,0.045,0.13),7.0); r=mn(r,cy(c,p.z+0.1,0.10,0.2),7.0);
  for(int i=0;i<2;i++){ float sx=i==0?-0.22:0.22, o=0.10*(i==0?gIn:gEx); vec3 v=p-vec3(sx,0.86-o,-0.02); float vv=min(cy(v.xz,v.y,0.125-0.9*max(v.y,0.0),0.022),cy(v.xz,v.y-0.32,0.022,0.32)); vv=min(vv,cy(v.xz,v.y-0.62,0.075,0.03)); r=mn(r,vv,7.0); }
  float plug=min(cy(p.xz,p.y-1.2,0.055,0.17),cy(p.xz,p.y-0.9,0.03,0.09)); r=mn(r,plug,8.0);
  return r; }
vec3 nor(vec3 p){ vec2 e=vec2(0.0015,-0.0015); return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
vec4 effect(vec2 p){ setup(); float beat=exp(-4.0*iBeat.x); float s=iLoop*4.0; float bang=s>=2.0?exp(-2.6*(s-2.0))*smoothstep(4.0,3.4,s):0.0;
  vec3 bg=mix(vec3(0.02,0.13,0.14),vec3(0.10,0.42,0.40),exp(-0.9*dot(p,p))); bg+=0.10*bang*vec3(1.0,0.5,0.1);
  vec2 gd=abs(fract(p*5.0)-0.5); bg+=0.025*smoothstep(0.485,0.5,max(gd.x,gd.y));
  float a=0.42+0.10*sin(iPhase); vec3 ro=vec3(4.6*sin(a),1.30,4.6*cos(a)), ta=vec3(0,0.45,-0.05); vec3 f=normalize(ta-ro),rt=normalize(cross(f,vec3(0,1,0))),u=cross(rt,f);
  vec3 rd=normalize(f*3.9+p.x*rt+p.y*u); float t=3.2; vec2 h=vec2(1.0,0.0); bool hit=false;
  if(abs(p.x)<0.99&&abs(p.y)<1.75) for(int i=0;i<90;i++){ h=map(ro+rd*t); if(h.x<0.0012){hit=true;break;} t+=h.x*0.85; if(t>6.4)break; }
  vec3 col=bg; if(hit){ vec3 q=ro+rd*t,n=nor(q); vec3 L=normalize(vec3(0.45,0.8,0.75)); float id=h.y;
    float sh=1.0,st=0.03; for(int i=0;i<16;i++){ float d=map(q+n*0.006+L*st).x; sh=min(sh,10.0*d/st); st+=clamp(d,0.03,0.14); if(sh<0.01||st>1.3)break; } sh=clamp(sh,0.0,1.0);
    float ao=clamp(map(q+n*0.10).x/0.10,0.0,1.0)*0.6+0.4; float df=max(dot(n,L),0.0)*sh; float sky=0.5+0.5*n.y; vec3 rf=reflect(rd,n);
    float met=id==2.0||id==1.0?0.25:1.0; vec3 al=id==1.0?vec3(0.55,0.62,0.63):id==2.0?vec3(0.98,0.33,0.16):id==3.0?vec3(0.46,0.50,0.52):id==4.0?vec3(0.92,0.90,0.84):id==5.0?vec3(0.98,0.74,0.20):id==6.0?vec3(0.36,0.42,0.48):id==7.0?vec3(0.85,0.88,0.92):vec3(0.97,0.97,0.94);
    col=al*(0.95*df+0.34*sky*ao+0.12*ao); float env=smoothstep(0.1,0.9,rf.y)*0.35+0.7*smoothstep(0.93,0.99,dot(rf,L))*sh+0.25*smoothstep(0.35,0.4,rf.x)*smoothstep(0.62,0.55,rf.x); col+=met*env*mix(vec3(1),al,0.5)*ao;
    if(id==2.0) col=al*(0.62+0.38*sh)+0.03;
    float in_=smoothstep(0.02,0.0,abs(q.x)-0.42)*step(gPy+0.2,q.y)*step(q.y,0.90)*(id==2.0?0.0:1.0); vec3 gas=s<1.0?vec3(0.15,0.62,1.0)*0.55*s:s<2.0?mix(vec3(0.15,0.62,1.0)*0.55,vec3(0.75,0.45,1.0)*0.9,s-1.0):s<3.0?vec3(0): vec3(0.45,0.40,0.38)*0.5*(4.0-s);
    col+=in_*gas; col+=in_*bang*vec3(2.2,1.0,0.22); col+=bang*vec3(1.0,0.42,0.08)*0.5*exp(-3.0*length(q-vec3(0,0.75,0)))*(id==2.0?0.3:1.0); }
  col+=bang*vec3(1.0,0.5,0.12)*0.30*exp(-3.5*length(p-vec2(0.0,0.42)));
  return vec4(pow(clamp(col,0.0,1.0),vec3(0.88)),1.0); }
