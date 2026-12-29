// A paper boat on night waves under a moon: the sea rolls, the boat rocks, rain falls.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
void ink(inout vec3 c, float d, vec3 a){ c=mix(c,a,fill(d)); }
void outl(inout vec3 c, float d, vec3 a){ ink(c,d-0.022,vec3(0.08,0.06,0.12)); ink(c,d,a); }
float wave(float x,float i){ return 0.09*sin(6.28318*(x*0.8+iLoop*(1.0+i))+i*1.7)+0.03*sin(6.28318*(x*2.0-iLoop*2.0)+i); }
float tri(vec2 p, vec2 a, vec2 b, vec2 c){
  vec2 e0=b-a,e1=c-b,e2=a-c,v0=p-a,v1=p-b,v2=p-c;
  vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.0,1.0), q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.0,1.0), q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.0,1.0);
  float s=sign(e0.x*e2.y-e0.y*e2.x);
  vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));
  return -sqrt(d.x)*sign(d.y); }
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec3 c=vec3(0.2,0.2,0.5);
  float md=length(p-vec2(0.45,1.05))-0.27-0.02*k; outl(c,md,vec3(1.0,0.92,0.55));
  ink(c,length(p-vec2(0.38,1.12))-0.06,vec3(0.95,0.72,0.35)); ink(c,length(p-vec2(0.55,0.95))-0.045,vec3(0.95,0.72,0.35));
  vec2 g=vec2(p.x*7.0+p.y*1.5, p.y*2.2+iLoop*8.0); vec2 id=floor(g); id.y=mod(id.y,8.0);
  float h=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);
  if(h<0.22) ink(c,max(abs(fract(g.x)-0.5)-0.06,abs(fract(g.y)-0.5)-0.3),vec3(0.65,0.8,1.0));
  outl(c,p.y-(-0.02+wave(p.x,0.0)),vec3(0.2,0.45,0.75));
  float by=-0.05+wave(0.0,1.0)*0.9; float a=0.14*sin(iPhase*2.0);
  vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*(p-vec2(0.0,by));
  outl(c,tri(q,vec2(0.0,0.72),vec2(-0.3,0.12),vec2(0.0,0.12)),vec3(1.0,0.98,0.92));
  outl(c,tri(q,vec2(0.0,0.72),vec2(0.3,0.12),vec2(0.0,0.12)),vec3(0.82,0.8,0.86));
  float hull=min(tri(q,vec2(-0.72,0.14),vec2(0.72,0.14),vec2(-0.34,-0.22)), tri(q,vec2(0.72,0.14),vec2(0.34,-0.22),vec2(-0.34,-0.22)));
  outl(c,hull,vec3(0.98,0.95,0.88)); ink(c,max(hull+0.02,q.y+0.1),vec3(0.9,0.35,0.3));
  outl(c,p.y-(-0.24+wave(p.x,1.0)),vec3(0.16,0.62,0.72));
  outl(c,p.y-(-0.62+wave(p.x,2.0)),vec3(0.1,0.4,0.6));
  outl(c,p.y-(-1.1+wave(p.x,3.0)),vec3(0.08,0.24,0.45));
  return vec4(c,1.0); }
