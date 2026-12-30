// A sailboat rocking on a striped sea, gulls and a sun that swells on the beat.
// A photo card pinned to a cork board; the scene inside the card is photo(q), q in card units (x -1..1, y -1.15..1.15).
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float fill(float d){ return smoothstep(0.006,-0.006,d); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
vec3 photo(vec2 q){ float k=exp(-4.0*iBeat.x);
  vec3 col=mix(vec3(1.0,0.80,0.55),vec3(0.30,0.66,0.93),smoothstep(-0.2,1.2,q.y));
  float r=length(q-vec2(0.45,0.55)); col=mix(col,vec3(1.0,0.90,0.40),smoothstep(0.008,-0.008,r-0.26-0.03*k));
  col+=vec3(0.25,0.18,0.05)*exp(-5.0*max(r-0.26,0.0))*(0.4+0.6*k);
  for(int i=0;i<3;i++){ float f=float(i); vec2 c=vec2(mod(f*0.8+iLoop*2.4,2.4)-1.2,0.78+0.12*sin(f*3.0+iPhase)); vec2 d=q-c;
    float w=abs(d.y-0.05*sin(iPhase*4.0+f)*abs(d.x)*9.0+1.6*d.x*d.x-0.0); col=mix(col,vec3(0.15,0.2,0.3),smoothstep(0.018,0.006,w)*step(abs(d.x),0.11)); }
  vec2 b=rot(q-vec2(-0.12+0.08*sin(iPhase),-0.22+0.04*sin(iPhase*2.0)),0.07*sin(iPhase*2.0));
  col=mix(col,vec3(0.25,0.12,0.10),step(abs(b.x-0.02),0.012)*step(0.0,b.y)*step(b.y,0.98));
  float main_=max(max(-b.x,b.y-0.95+b.x*1.7),0.12-b.y); col=mix(col,vec3(0.99,0.98,0.95),smoothstep(0.008,-0.008,main_));
  float jib=max(max(b.x-0.05,0.14-b.y),b.y-0.78-(b.x-0.05)*1.6); col=mix(col,vec3(0.95,0.30,0.28),smoothstep(0.008,-0.008,jib));
  float hull=max(max(b.y-0.06,-0.18-b.y),abs(b.x)-0.42-(b.y)*0.9); col=mix(col,vec3(0.72,0.18,0.16),smoothstep(0.008,-0.008,hull));
  for(int i=0;i<6;i++){ float f=float(i); float y=-0.28-f*0.19+0.04*sin(q.x*(5.0-f*0.4)+iPhase*(mod(f,2.0)<1.0?1.0:-1.0)*2.0+f*1.7);
    vec3 w=mix(vec3(0.20,0.62,0.72),vec3(0.03,0.18,0.42),f/5.0); if(mod(f,2.0)>0.5) w*=1.14;
    col=mix(col,w,smoothstep(0.006,-0.006,q.y-y)); col=mix(col,vec3(0.92,0.98,1.0),0.7*smoothstep(0.022,0.004,abs(q.y-y))); }
  return col; }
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
vec4 effect(vec2 p){ return vec4(card(p,vec3(0.76,0.52,0.30),-0.045,vec3(0.90,0.20,0.22)),1.0); }
