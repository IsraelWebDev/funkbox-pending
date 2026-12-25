// Flat cut-paper poster: a mantel clock a moment before twelve, confetti falling in front.
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0); return length(pa-ba*h); }
float fill(float d){ return smoothstep(0.004,-0.004,d); }
vec2 dir(float turns){ float a=6.2831853*turns; return vec2(sin(a),cos(a)); }
vec4 effect(vec2 p){
  vec3 cream=vec3(0.97,0.92,0.80), red=vec3(0.80,0.17,0.16), ink=vec3(0.08,0.10,0.20), gold=vec3(0.95,0.68,0.16), teal=vec3(0.05,0.45,0.47);
  float beat=exp(-5.0*iBeat.x);
  float a=atan(p.x,p.y+0.05);
  vec3 col=mix(cream,vec3(0.93,0.83,0.62),step(0.0,sin(a*18.0+iPhase*2.0)));
  vec2 c=vec2(0.0,-0.05);
  vec2 q=p-c;
  float r=length(q);
  // shadow
  col=mix(col,col*0.72,fill(length(q-vec2(0.03,-0.04))-0.52));
  // feet and bells
  for(int s=0;s<2;s++){
    float sx=s==0?-1.0:1.0;
    col=mix(col,ink,fill(seg(q,vec2(0.28*sx,-0.38),vec2(0.40*sx,-0.60))-0.035));
    float sw=0.012*beat*sin(iBeat.x*40.0)*sx;
    vec2 b=q-vec2((0.33+sw)*sx,0.46);
    vec2 br=rot(b,0.65*sx);
    col=mix(col,teal,fill(max(length(br)-0.17,-br.y)));
    col=mix(col,ink,fill(seg(br,vec2(-0.18,0.0),vec2(0.18,0.0))-0.014));
    col=mix(col,gold,fill(length(br-vec2(0.0,0.185))-0.03));
  }
  col=mix(col,red,fill(r-0.52));
  col=mix(col,gold,fill(r-0.44));
  col=mix(col,cream,fill(r-0.415));
  for(int i=0;i<60;i++){
    vec2 d=dir(float(i)/60.0);
    bool big=mod(float(i),5.0)<0.5;
    float sd=seg(q,d*(big?0.32:0.36),d*0.385)-(big?0.010:0.0025);
    col=mix(col,i==0?red:ink,fill(sd));
  }
  col=mix(col,ink,fill(seg(q,vec2(0),dir(-0.012)*0.21)-0.026));
  col=mix(col,ink,fill(seg(q,vec2(0),dir(-0.035)*0.31)-0.015));
  float tick=(floor(iBeat.z)+1.0-exp(-14.0*iBeat.x))/4.0;
  col=mix(col,red,fill(seg(q,-dir(tick)*0.07,dir(tick)*0.34)-0.006));
  col=mix(col,red,fill(r-0.033)); col=mix(col,gold,fill(r-0.014));
  // confetti
  for(int L=0;L<2;L++){
    float n=L==0?9.0:6.0;
    vec2 u=p*n; u.y+=iLoop*n*float(L+1);
    vec2 id=floor(u); id.y=mod(id.y,n);
    float h=h1(id+float(L)*17.0+iSeed);
    if(h>0.72){
      vec2 f=fract(u)-0.5; f.x+=0.2*sin(iPhase*2.0+h*30.0);
      f=rot(f,h*20.0+iPhase*floor(1.0+h*3.0));
      float d=max(abs(f.x)-0.17,abs(f.y)-0.075);
      vec3 k=h<0.82?red:h<0.91?teal:gold;
      col=mix(col,k,smoothstep(0.02,-0.02,d));
    }
  }
  return vec4(col,1.0);
}
