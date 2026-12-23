// An accordion squeezed twice a bar: bellows between a button side and a piano side, over a night-blue fan of light.
float rbox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
float aa(float d){ return smoothstep(0.004,-0.004,d); }
vec3 shell(vec2 q, vec2 b, vec3 c){ float e=-rbox(q,b,0.08); float pearl=0.5+0.5*sin(q.x*9.0+q.y*13.0+2.0*sin(q.y*6.0+q.x*4.0)); vec3 v=c*(0.72+0.20*pearl+0.22*smoothstep(-b.y,b.y,q.y)); v+=0.35*smoothstep(0.035,0.012,abs(e-0.035))*smoothstep(-0.2,0.9,q.y/b.y); return v; }
vec4 effect(vec2 p){
  float k=exp(-6.0*fract(iBeat.x+0.5)); float open=0.5-0.5*cos(iPhase*2.0);
  vec3 gold=vec3(0.96,0.74,0.32);
  vec2 o=p-vec2(0.0,-0.60); float a=atan(o.x,o.y); float ray=smoothstep(-0.05,0.05,sin(a*18.0+iPhase));
  vec3 col=mix(vec3(0.05,0.17,0.42),vec3(0.07,0.24,0.55),ray); col=mix(col,vec3(0.16,0.46,0.80),exp(-1.6*length(o))*0.8);
  for(int i=0;i<3;i++){ float r=fract(iBeat.y*2.0+float(i)/3.0); col+=vec3(0.95,0.75,0.35)*0.16*(1.0-r)*smoothstep(0.018,0.004,abs(length(o)-0.7-1.4*r)); }
  p=rot(o,0.10*sin(iPhase)); p*=1.03;
  float gap=mix(0.30,0.72,open)+0.02*k;                     // width of the bellows
  float L=-0.5*(gap+0.36+0.60)+0.36, R=L+gap;                // its left and right edge
  float H=0.80;
  col=mix(col,col*0.45,smoothstep(0.08,-0.08,rbox(p-vec2(0.5*(L+R)+0.12,-0.10),vec2(0.5*gap+0.44,H),0.1))*0.8);
  float u=(p.x-L)/gap; if(u>0.0&&u<1.0){                    // bellows: nine folds, zigzag edge
    float f=fract(u*9.0), z=abs(f-0.5)*2.0; float arch=0.07*open*4.0*u*(1.0-u); float top=H-0.02-0.055*z+arch, bot=-H+0.02+0.055*z+arch*0.35;
    vec3 b=mix(vec3(0.10,0.05,0.07),vec3(0.80,0.10,0.14),0.18+0.82*smoothstep(1.0,0.05,z)); b*=f<0.5?1.08:0.74;
    b=mix(b,gold*(f<0.5?1.05:0.7),smoothstep(0.035,0.028,min(top-p.y,p.y-bot))); b=mix(b,gold*0.95,smoothstep(0.16,0.10,z));
    col=mix(col,b,aa(max(p.y-top,bot-p.y))); }
  vec2 ql=p-vec2(L-0.18,0.0); vec2 bl=vec2(0.19,H+0.04);     // button side
  float dl=rbox(ql,bl,0.08); col=mix(col,shell(ql,bl,vec3(0.86,0.10,0.15)),aa(dl)); col=mix(col,gold,aa(rbox(ql-vec2(0.165,0.0),vec2(0.018,H+0.0),0.01)));
  vec2 g=vec2(ql.x+0.035,ql.y)/0.105; vec2 id=floor(g+0.5); if(abs(id.x)<1.5&&abs(id.y)<5.5){ vec2 c=(g-id)*0.105; float on=(mod(id.y+20.0,4.0)==mod(iBeat.z,4.0)&&id.x==0.0)?1.0:0.0; float s=0.034-0.006*on*k; col=mix(col,vec3(0.25,0.02,0.05),aa(length(c-vec2(0.006,-0.010))-0.036)); col=mix(col,mix(vec3(0.98,0.95,0.88),gold*1.1,on)*(0.85+3.0*c.y),aa(length(c)-s)); }
  vec2 qr=p-vec2(R+0.30,0.0); vec2 br=vec2(0.31,H+0.06);     // piano side
  float dr=rbox(qr,br,0.09); col=mix(col,shell(qr,br,vec3(0.86,0.10,0.15)),aa(dr)); col=mix(col,gold,aa(rbox(qr-vec2(-0.285,0.0),vec2(0.018,H),0.01)));
  for(int i=0;i<5;i++){ vec2 c=qr-vec2(-0.165,0.44-0.22*float(i)); float w=rbox(rot(c,0.5),vec2(0.075,0.022),0.02); col=mix(col,gold*(0.75+4.0*c.y),aa(w-0.012)); col=mix(col,vec3(0.10,0.02,0.04),aa(w)); }
  vec2 kq=qr-vec2(0.16,0.0); float kb=rbox(kq,vec2(0.19,H-0.05),0.02);
  col=mix(col,vec3(0.06,0.03,0.05),aa(kb-0.014));
  if(kb<0.0){ float ky=(kq.y+H-0.05)/(2.0*(H-0.05))*12.0; float n=floor(ky); float down=(mod(n,4.0)==mod(iBeat.z,4.0))?k:0.0; vec3 w=vec3(0.99,0.97,0.93)*(1.0-0.22*down); w=mix(w,vec3(0.30,0.26,0.28),smoothstep(0.44,0.48,abs(fract(ky)-0.5))); w*=0.88+0.12*smoothstep(-0.19,0.1,kq.x); col=mix(col,w,aa(kb));
    float m=floor(ky+0.5); float md=mod(m,7.0); if(m>0.5&&m<11.5&&md!=0.0&&md!=3.0){ float by=(ky-m)*(2.0*(H-0.05))/12.0; float d=rbox(vec2(kq.x+0.075,by),vec2(0.115,0.036),0.012); col=mix(col,vec3(0.09,0.07,0.10)+0.12*smoothstep(0.0,0.03,by),aa(d)); } }
  return vec4(col,1.0); }
