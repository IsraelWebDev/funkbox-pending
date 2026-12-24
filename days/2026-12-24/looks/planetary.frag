// A planetary gearbox in candy plastic: sun 12 teeth, three planets of 12, a fixed ring of 36. A third of a carrier turn per loop.
float hx(vec2 p,float r){ p=abs(p); return max(p.x*0.866025+p.y*0.5,p.y)-r; }
float gear(vec2 p,float N,float R,float a){ float an=atan(p.y,p.x)-a; float c=cos(N*an); return (length(p)-R-0.052*clamp(c*1.9,-1.0,1.0))*0.72; }
float ex(float d,float z,float h,float r){ vec2 w=vec2(d+r,abs(z)-h+r); return min(max(w.x,w.y),0.0)+length(max(w,0.0))-r; }
const float U=0.30; float gC;
vec2 map(vec3 p){ vec2 r=vec2(p.z+0.24,0.0); float ts=4.0*gC; vec2 q=p.xy;
  float s=max(gear(q,12.0,U,ts),-hx(rot(q,ts),0.10)); float d=ex(s,p.z-0.04,0.17,0.022); if(d<r.x) r=vec2(d,1.0);
  float a=atan(q.y,q.x)-gC; float i=floor(a/2.0943951+0.5); float al=gC+i*2.0943951; vec2 c=2.0*U*vec2(cos(al),sin(al)); float tp=2.0*al-ts+3.14159265-0.2617994;
  vec2 v=q-c; float pl=gear(v,12.0,U,tp); vec2 hv=rot(v,tp); float ha=mod(atan(hv.y,hv.x),1.0471976)-0.5235988; pl=max(pl,-(length(length(v)*vec2(cos(ha),sin(ha))-vec2(0.165,0.0))-0.038)); d=ex(pl,p.z,0.13,0.018); if(d<r.x) r=vec2(d,2.0);
  d=ex(length(v)-0.062,p.z-0.03,0.20,0.02); if(d<r.x) r=vec2(d,4.0);
  float an=atan(q.y,q.x); float inr=(length(q)-3.0*U+0.052*clamp(cos(36.0*an)*1.9,-1.0,1.0))*0.72; float rg=max(length(q)-1.13,-inr); d=ex(rg,p.z,0.17,0.022); if(d<r.x) r=vec2(d,3.0);
  float b=mod(an,1.0471976)-0.5235988; vec2 bb=length(q)*vec2(cos(b),sin(b))-vec2(1.04,0.0); d=ex(hx(bb,0.045),p.z-0.18,0.045,0.01); if(d<r.x) r=vec2(d,4.0);
  return r; }
vec3 nor(vec3 p){ vec2 e=vec2(0.002,-0.002); return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
vec4 effect(vec2 p){ gC=iPhase/3.0; float k=exp(-4.0*iBeat.x); float sw=0.10*sin(iPhase); vec3 ro=vec3(1.1+sw,-3.6,4.4), ta=vec3(0.0,-0.02,0.0); vec3 f=normalize(ta-ro),rt=normalize(cross(f,vec3(0,0,1))),u=cross(rt,f);
  vec3 rd=normalize(f*4.6+p.x*rt+p.y*u); float t=(0.26-ro.z)/rd.z; vec2 h=vec2(0); for(int i=0;i<60;i++){ h=map(ro+rd*t); if(h.x<0.0015)break; t+=h.x*0.85; if(t>12.0)break; }
  vec3 q=ro+rd*t,n=nor(q); vec3 L=normalize(vec3(-0.55,0.45,0.85)); float sh=1.0,st=0.03; for(int i=0;i<18;i++){ float d=map(q+n*0.008+L*st).x; sh=min(sh,9.0*d/st); st+=clamp(d,0.025,0.12); if(sh<0.01||st>0.9)break; } sh=clamp(sh,0.0,1.0);
  float ao=0.35+0.65*clamp(map(q+n*0.12).x/0.12,0.0,1.0); vec3 al=h.y==0.0?mix(vec3(0.99,0.62,0.70),vec3(0.99,0.74,0.62),0.5+0.35*q.y):h.y==1.0?mix(vec3(1.0,0.80,0.16),vec3(1.0,0.95,0.6),0.6*k):h.y==2.0?vec3(0.10,0.74,0.70):h.y==3.0?vec3(0.50,0.30,0.86):vec3(1.0,0.97,0.93);
  vec3 col=al*(0.80*max(dot(n,L),0.0)*sh+0.36*ao*(0.6+0.4*n.z)+0.06); vec3 hv=normalize(L-rd); float sp=pow(max(dot(n,hv),0.0),70.0)*sh; if(h.y>0.0) col+=0.45*sp+0.10*pow(1.0-max(dot(n,-rd),0.0),3.0); 
  return vec4(pow(clamp(col,0.0,1.0),vec3(0.85)),1.0); }
