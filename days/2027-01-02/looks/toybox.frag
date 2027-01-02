// A tin music box on a shelf: the handle goes round once per loop and a paper bird turns on top.
const vec3 CREAM=vec3(1.0,0.95,0.87), ROSE=vec3(0.95,0.48,0.52), RED=vec3(0.84,0.20,0.27), MINT=vec3(0.55,0.82,0.73), GOLD=vec3(0.96,0.70,0.25), DARK=vec3(0.28,0.13,0.22);
float seg(vec2 p, vec2 a, vec2 b){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0)); }
float bx(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
void lay(inout vec3 c, float d, vec3 k){ float w=2.0/iResolution.x; c=mix(c,c*0.72,0.5*smoothstep(0.05,-0.01,d)); c=mix(c,k,smoothstep(w,-w,d)); }
vec4 effect(vec2 p){
  p=p*1.07+vec2(0.05,0.20);
  vec3 col=MINT; float st=step(0.5,fract(p.x*2.5)); col=mix(col,MINT*1.06,st);
  col=mix(col,vec3(1.0,0.97,0.86),0.55*smoothstep(0.95,0.2,length(p-vec2(-0.08,0.42))));
  lay(col,p.y+1.16,vec3(0.72,0.42,0.30)); lay(col,max(p.y+1.16,-p.y-1.22),vec3(0.86,0.55,0.38));
  float bob=0.018*sin(2.0*iPhase); vec2 b=p-vec2(-0.08,0.50+bob); float cs=cos(iPhase);
  lay(col,seg(p,vec2(-0.08,-0.2),vec2(-0.08,0.42+bob))-0.014,GOLD);
  float sx=(cs<0.0?-1.0:1.0)*max(abs(cs),0.17); vec2 q=vec2(b.x/sx,b.y); float sc=max(abs(sx),0.25); // the bird, turned edge-on and back
  vec3 body=mix(RED*0.8,RED,abs(cs));
  float tail=max(dot(q-vec2(-0.20,0.02),normalize(vec2(-0.45,-1.0))),max(dot(q-vec2(-0.20,0.05),normalize(vec2(0.5,1.0)))-0.12,-q.x-0.52));
  lay(col,max(tail,q.x+0.10)*sc,body*0.86);
  float bd=max(length(q-vec2(0.0,0.10))-0.27,-(length(q-vec2(0.02,0.36))-0.27)); lay(col,bd*sc,body);
  lay(col,(length(q-vec2(0.22,0.20))-0.115)*sc,body); lay(col,max(abs(q.y-0.20)-0.05+0.4*(q.x-0.32),0.31-q.x)*sc,GOLD);
  lay(col,(length(q-vec2(0.25,0.225))-0.02)*sc,DARK);
  vec2 wq=rot(q-vec2(-0.06,0.08),0.5+0.35*sin(4.0*iPhase)); lay(col,max(length(wq-vec2(0.0,0.02))-0.17,-wq.y)*sc,CREAM);
  // handle behind the tin's edge
  vec2 hub=vec2(0.70,-0.62); float a=-iPhase; vec2 e=hub+0.24*vec2(cos(a),sin(a));
  lay(col,bx(p-vec2(0.60,-0.62),vec2(0.12,0.035),0.02),GOLD*0.85); lay(col,seg(p,hub,e)-0.030,GOLD); lay(col,length(hub-p)-0.06,GOLD*0.9); lay(col,length(p-e)-0.085,RED); lay(col,length(p-e-vec2(-0.02,0.025))-0.025,ROSE*1.1);
  // tin
  vec2 t=p-vec2(-0.08,-0.66); lay(col,bx(t,vec2(0.62,0.50),0.05),ROSE);
  float in1=bx(t,vec2(0.62,0.50),0.05); vec2 dg=mod(t+vec2(0.0,0.0),0.25)-0.125, dh=mod(t+0.125,0.25)-0.125; float dots=min(length(dg),length(dh))-0.033;
  if(in1<-0.01&&abs(t.y)<0.33) col=mix(col,CREAM,smoothstep(0.003,-0.003,dots));
  if(in1<0.0) col*=0.80+0.28*smoothstep(0.66,0.05,abs(t.x+0.20));
  lay(col,bx(t-vec2(0.0,0.47),vec2(0.67,0.075),0.04),GOLD); lay(col,bx(t+vec2(0.0,0.45),vec2(0.67,0.06),0.04),GOLD);
  float sc2=length(vec2(mod(t.x+0.067,0.134)-0.067,t.y-0.395))-0.067; if(abs(t.x)<0.60) lay(col,max(sc2,t.y-0.395),CREAM);
  lay(col,length((p-vec2(-0.08,-0.10))*vec2(1.0,3.2))-0.34,RED);
  // notes, one leaves on each beat
  for(int i=0;i<4;i++){ float u=fract((iBeat.z+iBeat.x-float(i))*0.25); vec2 o=vec2((mod(float(i),2.0)<0.5?-1.0:1.0)*(0.40+0.30*u)-0.05,0.02+1.05*u+0.03*sin(6.2831853*2.0*u+float(i)));
    vec2 n=(p-o)/(0.9*smoothstep(0.0,0.12,u)+0.001); float d=min(length(rot(n,0.4)*vec2(1.0,1.35))-0.062,min(seg(n,vec2(0.05,0.01),vec2(0.05,0.24))-0.011,seg(n,vec2(0.05,0.24),vec2(0.13,0.17))-0.014));
    float w=0.006; col=mix(col,mod(float(i),2.0)<0.5?DARK:RED,smoothstep(w,-w,d)*(1.0-smoothstep(0.72,0.98,u))*smoothstep(0.0,0.06,u)); }
  return vec4(col,1.0); }
