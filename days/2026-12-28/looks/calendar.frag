// A tear-off day calendar on a teal wall: one page rips off on every beat and tumbles away.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float hs(float n){ return fract(sin(n*91.7)*4373.3); }
float aa(float d){ return smoothstep(0.004,-0.004,d); }
vec3 page(vec3 col, vec2 q, float shade){
  float d=box(q,vec2(0.62,0.74),0.03); float m=aa(d);
  vec3 pg=vec3(0.98,0.95,0.87)*shade;
  if(q.y>0.44) pg=vec3(0.90,0.22,0.18)*shade;
  // a grid of little day squares, the last one circled
  vec2 g=(q-vec2(0.0,-0.14))/0.155; vec2 c=floor(g+vec2(3.5,2.5)); vec2 f=fract(g+vec2(3.5,2.5))-0.5;
  if(c.x>=0.0&&c.x<7.0&&c.y>=0.0&&c.y<5.0){
    pg=mix(pg,vec3(0.16,0.18,0.26),aa(box(f*0.155,vec2(0.045),0.01)));
    if(c.x==4.0&&c.y==0.0) pg=mix(pg,vec3(0.90,0.22,0.18),aa(abs(length(f*0.155)-0.072)-0.012));
  }
  return mix(col,pg,m);
}
vec4 effect(vec2 p){
  float k=exp(-4.0*iBeat.x);
  vec3 col=mix(vec3(0.02,0.27,0.30),vec3(0.06,0.45,0.45),0.5+0.35*p.y);
  col-=0.035*step(0.5,fract((p.x+p.y)*7.0));
  vec2 c=p-vec2(0.0,-0.02);
  col=mix(col,col*0.45,aa(box(c-vec2(0.09,-0.1),vec2(0.66,0.82),0.06)));
  for(int i=4;i>0;i--){ col=page(col,c-vec2(0.0,-0.022*float(i)),0.72+0.05*float(4-i)); }
  col=page(col,c,1.0);
  col=mix(col,vec3(0.10,0.10,0.14),aa(box(c-vec2(0.0,0.77),vec2(0.66,0.07),0.02)));
  for(int i=-1;i<=1;i+=2){ col=mix(col,vec3(0.85,0.86,0.9),aa(abs(length(c-vec2(0.3*float(i),0.80))-0.07)-0.016)); }
  // falling pages: four in flight, one leaves on each beat
  for(int j=0;j<3;j++){
    float age=(float(j)+iBeat.x)/3.0; float id=mod(iBeat.z-float(j),4.0);
    float side=mod(id,2.0)<0.5?1.0:-1.0;
    vec2 pos=vec2(side*(0.1+1.25*age),0.0+0.7*age-3.2*age*age);
    vec2 q=rot(c-pos,side*(0.2+2.2*age));
    q.x/=max(0.25,abs(cos(age*5.0+hs(id))));
    col=mix(col,col*0.6,aa(box(q-vec2(0.05,-0.06),vec2(0.62,0.74),0.05))*0.7);
    col=page(col,q,1.0-0.18*age);
  }
  return vec4(col+0.03*k,1.0);
}
