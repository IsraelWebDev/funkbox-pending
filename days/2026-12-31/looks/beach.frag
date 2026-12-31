// A beach from above: a wave washes 2026 off the sand and leaves 2027.
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float arcd(vec2 p, float r, float mid, float h){ float c=cos(mid), s=sin(mid); p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);
  return abs(atan(p.y,p.x))<h ? abs(length(p)-r) : length(vec2(p.x,abs(p.y))-r*vec2(cos(h),sin(h))); }
// distance to the pen line of a digit, 0.5 wide and 1 high
float d2(vec2 p){ return min(arcd(p-vec2(0.0,0.25),0.25,1.13,1.83),min(seg(p,vec2(0.191,0.089),vec2(-0.25,-0.5)),seg(p,vec2(-0.25,-0.5),vec2(0.25,-0.5)))); }
float d0(vec2 p){ return abs(length(vec2(p.x,p.y-clamp(p.y,-0.25,0.25)))-0.25); }
float d6(vec2 p){ return min(abs(length(p-vec2(0.0,-0.25))-0.25),arcd(p-vec2(0.5,-0.25),0.75,2.55,0.6)); }
float d7(vec2 p){ return min(seg(p,vec2(-0.25,0.5),vec2(0.25,0.5)),seg(p,vec2(0.25,0.5),vec2(-0.08,-0.5))); }
float beatPos(){ return iLoop*8.0; }
// 0 while it is still 2026, 1 once it is 2027; back to 2026 before the loop wraps
float turn(float a, float b){ float t=beatPos(); return smoothstep(a,b,t)*(1.0-smoothstep(7.2,7.8,t)); }
float word(vec2 p, float n){ vec2 q=rot(p-vec2(0.0,-0.28),0.05)/0.67; q+=0.012*vec2(snoise2(q*4.0),snoise2(q*4.0+9.0)); float s=0.64;
  float a=min(min(d2(q-vec2(-1.5*s,0.0)),d0(q-vec2(-0.5*s,0.0))),d2(q-vec2(0.5*s,0.0))); vec2 l=q-vec2(1.5*s,0.0); return min(a,n>0.5?d7(l):d6(l)); }
float groove(vec2 p, float n){ float d=word(p,n); return -smoothstep(0.085,0.01,d)+0.55*exp(-pow((d-0.115)/0.028,2.0)); }
float star(vec2 p){ float a=atan(p.y,p.x); float m=cos(a*5.0)*0.5+0.5; return length(p)-0.06-0.11*m*m; }
vec4 effect(vec2 p){ float t=beatPos();
  float w1=smoothstep(0.9,1.7,t)*(1.0-smoothstep(1.8,3.0,t)), w2=smoothstep(6.0,6.9,t)*(1.0-smoothstep(7.0,7.98,t));
  float reach=max(w1,w2); float n=step(1.75,t)*(1.0-step(6.95,t));
  float edge=0.60-1.75*reach+0.05*sin(p.x*4.0+iPhase)+0.03*sin(p.x*9.0-iPhase*2.0)+0.03*snoise2(vec2(p.x*3.0,2.0));
  float e=0.006; float h=groove(p,n); vec2 g=vec2(groove(p+vec2(e,0.0),n)-h,groove(p+vec2(0.0,e),n)-h)/e;
  float grain=snoise2(p*70.0)*0.5+snoise2(p*140.0)*0.5; float dune=snoise2(p*vec2(1.3,2.6)+4.0);
  vec3 sand=vec3(0.93,0.78,0.55)*(0.97+0.045*grain+0.05*dune); float lit=dot(g,normalize(vec2(1.0,-1.0)))*0.030; sand*=clamp(1.0+lit*1.1,0.45,1.35); sand*=1.0+0.16*min(h,0.0);
  float wet=max(smoothstep(1.7,1.9,t)*(1.0-smoothstep(3.0,5.6,t)),smoothstep(6.8,7.0,t)*(1.0-smoothstep(7.6,8.0,t)));
  wet=max(wet*smoothstep(-1.28,-1.08,p.y),smoothstep(-0.18,0.0,p.y-edge+0.05)); sand*=mix(vec3(1.0),vec3(0.74,0.70,0.68),wet);
  vec2 sp=rot(p-vec2(0.62,-1.28),0.3); sand*=1.0-0.35*smoothstep(0.05,-0.02,star(sp-vec2(0.02,-0.03))); float sd=star(sp);
  sand=mix(sand,vec3(0.92,0.38,0.22)*(0.9+0.25*smoothstep(0.0,-0.08,sd)+0.12*step(0.55,sin(length(sp)*110.0))),smoothstep(0.006,-0.006,sd));
  vec2 sh=rot(p-vec2(-0.58,-1.34),-0.4); float sr=length(sh*vec2(1.0,1.15)); float shell=max(sr-0.15,-sh.y-0.10); sand*=1.0-0.3*smoothstep(0.05,-0.02,length((sh-vec2(0.02,-0.03))*vec2(1.0,1.15))-0.15);
  sand=mix(sand,mix(vec3(0.99,0.90,0.86),vec3(0.90,0.60,0.58),0.5+0.5*sin(atan(sh.x,sh.y+0.12)*22.0)),smoothstep(0.006,-0.006,shell));
  float dep=p.y-edge; vec3 sea=mix(vec3(0.45,0.86,0.82),vec3(0.03,0.42,0.62),smoothstep(0.0,1.3,dep));
  float ca=abs(snoise3(vec3(p*3.2,0.0)+0.35*vec3(cos(iPhase),sin(iPhase),sin(iPhase)))); sea+=0.16*smoothstep(0.12,0.0,ca);
  float op=smoothstep(0.0,0.02,dep)*mix(0.55,1.0,smoothstep(0.0,0.45,dep)); vec3 col=mix(sand,sea,op);
  float fo=snoise2(p*vec2(9.0,12.0)+vec2(0.0,reach*4.0)); float foam=smoothstep(0.085,0.03,abs(dep-0.03)+0.03*fo); foam=max(foam,0.65*smoothstep(0.05,0.0,abs(dep-0.24-0.05*fo)-0.004)*step(0.0,fo+0.35));
  col=mix(col,vec3(1.0),foam*0.95); return vec4(col,1.0); }
