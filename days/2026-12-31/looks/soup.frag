// A bowl of tomato soup: the noodle 6 sinks and a noodle 7 floats up.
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
float S(float d){ return smoothstep(0.006,-0.006,d); }
vec3 noodle(vec3 col, float d, float up){ float r=0.066; if(up<=0.01) return col; float rr=r*mix(0.55,1.0,up); vec3 c=col*(1.0-0.40*up*smoothstep(0.06,-0.03,d-rr-0.01));
  float z=sqrt(max(0.0,1.0-(d/rr)*(d/rr))); vec3 n=mix(vec3(0.86,0.62,0.26),vec3(1.0,0.90,0.60),z); n+=0.18*smoothstep(0.93,1.0,z); return mix(c,mix(col,n,up),smoothstep(0.008,-0.008,d-rr)); }
vec4 effect(vec2 p){ float k=exp(-4.0*iBeat.x), t=beatPos();
  vec2 ch=fract(p*2.2+0.5)-0.5; vec2 st=step(vec2(0.0),ch); float ck=0.5*(st.x+st.y); vec3 col=mix(vec3(0.97,0.96,0.92),vec3(0.16,0.42,0.66),ck); col*=0.97+0.03*sin(p.x*170.0)*sin(p.y*170.0);
  vec2 c=p-vec2(0.0,-0.25); float r=length(c); col*=1.0-0.45*smoothstep(0.18,-0.05,length(c-vec2(0.05,-0.10))-0.97);
  // spoon under the rim
  vec2 s=rot(p-vec2(0.62,-1.42),0.35); 
  col=mix(col,vec3(0.99,0.97,0.93),S(r-0.97)); col=mix(col,vec3(0.86,0.83,0.78),S(r-0.90)*smoothstep(-0.6,0.8,-c.y/r+0.2)); col=mix(col,vec3(0.90,0.62,0.18),S(abs(r-0.935)-0.010));
  vec3 soup=mix(vec3(0.93,0.30,0.10),vec3(0.76,0.16,0.06),smoothstep(0.1,0.88,r)); float sw=snoise3(vec3(c*2.4,0.0)+0.4*vec3(cos(iPhase),sin(iPhase),0.0)); soup+=vec3(0.10,0.06,0.02)*smoothstep(0.1,0.7,sw);
  float rp=length(c-vec2(0.60,0.0)); float age=clamp((t-1.7)/2.2,0.0,1.0); soup+=0.20*exp(-pow((rp-0.65*age)/0.035,2.0))*(1.0-age)*step(0.001,age); 
  soup*=1.0-0.35*smoothstep(0.10,0.0,abs(r-0.88))*step(c.y,3.0); 
  for(int i=0;i<16;i++){ float f=float(i); float a=f*2.399+0.10*sin(iPhase+f); float rr=0.32+0.52*fract(f*0.618); vec2 q=c-rr*vec2(cos(a),sin(a)); if(abs(rr*sin(a))<0.33) continue; q=rot(q,f+0.3*sin(iPhase+f*2.0));
     if(mod(f,3.0)<1.0){ float leaf=length(vec2(q.x,abs(q.y)+0.055))-0.095; soup*=1.0-0.25*smoothstep(0.03,-0.01,leaf); soup=mix(soup,mix(vec3(0.16,0.46,0.14),vec3(0.34,0.66,0.22),step(0.0,q.y)),S(leaf)); soup=mix(soup,vec3(0.6,0.8,0.4),S(max(abs(q.y)-0.003,leaf))); }
     else { float o=abs(length(q)-0.040); soup=noodle(soup,o*2.6,0.95); } }
  vec2 q=(c-vec2(0.0,0.012*sin(iPhase)))/0.60; float sp=0.58; float n1=turn(1.7,2.5), dn=1.0-smoothstep(1.0,1.8,t)+smoothstep(7.3,7.95,t);
  vec2 bo=vec2(0.012*sin(iPhase*2.0),0.02*k);
  soup=noodle(soup,d2(rot(q-vec2(-1.5*sp,0.0),0.05*sin(iPhase))+bo),1.0); soup=noodle(soup,d0(rot(q-vec2(-0.5*sp,0.0),-0.05*sin(iPhase+1.0))-bo),1.0); soup=noodle(soup,d2(rot(q-vec2(0.5*sp,0.0),0.05*sin(iPhase+2.0))+bo),1.0);
  soup=noodle(soup,d6(q-vec2(1.5*sp,0.0)),clamp(dn,0.0,1.0)); soup=noodle(soup,d7(q-vec2(1.5*sp,0.0)),n1);
  col=mix(col,soup,S(r-0.87)); 
  float stm=snoise2(vec2(p.x*2.2,p.y*1.1)+0.35*vec2(cos(iPhase),sin(iPhase))); col=mix(col,vec3(1.0),0.13*smoothstep(0.2,0.9,stm)*S(r-0.95));
  return vec4(col,1.0); }
