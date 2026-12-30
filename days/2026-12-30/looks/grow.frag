// A potted plant on a sill: leaves unfold one by one and sway on the beat.
// A photo card pinned to a cork board; the scene inside the card is photo(q), q in card units (x -1..1, y -1.15..1.15).
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float fill(float d){ return smoothstep(0.006,-0.006,d); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float leaf(vec2 d, float len){ float t=clamp(d.x/len,0.0,1.0); float w=len*0.30*sin(3.14159*pow(t,0.8)); return max(abs(d.y)-w, max(-d.x,d.x-len)); }
vec3 photo(vec2 q){ float k=exp(-4.0*iBeat.x);
  vec3 col=vec3(0.98,0.80,0.74); col=mix(col,vec3(0.99,0.87,0.80),step(0.5,fract(q.x*3.5)));
  vec2 w=q-vec2(0.0,0.35); col=mix(col,vec3(1.0),smoothstep(0.008,-0.008,max(abs(w.x)-0.70,abs(w.y)-0.74)));
  float pane=max(abs(w.x)-0.63,abs(w.y)-0.67); vec3 sky=mix(vec3(0.80,0.93,0.99),vec3(0.45,0.73,0.93),smoothstep(-0.6,0.6,w.y));
  sky=mix(sky,vec3(1.0),smoothstep(0.0,0.3,snoise2(vec2(w.x*2.0+0.5*sin(iPhase),w.y*4.0))-0.2));
  col=mix(col,sky,smoothstep(0.008,-0.008,pane)); col=mix(col,vec3(1.0),step(min(abs(w.x),abs(w.y)),0.022)*step(pane,0.0));
  float grow=0.55+0.45*(0.5-0.5*cos(iPhase));
  for(int i=0;i<9;i++){ float f=float(i); float side=mod(f,2.0)<1.0?1.0:-1.0; vec2 base=vec2(0.0,-0.32);
    float ang=1.5708-side*(0.25+0.15*floor(f/2.0))+0.07*sin(iPhase*2.0+f)+0.05*k*side; float stem=0.22+0.07*f;
    vec2 tip=base+stem*vec2(cos(ang),sin(ang));
    col=mix(col,vec3(0.13,0.38,0.22),smoothstep(0.016,0.006,seg(q,base,tip)));
    float s=(0.30+0.012*f)*mix(1.0,clamp(grow*1.6-f*0.07,0.0,1.0),step(5.0,f));
    if(s>0.02){ vec2 d=rot(q-tip,-ang); float l=leaf(d,s); vec3 g=mix(vec3(0.16,0.55,0.30),vec3(0.55,0.80,0.28),f/8.0);
      g*=d.y>0.0?1.12:0.92; col=mix(col,g,smoothstep(0.008,-0.008,l)); col=mix(col,vec3(0.85,0.95,0.6),smoothstep(0.009,0.002,abs(d.y))*step(l,-0.01)); } }
  float pot=max(abs(q.x)-0.34-(q.y+0.75)*0.22,abs(q.y+0.55)-0.25); col=mix(col,vec3(0.86,0.40,0.24)*(1.0-0.2*q.x),smoothstep(0.008,-0.008,pot));
  float rim=max(abs(q.x)-0.46,abs(q.y+0.31)-0.06); col=mix(col,vec3(0.95,0.52,0.32),smoothstep(0.008,-0.008,rim));
  col=mix(col,vec3(0.55,0.33,0.25),smoothstep(0.006,-0.006,q.y+0.80)); col=mix(col,vec3(0.72,0.47,0.34),smoothstep(0.006,-0.006,abs(q.y+0.82)-0.035));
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
vec4 effect(vec2 p){ return vec4(card(p,vec3(0.33,0.45,0.30),0.035,vec3(0.92,0.36,0.55)),1.0); }
