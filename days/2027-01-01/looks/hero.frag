// One red umbrella on a flat yellow wall: it turns on its handle and rain runs off the hem.
// Two of the eight panels pass per loop, so red lands on red.
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float h1(float x){ return fract(sin(x*91.7)*4375.5); }
float S(float d){ return smoothstep(0.005,-0.005,d); }
const float R=0.80;
vec4 effect(vec2 p){ vec3 wall=vec3(0.99,0.76,0.16); vec3 col=wall; float sun=length(p-vec2(0.0,0.10)); col=mix(col,vec3(1.0,0.85,0.36),S(sun-0.98));
  float tilt=0.10+0.05*sin(iPhase); vec2 q=rot(p-vec2(0.0,-0.02+0.015*sin(iPhase*2.0)),-tilt);
  // rain is a slanted dash pattern that stops under the canopy
  vec2 g=vec2(p.x*7.0,p.y*1.6+iLoop*4.0); float id=floor(g.x); g.y+=h1(id)*4.0; float row=mod(floor(g.y),4.0); float dry=step(abs(q.x),R*0.97)*step(q.y,0.30);
  float wr=max(abs(fract(g.x)-0.5)/7.0-0.007,abs(fract(g.y)-0.5)/1.6-0.085); col=mix(col,vec3(0.14,0.42,0.62),S(wr)*step(0.35,h1(id*3.1+row))*(1.0-dry));
  // handle
  float pole=max(abs(q.x)-0.020,abs(q.y+0.18)-0.72); col=mix(col,vec3(0.20,0.12,0.10),S(pole)); vec2 hk=q-vec2(0.13,-0.90); float hook=abs(length(hk)-0.13)-0.036; hook=hk.y<0.0?hook:min(length(hk-vec2(0.13,0.0)),length(hk+vec2(0.13,0.0)))-0.036; hook=min(hook,seg(q,vec2(0.0,-0.72),vec2(0.0,-0.90))-0.036); col=mix(col,vec3(0.48,0.22,0.12),S(hook)); col=mix(col,vec3(0.74,0.40,0.22),S(hook+0.024));
  // canopy: half an ellipse whose seams are meridians of a turning dome
  vec2 c=q-vec2(0.0,0.10); float ex=c.x/R; float top=0.74*sqrt(max(0.0,1.0-ex*ex)); float spin=iPhase/4.0; 
  float lat=clamp(c.y/0.74,0.0,0.999); float w=sqrt(1.0-lat*lat); float s=clamp(c.x/(R*w),-1.0,1.0); float lon=asin(s)+spin*1.0; float n=lon/0.7853982; float fr=fract(n), ix=mod(floor(n),8.0);
  float lon0=asin(clamp(ex,-1.0,1.0))+spin; float ff=fract(lon0/0.7853982); float hem=0.085*sin(ff*3.14159)*sqrt(max(0.0,1.0-ex*ex*0.8));
  // inside of the far side, seen under the hem
  float inner=max(length(c*vec2(1.0/R,1.0/0.10))-1.0,c.y-0.01); col=mix(col,vec3(0.45,0.05,0.07),S(inner*0.1));
  float gap=max(max(c.y-top,-c.y),abs(c.x)-R); col=mix(col,vec3(0.45,0.05,0.07)*(0.75+2.5*max(c.y,0.0)),S(gap));
  float can=max(c.y-top,hem-c.y); can=max(can,abs(c.x)-R);
  vec3 red=vec3(0.88,0.14,0.13); vec3 pan=mix(red,vec3(0.99,0.95,0.87),step(0.5,mod(ix,2.0))); float sh=0.72+0.34*cos(asin(s)+0.55)+0.06*lat; pan*=clamp(sh,0.5,1.08); pan*=1.0-0.35*S((min(fr,1.0-fr)*w-0.018)*0.6);
  col=mix(col,pan,S(can)); col=mix(col,vec3(0.20,0.12,0.10),S(seg(q,vec2(0.0,0.84),vec2(0.0,0.95))-0.018));
  for(int i=0;i<5;i++){ float f=float(i); float x=(f-2.0)/2.0*0.76; float t=fract(iLoop*2.0+h1(f+2.0)); vec2 d=q-vec2(x,0.07-1.2*t*t); float dr=length(vec2(d.x*1.5,d.y*(d.y>0.0?0.75:1.2)))-0.036; col=mix(col,vec3(0.14,0.42,0.62),S(dr)); }
  return vec4(col,1.0); }
