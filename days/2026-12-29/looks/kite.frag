// A diamond kite tugging on its string over a meadow, tail bows rippling.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
void ink(inout vec3 c, float d, vec3 a){ c=mix(c,a,fill(d)); }
void outl(inout vec3 c, float d, vec3 a){ ink(c,d-0.022,vec3(0.08,0.06,0.12)); ink(c,d,a); }
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec3 c=vec3(0.4,0.75,0.95);
  for(int i=0;i<3;i++){ float f=float(i); vec2 o=vec2(mod(f*1.0+iLoop*3.0,3.0)-1.5,-0.1+0.55*f); outl(c,min(min(length(p-o)-0.15,length(p-o-vec2(0.17,-0.04))-0.11),length(p-o+vec2(0.17,0.04))-0.1),vec3(1.0)); }
  vec2 K=vec2(0.12+0.18*sin(iPhase),0.42+0.1*sin(iPhase*2.0)+0.03*k);
  vec2 H=vec2(-0.55,-0.78);
  float t=clamp((p.y-H.y)/(K.y-H.y),0.0,1.0); float sx=mix(H.x,K.x,t)+0.12*sin(3.14159*t);
  ink(c,max(abs(p.x-sx)-0.009,max(H.y-p.y,p.y-K.y)),vec3(0.1,0.08,0.14));
  for(int i=1;i<=4;i++){ float f=float(i); vec2 o=K+vec2(0.14*f+0.07*sin(iPhase*4.0-f*1.3),-0.42-0.12*f);
    ink(c,seg(p,o,i==1?K+vec2(0.0,-0.42):K+vec2(0.14*(f-1.0)+0.07*sin(iPhase*4.0-(f-1.0)*1.3),-0.42-0.12*(f-1.0)))-0.008,vec3(0.1,0.08,0.14));
    vec2 q=p-o; outl(c,max(abs(q.x)-0.08,abs(q.y)-abs(q.x)*0.7-0.008),mod(f,2.0)<0.5?vec3(1.0,0.85,0.2):vec3(0.95,0.3,0.4)); }
  float a=0.18*sin(iPhase+0.8); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*(p-K);
  float d=(abs(q.x)/0.38+abs(q.y)/(q.y>0.0?0.4:0.52)-1.0)*0.24;
  vec3 kc=(q.x>0.0)==(q.y>0.0)?vec3(0.95,0.25,0.25):vec3(1.0,0.82,0.2);
  outl(c,d,kc); ink(c,max(min(abs(q.x),abs(q.y))-0.01,d),vec3(0.1,0.08,0.14));
  outl(c,p.y-(-0.72+0.12*sin(p.x*2.6+0.5)),vec3(0.4,0.7,0.3));
  outl(c,p.y-(-1.05+0.09*sin(p.x*4.0+2.0)),vec3(0.22,0.5,0.28));
  outl(c,length(p-H)-0.07,vec3(1.0,0.8,0.65)); outl(c,box(p-H+vec2(0.0,0.19),vec2(0.085,0.12),0.04),vec3(0.55,0.25,0.65));
  return vec4(c,1.0); }
