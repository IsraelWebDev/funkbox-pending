// A neon sign on a wet brick wall: the 6 flickers out and the 7 lights up.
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
vec3 tube(float d, vec3 c, float on){ vec3 col=c*on*(0.022/(d*d*6.0+0.02)*0.55+0.35*exp(-5.0*d)); col+=vec3(1.0,0.95,0.92)*on*smoothstep(0.028,0.012,d);
  return col; }
vec3 wall(vec2 p){ vec2 b=p*vec2(3.2,7.0); float row=floor(b.y); b.x+=0.5*mod(row,2.0); vec2 f=fract(b), id=floor(b);
  float m=smoothstep(0.0,0.05,min(f.x,1.0-f.x))*smoothstep(0.0,0.11,min(f.y,1.0-f.y)); float h=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);
  return mix(vec3(0.05,0.045,0.06),vec3(0.24,0.12,0.13)*(0.65+0.6*h)+0.02*snoise2(p*18.0),m); }
vec3 scene(vec2 p){ float k=exp(-4.0*iBeat.x), t=beatPos();
  vec3 w=wall(p); vec2 q=(p-vec2(0.0,-0.1))/0.74; vec3 L=vec3(0.0); vec3 pink=vec3(1.0,0.16,0.42), cy=vec3(0.10,0.85,1.0);
  float s=0.62; float a=min(min(d2(q-vec2(-1.5*s,0.0)),d0(q-vec2(-0.5*s,0.0))),d2(q-vec2(0.5*s,0.0)));
  float n=turn(1.9,2.0); float fl=step(0.35,fract(sin(floor(t*8.0)*91.7)*437.5));
  float on7=n*((t<2.6)?fl:1.0), on6=(1.0-n)*((t>1.2&&t<2.0)?fl:1.0);
  float e6=d6(q-vec2(1.5*s,0.0)), e7=d7(q-vec2(1.5*s,0.0));
  float dark=min(e6,e7); w=mix(w,vec3(0.30,0.32,0.36),0.75*smoothstep(0.026,0.018,dark));
  L+=tube(a,pink,0.9+0.1*k)+tube(e6,vec3(1.0,0.62,0.12),on6)+tube(e7,cy,on7);
  vec2 r=abs(p-vec2(0.0,-0.1))-vec2(0.90,0.56); float bx=abs(length(max(r+0.12,0.0))+min(max(r.x,r.y)+0.12,0.0)-0.12);
  L+=tube(bx*1.35,vec3(0.45,0.25,1.0),0.55+0.45*k);
  for(int i=0;i<2;i++){ float x=i==0?-0.6:0.6; w=mix(w,vec3(0.08),smoothstep(0.018,0.010,abs(p.x-x))*step(0.46,p.y)); }
  vec3 amb=mix(vec3(1.0,0.45,0.25),vec3(0.35,0.75,1.0),on7)*exp(-0.9*length(p-vec2(0.0,-0.1)));
  return w*(0.35+2.2*amb+1.2*L)+L*0.85; }
vec4 effect(vec2 p){ float g=-1.12; vec3 c;
  if(p.y>g) c=scene(p); else { float dep=g-p.y; vec2 q=vec2(p.x,2.0*g-p.y+0.25*dep);
    q.x+=0.03*sin(p.y*46.0+iPhase*2.0)*(0.4+dep)+0.012*snoise2(vec2(p.x*5.0,p.y*30.0)); c=scene(q)*vec3(0.42,0.45,0.55)*(1.0-0.5*dep); c+=vec3(0.02,0.02,0.04); }
  return vec4(c/(1.0+0.35*c),1.0); }
