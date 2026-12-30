// A trail winding up a mountain to a waving flag; a walker's dots climb it.
// A photo card pinned to a cork board; the scene inside the card is photo(q), q in card units (x -1..1, y -1.15..1.15).
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float fill(float d){ return smoothstep(0.006,-0.006,d); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
vec3 photo(vec2 q){ float k=exp(-4.0*iBeat.x);
  vec3 col=mix(vec3(0.99,0.62,0.45),vec3(0.28,0.20,0.52),smoothstep(-0.3,1.25,q.y));
  for(int i=0;i<30;i++){ float f=float(i); vec2 s=vec2(fract(sin(f*12.9898)*43758.5453)*2.0-1.0,0.55+fract(sin(f*78.233)*12543.123)*0.7); col+=vec3(1.0,0.95,0.8)*smoothstep(0.016,0.0,length(q-s))*(0.5+0.5*sin(iPhase*3.0+f*2.0)); }
  float far=q.y-(0.25-0.55*abs(q.x+0.65)+0.02*snoise2(q*7.0)); col=mix(col,vec3(0.52,0.30,0.52),smoothstep(0.006,-0.006,far));
  float peak=q.y-(0.68-1.05*abs(q.x-0.08)+0.025*snoise2(q*9.0));
  vec3 rock=q.x>0.08+0.05*sin(q.y*9.0)?vec3(0.20,0.14,0.34):vec3(0.34,0.24,0.46);
  float snow=step(0.34+0.05*sin(q.x*26.0),q.y); rock=mix(rock,q.x>0.08?vec3(0.72,0.74,0.92):vec3(1.0,0.97,0.95),snow);
  col=mix(col,rock,smoothstep(0.006,-0.006,peak));
  vec2 pts[5]; pts[0]=vec2(-0.55,-0.85); pts[1]=vec2(0.3,-0.55); pts[2]=vec2(-0.2,-0.18); pts[3]=vec2(0.27,0.18); pts[4]=vec2(0.08,0.66);
  for(int s=0;s<4;s++) for(int j=0;j<7;j++){ float t=(float(j)+0.5)/7.0; vec2 c=mix(pts[s],pts[s+1],t); float idx=float(s*7+j)/28.0;
    float lit=step(fract(iLoop*2.0-idx),0.45); col=mix(col,mix(vec3(0.62,0.55,0.62),vec3(1.0,0.86,0.25),lit),smoothstep(0.008,-0.008,length(q-c)-0.026-0.012*lit)); }
  col=mix(col,vec3(0.12,0.08,0.14),step(abs(q.x-0.08),0.012)*step(0.66,q.y)*step(q.y,1.02));
  vec2 f=q-vec2(0.09,0.91); float wave=0.035*sin(f.x*16.0-iPhase*4.0)*f.x*3.0;
  float flag=max(max(-f.x,f.x-0.36),abs(f.y-wave)-0.10*(1.0-f.x*1.6)); col=mix(col,vec3(0.96,0.22,0.24),smoothstep(0.008,-0.008,flag));
  float hill=q.y-(-0.82+0.14*sin(q.x*2.4+1.0)); col=mix(col,vec3(0.10,0.30,0.28),smoothstep(0.006,-0.006,hill));
  return col+0.05*k*smoothstep(0.6,0.0,length(q-vec2(0.08,0.7))); }
vec3 card(vec2 p, vec3 board, float tilt, vec3 pin){
  float g=snoise2(p*24.0), g2=snoise2(p*61.0+7.0);
  vec3 col=board*(0.93+0.10*g+0.08*g2);
  vec2 c=rot(p-vec2(0.0,-0.5), tilt+0.008*sin(iPhase))/0.86;
  col*=1.0-0.38*smoothstep(0.14,-0.04,box(c-vec2(0.05,-0.07),vec2(0.82,1.12),0.02));
  col=mix(col,vec3(0.98,0.96,0.92)+0.012*g2,fill(box(c,vec2(0.82,1.12),0.02)));
  vec2 q=(c-vec2(0.0,0.11))/0.74;
  col=mix(col,photo(q),fill(box(c-vec2(0.0,0.11),vec2(0.74,0.91),0.01)));
  vec2 h=c-vec2(0.0,1.08);
  col*=1.0-0.35*fill(length(h-vec2(0.05,-0.07))-0.09);
  col=mix(col,pin,fill(length(h)-0.095));
  col=mix(col,vec3(1.0),0.7*fill(length(h-vec2(-0.03,0.03))-0.025));
  return col;
}
vec4 effect(vec2 p){ return vec4(card(p,vec3(0.16,0.42,0.44),0.04,vec3(0.98,0.75,0.15)),1.0); }
