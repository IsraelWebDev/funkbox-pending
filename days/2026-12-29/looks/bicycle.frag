// A red bicycle pedalling past rolling hills: wheels turn, legs-free cranks go round, clouds drift.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
void ink(inout vec3 c, float d, vec3 a){ c=mix(c,a,fill(d)); }
void outl(inout vec3 c, float d, vec3 a){ ink(c,d-0.022,vec3(0.08,0.06,0.12)); ink(c,d,a); }
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec3 c=vec3(0.55,0.82,0.98);
  outl(c,length(p-vec2(-0.5,1.05))-0.2-0.02*k,vec3(1.0,0.85,0.25));
  for(int i=0;i<3;i++){ float f=float(i); vec2 o=vec2(mod(f*0.9-iLoop*3.0+1.5,3.0)-1.5,0.75+0.35*mod(f,2.0));
    float d=min(min(length(p-o)-0.13,length(p-o-vec2(0.15,-0.03))-0.1),length(p-o+vec2(0.15,0.04))-0.09); outl(c,d,vec3(1.0)); }
  float x=p.x+2.0*iLoop; outl(c,p.y-(0.2+0.18*sin(x*3.14159)+0.06*sin(x*6.28318*1.5)),vec3(0.55,0.72,0.35));
  x=p.x+4.0*iLoop; outl(c,p.y-(-0.12+0.12*sin(x*3.14159*2.0+1.0)),vec3(0.28,0.56,0.3));
  outl(c,p.y+0.66,vec3(0.45,0.4,0.55));
  ink(c,max(abs(p.y+0.86)-0.025,abs(fract((p.x+6.0*iLoop)*1.0)-0.5)-0.25),vec3(1.0,0.9,0.4));
  float b=0.02*k;
  vec2 A=vec2(-0.48,-0.42), B=vec2(0.48,-0.42), C=vec2(-0.02,-0.45), S_=vec2(-0.18,0.02+b), H=vec2(0.33,0.05+b);
  for(int i=0;i<2;i++){ vec2 w=i==0?A:B; vec2 q=p-w; float r=length(q);
    ink(c,abs(r-0.27)-0.04,vec3(0.1,0.08,0.14));
    float a=atan(q.y,q.x)+iPhase*4.0; float sa=abs(fract(a/6.28318*8.0)-0.5)/8.0*6.28318*r;
    ink(c,max(0.008-0.0+ (0.5/8.0*6.28318*r - sa) -0.009,r-0.25),vec3(0.2,0.18,0.25));
    outl(c,r-0.045,vec3(1.0,0.8,0.25)); }
  float fr=min(min(min(seg(p,A,C),seg(p,A,S_)),min(seg(p,C,S_),seg(p,C,H))),min(seg(p,S_,H),seg(p,H,B)))-0.028; outl(c,fr,vec3(0.92,0.2,0.2));
  outl(c,seg(p,H,H+vec2(-0.05,0.18))-0.022,vec3(0.92,0.2,0.2)); outl(c,seg(p,H+vec2(-0.05,0.18),H+vec2(0.12,0.2))-0.03,vec3(0.2,0.15,0.2));
  outl(c,box(p-S_-vec2(-0.02,0.09),vec2(0.12,0.035),0.035),vec3(0.2,0.15,0.2));
  outl(c,seg(p,S_,S_+vec2(-0.02,0.07))-0.018,vec3(0.92,0.2,0.2));
  vec2 cr=0.13*vec2(cos(-iPhase*4.0),sin(-iPhase*4.0));
  outl(c,seg(p,C-cr,C+cr)-0.018,vec3(0.6,0.6,0.7)); outl(c,box(p-C-cr,vec2(0.07,0.025),0.02),vec3(1.0,0.8,0.25)); outl(c,box(p-C+cr,vec2(0.07,0.025),0.02),vec3(1.0,0.8,0.25));
  // basket with flowers
  for(int i=0;i<3;i++){ float f=float(i); vec2 o=H+vec2(0.19+0.08*f,0.19+0.04*sin(iPhase*4.0+f*2.0)+0.03*mod(f,2.0)); outl(c,length(p-o)-0.045,i==1?vec3(1.0,0.85,0.25):vec3(1.0,0.45,0.65)); }
  outl(c,box(p-H-vec2(0.27,0.07),vec2(0.14,0.08),0.03),vec3(0.75,0.5,0.25));
  return vec4(c,1.0); }
