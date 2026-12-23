// A record player seen from above, printed-poster flat: one turn of the record per loop, the arm nods on the beat.
float rbox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0)); }
float aa(float d){ return smoothstep(0.004,-0.004,d); }
vec4 effect(vec2 p){
  float k=exp(-5.0*iBeat.x);
  vec3 red=vec3(0.88,0.23,0.16), cream=vec3(0.98,0.91,0.77), ink=vec3(0.09,0.08,0.10), gold=vec3(0.98,0.70,0.16), teal=vec3(0.05,0.47,0.47);
  vec3 col=red;
  vec2 o=vec2(0.0,-0.52);                                   // rays behind the player
  float an=atan(p.y-o.y,p.x-o.x);
  col=mix(col,red*0.90,smoothstep(-0.04,0.04,sin(an*14.0+iPhase)));
  vec2 q=p-o;
  float sh=rbox(q-vec2(0.05,-0.07),vec2(0.94,1.05),0.10); col=mix(col,col*0.55,smoothstep(0.03,-0.03,sh)*0.8);
  col=mix(col,cream*0.86,aa(rbox(q-vec2(0.0,-0.035),vec2(0.93,1.03),0.10)));
  col=mix(col,cream,aa(rbox(q,vec2(0.93,1.03),0.10)));
  vec2 c=q-vec2(-0.09,0.13); float r=length(c);              // platter and record
  col=mix(col,cream*0.72,smoothstep(0.03,-0.03,length(c-vec2(0.03,-0.04))-0.79)*0.9);
  col=mix(col,vec3(0.72,0.71,0.70),aa(r-0.785));
  vec3 v=ink; float g=0.5+0.5*sin(r*190.0); v+=0.035*g; float b=step(0.0,sin(r*31.0))*0.012; v+=b;
  float a=atan(c.y,c.x); float sheen=pow(abs(cos(a-0.75)),26.0)+0.55*pow(abs(cos(a-2.25)),40.0); v+=sheen*0.28*(0.6+0.4*g);
  col=mix(col,v,aa(r-0.755));
  vec2 l=rot(c,-iPhase); float la=atan(l.y,l.x);               // the label turns
  vec3 lab=gold; lab=mix(lab,teal,aa(max(length(l)-0.27,-l.y))); lab=mix(lab,cream,aa(abs(length(l)-0.20)-0.012));
  lab=mix(lab,red,aa(length(l-vec2(0.0,0.135))-0.045)); lab=mix(lab,cream,aa(rbox(l+vec2(0.0,0.125),vec2(0.11,0.012),0.01)));
  col=mix(col,lab,aa(r-0.27)); col=mix(col,ink,aa(r-0.022));
  vec2 pv=vec2(0.70,0.80); float t=-0.012*k+0.02*sin(iPhase);   // the arm
  vec2 m=rot(q-pv,t); vec2 e1=vec2(0.02,-0.72), e2=vec2(-0.27,-1.02);
  float ds=min(seg(m-vec2(0.04,-0.06),vec2(0.0,0.10),e1),seg(m-vec2(0.04,-0.06),e1,e2)); col=mix(col,col*0.5,smoothstep(0.045,0.01,ds)*0.7);
  col=mix(col,ink,aa(length(q-pv)-0.135)); col=mix(col,vec3(0.80),aa(length(q-pv)-0.085));
  float arm=min(seg(m,vec2(0.0,0.12),e1),seg(m,e1,e2))-0.020; col=mix(col,teal*0.75,aa(arm)); col=mix(col,teal*1.5,aa(arm+0.013));
  vec2 dir=normalize(e2-e1); vec2 h=m-e2; h=vec2(dot(h,dir),dot(h,vec2(-dir.y,dir.x))); col=mix(col,ink,aa(rbox(h,vec2(0.085,0.045),0.015)));
  for(int i=0;i<3;i++){ vec2 kn=q-vec2(-0.72+0.22*float(i),-0.86); col=mix(col,cream*0.7,aa(length(kn-vec2(0.01,-0.02))-0.066)); col=mix(col,i==int(mod(iBeat.z,3.0))?red:ink,aa(length(kn)-0.06)); }
  col=mix(col,ink,aa(rbox(q-vec2(0.44,-0.86),vec2(0.36,0.05),0.05))); for(int i=0;i<8;i++){ float on=step(float(i),2.0+5.0*k); col=mix(col,mix(vec3(0.25),i<5?gold:red,on),aa(length(q-vec2(0.16+0.08*float(i),-0.86))-0.024)); }
  return vec4(col,1.0); }
