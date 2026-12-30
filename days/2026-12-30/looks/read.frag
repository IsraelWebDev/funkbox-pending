// A night desk: a lamp's cone of light over a stack of books, pages lifting and steam from a mug.
// A photo card pinned to a cork board; the scene inside the card is photo(q), q in card units (x -1..1, y -1.15..1.15).
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float fill(float d){ return smoothstep(0.006,-0.006,d); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
vec3 photo(vec2 q){ float k=exp(-4.0*iBeat.x);
  vec3 col=mix(vec3(0.05,0.10,0.22),vec3(0.09,0.18,0.34),q.y*0.5+0.5);
  float cone=max(abs(q.x-0.30+(q.y-0.6)*0.05)-0.16-(0.6-q.y)*0.50,q.y-0.6); col=mix(col,col+vec3(0.50,0.36,0.13),(0.75+0.25*k)*smoothstep(0.08,-0.08,cone));
  col=mix(col,vec3(0.12,0.62,0.58),smoothstep(0.008,-0.008,max(length((q-vec2(0.30,0.60))*vec2(1.0,1.25))-0.30,0.60-q.y)));
  col=mix(col,vec3(1.0,0.94,0.65),smoothstep(0.008,-0.008,length((q-vec2(0.30,0.60))*vec2(1.0,2.5))-0.19));
  col=mix(col,vec3(0.75,0.72,0.66),smoothstep(0.02,0.01,min(seg(q,vec2(0.30,0.85),vec2(0.82,1.0)),seg(q,vec2(0.82,1.0),vec2(0.82,-0.62)))));
  vec3 cols[5]; cols[0]=vec3(0.90,0.30,0.28); cols[1]=vec3(0.96,0.73,0.24); cols[2]=vec3(0.22,0.66,0.52); cols[3]=vec3(0.58,0.40,0.78); cols[4]=vec3(0.93,0.50,0.30);
  for(int i=0;i<5;i++){ float f=float(i); vec2 c=vec2(-0.22+0.09*sin(f*2.7)+0.012*sin(iPhase*2.0+f)*k,-0.56+f*0.17); vec2 h=vec2(0.56-0.05*f,0.075);
    float d=max(abs(q.x-c.x)-h.x,abs(q.y-c.y)-h.y); col=mix(col,cols[i],smoothstep(0.008,-0.008,d));
    col=mix(col,vec3(0.97,0.93,0.82),step(d,0.0)*step(h.x-0.13,q.x-c.x)*step(abs(q.y-c.y),0.048));
    col=mix(col,vec3(1.0,0.9,0.6),step(d,0.0)*step(abs(q.x-c.x+h.x-0.14),0.018)); }
  vec2 o=q-vec2(-0.28,0.30);
  for(int i=0;i<2;i++){ float s=i==0?-1.0:1.0; vec2 a=vec2(o.x*s,o.y); float lift=0.09*a.x*a.x*4.0+0.04*sin(a.x*7.0); float pg=max(max(-a.x,a.x-0.46),abs(a.y-lift+0.02)-0.075);
    col=mix(col,vec3(0.99,0.96,0.86),smoothstep(0.008,-0.008,pg)); for(int j=0;j<3;j++) col=mix(col,vec3(0.45,0.45,0.55),step(abs(a.y-lift+0.06-0.045*float(j)),0.006)*step(0.06,a.x)*step(a.x,0.40)); }
  float fl=fract(iLoop*4.0); float an=fl*3.14159; vec2 tip=0.44*vec2(cos(an),0.75*sin(an)+0.05); col=mix(col,vec3(1.0,0.98,0.9),smoothstep(0.022,0.010,seg(o,vec2(0.0),tip))*step(0.02,fl));
  float mug=max(abs(q.x-0.56)-0.14,abs(q.y+0.48)-0.16); col=mix(col,vec3(0.95,0.93,0.90),smoothstep(0.008,-0.008,min(mug,abs(length(q-vec2(0.71,-0.48))-0.08)-0.022)));
  for(int i=0;i<3;i++){ float f=float(i); float x=0.49+0.07*f+0.035*sin(q.y*14.0-iPhase*3.0+f*2.0); col=mix(col,vec3(0.85,0.88,0.95),0.45*smoothstep(0.018,0.0,abs(q.x-x))*smoothstep(-0.30,-0.22,q.y)*smoothstep(0.12,-0.14,q.y)); }
  col=mix(col,vec3(0.36,0.20,0.16),smoothstep(0.006,-0.006,q.y+0.64)); col=mix(col,vec3(0.52,0.31,0.22),smoothstep(0.006,-0.006,abs(q.y+0.66)-0.03));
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
vec4 effect(vec2 p){ return vec4(card(p,vec3(0.62,0.22,0.24),-0.035,vec3(0.20,0.55,0.90)),1.0); }
