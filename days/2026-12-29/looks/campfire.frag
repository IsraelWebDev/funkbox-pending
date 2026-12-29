// A tent and campfire under the stars: flames jump on the beat, stars twinkle, sparks rise.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
void ink(inout vec3 c, float d, vec3 a){ c=mix(c,a,fill(d)); }
void outl(inout vec3 c, float d, vec3 a){ ink(c,d-0.022,vec3(0.08,0.06,0.12)); ink(c,d,a); }
float tear(vec2 q, float w, float h){ float y=clamp(q.y/h,0.0,1.0); float r=w*(1.0-y)*(0.6+1.6*sqrt(y+0.02)*(1.0-y*0.5)); return max(abs(q.x-0.05*sin(iPhase*8.0+q.y*9.0)*y)-r, max(-q.y,q.y-h)); }
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec3 c=vec3(0.14,0.13,0.36);
  for(int i=0;i<16;i++){ float f=float(i); vec2 o=vec2(-0.92+1.84*fract(f*0.618), 0.2+1.45*fract(f*0.7548+0.13)); float r=0.022+0.012*sin(iPhase*3.0+f*2.0);
    vec2 q=abs(p-o); outl(c,q.x+q.y+3.0*min(q.x,q.y)-r*2.0,vec3(1.0,0.95,0.6)); }
  outl(c,max(length(p-vec2(0.48,1.08))-0.24,-(length(p-vec2(0.36,1.16))-0.22)),vec3(1.0,0.92,0.55));
  outl(c,p.y-(-0.1+0.16*abs(sin(p.x*3.4))),vec3(0.16,0.28,0.4));
  outl(c,p.y+0.45,vec3(0.22,0.4,0.32));
  vec2 t=p-vec2(-0.45,-0.55); float tent=max(abs(t.x)*0.85+t.y*0.53-0.4,-t.y); outl(c,tent,vec3(0.95,0.5,0.2));
  float door=max(abs(t.x)*0.9+t.y*0.44-0.17,-t.y); outl(c,door,vec3(1.0,0.82,0.35));
  vec2 f=p-vec2(0.4,-0.62);
  float h=0.55+0.1*sin(iPhase*6.0)+0.16*k;
  outl(c,tear(f,0.17,h),vec3(0.95,0.3,0.15)); outl(c,tear(f,0.11,h*0.7),vec3(1.0,0.62,0.12)); ink(c,tear(f,0.06,h*0.42),vec3(1.0,0.93,0.45));
  outl(c,seg(f,vec2(-0.27,-0.09),vec2(0.25,0.02))-0.055,vec3(0.55,0.32,0.18)); outl(c,seg(f,vec2(-0.25,0.02),vec2(0.27,-0.09))-0.055,vec3(0.66,0.4,0.22));
  for(int i=0;i<6;i++){ float s=fract(iLoop*2.0+float(i)/6.0); vec2 o=vec2(0.4+0.14*sin(s*9.0+float(i)*2.0),-0.1+0.8*s); ink(c,length(p-o)-0.022*(1.0-s)*step(0.02,s),vec3(1.0,0.75,0.25)); }
  return vec4(c,1.0); }
