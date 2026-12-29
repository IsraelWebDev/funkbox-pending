// Sunrise over a row of little houses: the sun climbs and settles, windows blink on the beat.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
void ink(inout vec3 c, float d, vec3 a){ c=mix(c,a,fill(d)); }
void outl(inout vec3 c, float d, vec3 a){ ink(c,d-0.022,vec3(0.08,0.06,0.12)); ink(c,d,a); }
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec3 c=mix(vec3(1.0,0.75,0.45),vec3(0.98,0.5,0.55),smoothstep(-0.2,1.6,p.y));
  vec2 s=p-vec2(0.0,0.18+0.12*sin(iPhase));
  float a=atan(s.y,s.x)+iPhase/2.0*0.0+iLoop*6.28318/12.0; float r=length(s);
  if(r>0.6 && r<0.86+0.08*k && fract(a/6.28318*12.0)<0.45) ink(c,-0.01,vec3(1.0,0.88,0.4));
  outl(c,r-0.46,vec3(1.0,0.9,0.3));
  for(int i=0;i<2;i++){ vec2 o=vec2(mod(float(i)*1.5+iLoop*3.0,3.0)-1.5,1.05-0.2*float(i)); outl(c,min(length(p-o)-0.13,length(p-o-vec2(0.15,-0.04))-0.09),vec3(1.0)); }
  outl(c,p.y-(-0.12+0.1*sin(p.x*3.0)),vec3(0.45,0.66,0.45));
  for(int i=0;i<4;i++){ float f=float(i); float x=-0.72+0.48*f; float h=0.17+0.07*mod(f,2.0); float y=-0.56;
    vec2 q=p-vec2(x,y); outl(c,box(q-vec2(0.0,h),vec2(0.18,h),0.01),mod(f,2.0)<0.5?vec3(0.98,0.95,0.85):vec3(0.55,0.75,0.95));
    float roof=max(abs(q.x)*0.75+(q.y-2.0*h-0.2)*0.66,-(q.y-2.0*h)); outl(c,roof,vec3(0.85,0.25,0.22));
    float on=step(0.5,fract((iBeat.z+f)*0.5)); outl(c,box(q-vec2(0.0,h*1.25),vec2(0.06,0.06),0.01),mix(vec3(0.25,0.22,0.4),vec3(1.0,0.85,0.3),on)); }
  outl(c,p.y+0.56,vec3(0.35,0.55,0.35));
  return vec4(c,1.0); }
