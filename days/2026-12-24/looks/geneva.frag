// A Geneva drive as an ink drawing on cream paper: the pin turns steadily, the cross jumps a quarter turn every second beat.
float ap(float d){ return smoothstep(0.004,-0.004,d); }
float ln(float d,float w){ return smoothstep(w+0.004,w-0.003,abs(d)); }
float hat(vec2 p,float a,float f){ vec2 q=rot(p,a); return smoothstep(0.32,0.18,abs(fract(q.x*f)-0.5)); }
const float A=0.70, D=0.98995;
float cross4(vec2 p){ float d=length(p)-A*0.985; vec2 q=abs(p); if(q.y>q.x) q=q.yx; d=max(d,-(max(abs(q.y)-0.062,D-A-q.x)+0.0)); d=max(d,-(length(q-vec2(D-A,0.0))-0.062)); vec2 c=abs(p)-D*0.70711; d=max(d,-(length(c)-0.475)); return d; }
vec4 effect(vec2 p){ vec3 paper=vec3(0.965,0.925,0.835), ink=vec3(0.10,0.12,0.30), coral=vec3(0.95,0.36,0.27), mus=vec3(0.96,0.72,0.24);
  float k=exp(-5.0*iBeat.x); vec3 col=paper+0.012*snoise2(p*60.0); vec2 g=abs(fract(p*8.0)-0.5); col=mix(col,vec3(0.45,0.62,0.78),0.16*smoothstep(0.47,0.5,max(g.x,g.y))); vec2 g2=abs(fract(p*2.0)-0.5); col=mix(col,vec3(0.45,0.62,0.78),0.28*smoothstep(0.49,0.5,max(g2.x,g2.y)));
  vec2 W=vec2(0.0,0.24), C=vec2(0.0,0.24-D); float ph=mod(iPhase*2.0+3.14159265,6.2831853)-3.14159265; float jig=0.0;
  float ps=0.7853982; if(abs(ph)<0.7853982) ps=-atan(A*sin(ph),D-A*cos(ph)); 
  vec2 w=rot(p-W,ps), c=p-C; vec2 cr=rot(c,ph);
  col=mix(col,ink,0.55*ln(p.x,0.0022)*step(0.35,fract(p.y*9.0))); col=mix(col,ink,0.55*ln(p.y-W.y,0.0022)*step(0.35,fract(p.x*9.0))); col=mix(col,ink,0.55*ln(p.y-C.y,0.0022)*step(0.35,fract(p.x*9.0)));
  col=mix(col,ink,0.5*ln(length(c)-A,0.003)*step(0.4,fract(atan(c.y,c.x)*5.72958)));
  float pl=length(c)-0.80; vec2 o=vec2(0.045,-0.05); col=mix(col,ink,0.55*ap(length(c-o)-0.80)*hat(p,0.8,34.0));
  col=mix(col,mus,ap(pl)); col=mix(col,mus*0.80,ap(pl)*hat(c,0.8,30.0)*smoothstep(-0.2,0.7,dot(c,vec2(0.7,-0.7)))*0.8); col=mix(col,ink,ln(pl,0.009));
  float lk=max(length(c)-0.455,-(length(cr-vec2(0.0,D))-0.735)); col=mix(col,ink,0.35*ap(max(length(c-o*0.6)-0.455,-(length(rot(c-o*0.6,ph)-vec2(0.0,D))-0.735)))); col=mix(col,paper*0.98,ap(lk)); col=mix(col,ink,0.35*ap(lk)*hat(cr,-0.8,26.0)); col=mix(col,ink,ln(lk,0.009));
  float ws=cross4(rot(p-W-o,ps)); col=mix(col,ink,0.42*ap(ws)*hat(p,0.8,34.0)); float wd=cross4(w); vec3 cc=mix(coral,vec3(1.0,0.62,0.45),0.7*k*step(abs(ph),1.6)); col=mix(col,cc,ap(wd)); col=mix(col,coral*0.72,ap(wd)*hat(p,0.8,30.0)*smoothstep(-0.1,0.7,dot(p-W,vec2(0.7,-0.7)))*0.8); col=mix(col,ink,ln(wd,0.010));
  col=mix(col,ink,ln(length(w)-0.205,0.005)); col=mix(col,paper,ap(length(w)-0.13)); col=mix(col,ink,ln(length(w)-0.13,0.008)); vec2 kw=abs(w); if(kw.y>kw.x)kw=kw.yx; col=mix(col,ink,ap(length(w)-0.045));
  vec2 pin=cr-vec2(0.0,A); col=mix(col,ink,ap(length(pin)-0.062)); col=mix(col,vec3(0.36,0.66,0.86),ap(length(pin)-0.047)); col=mix(col,vec3(1),ap(length(pin-vec2(-0.012,0.014))-0.013));
  col=mix(col,ink,ln(length(c)-0.10,0.008)); col=mix(col,ink,ap(length(c)-0.035));
  float an=atan(-c.x,c.y); float rr=length(c)-0.92; col=mix(col,ink,ln(rr,0.005)*step(1.2,abs(an))*step(abs(an),2.6)); 
  for(int i=0;i<2;i++){ float e=i==0?1.2:-2.6; vec2 q=rot(vec2(-c.x,c.y),e)-vec2(0.0,0.92); q.x=-q.x; col=mix(col,ink,ap(max(abs(q.y)-0.35*(0.09-q.x)*step(0.0,q.x),max(-q.x,q.x-0.09)))*step(0.0,q.x)); }
  float bd=max(abs(p.x)-0.93,abs(p.y)-1.70); col=mix(col,ink,ln(bd,0.005)+ln(bd+0.03,0.0025));
  return vec4(col,1.0); }
