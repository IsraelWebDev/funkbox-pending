// A kettle on a stove: the flame licks and the lid hops on every beat, steam puffs rise.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
void ink(inout vec3 c, float d, vec3 a){ c=mix(c,a,fill(d)); }
void outl(inout vec3 c, float d, vec3 a){ ink(c,d-0.022,vec3(0.08,0.06,0.12)); ink(c,d,a); }
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec2 g=floor(p*2.6); vec3 c=mod(g.x+g.y,2.0)<0.5?vec3(1.0,0.82,0.35):vec3(1.0,0.93,0.62);
  ink(c,p.y+0.62,vec3(0.34,0.36,0.6));
  ink(c,abs(p.y+0.62)-0.04,vec3(0.1,0.08,0.14));
  // flames
  for(int i=0;i<7;i++){ float f=float(i); float x=(f-3.0)*0.15;
    float h=0.17+0.06*sin(iPhase*8.0+f*2.3)+0.07*k;
    vec2 q=p-vec2(x,-0.6); float d=length(q*vec2(1.0,0.07/h*1.0+0.0))-0.07; d=max(d,-q.y);
    d=length(vec2(q.x*(1.0+2.5*max(q.y,0.0)/h*0.5),q.y*0.075/h))-0.072;
    outl(c,max(d,-q.y-0.01),vec3(1.0,0.45,0.1)); ink(c,length(vec2(q.x*1.8,q.y*0.14/h))-0.06,vec3(1.0,0.85,0.2)); }
  float hop=0.07*k*step(0.5,mod(iBeat.z,1.0)+1.0);
  // handle
  float hd=abs(length((p-vec2(0.0,0.22))*vec2(1.0,1.05))-0.46)-0.05; outl(c,max(hd,0.3-p.y),vec3(0.2,0.16,0.24));
  // spout
  float sp=seg(p,vec2(0.36,-0.14),vec2(0.78,0.26))-0.085+0.04*clamp((p.x-0.36)/0.42,0.0,1.0); outl(c,sp,vec3(0.86,0.2,0.22));
  // body
  float body=max(length((p-vec2(0.0,-0.14))*vec2(1.0,1.12))-0.54,-(p.y+0.46)); outl(c,body,vec3(0.9,0.22,0.22));
  ink(c,max(body+0.03,-(p.x-0.18+0.1*p.y)),vec3(0.64,0.08,0.18));
  ink(c,length((p-vec2(-0.25,0.04))*vec2(2.2,1.0))-0.16,vec3(1.0,0.66,0.6));
  // lid and knob
  outl(c,box(p-vec2(0.0,0.34+hop),vec2(0.28,0.055),0.05),vec3(0.2,0.16,0.24));
  outl(c,length(p-vec2(0.0,0.45+hop))-0.07,vec3(1.0,0.8,0.25));
  // steam from the spout
  for(int i=0;i<5;i++){ float t=fract(iLoop*2.0+float(i)/5.0);
    vec2 o=vec2(0.8+0.12*sin(t*6.28+float(i))-0.25*t*t, 0.32+1.05*t); float r=(0.05+0.13*t)*smoothstep(1.0,0.8,t)*smoothstep(0.0,0.1,t);
    if(r>0.01){ float d=min(length(p-o)-r, length(p-o-vec2(r*0.8,r*0.4))-r*0.7); outl(c,d,vec3(0.98,0.99,1.0)); } }
  return vec4(c,1.0); }
