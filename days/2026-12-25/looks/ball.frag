// The midnight ball: a faceted mirror ball on its mast, turning, with coloured spotlights sweeping the night.
float h1(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
vec3 env(vec3 r){
  vec3 c=vec3(0.03,0.03,0.09)+vec3(0.10,0.05,0.18)*max(r.y,0.0);
  c+=vec3(1.0,0.15,0.55)*pow(max(dot(r,normalize(vec3(-0.8,0.3,0.45))),0.0),12.0)*2.4;
  c+=vec3(0.1,0.75,1.0)*pow(max(dot(r,normalize(vec3(0.85,0.1,0.4))),0.0),10.0)*2.2;
  c+=vec3(1.0,0.78,0.3)*pow(max(dot(r,normalize(vec3(0.1,0.85,0.5))),0.0),18.0)*3.0;
  c+=vec3(0.9)*pow(max(dot(r,normalize(vec3(0.15,-0.2,0.97))),0.0),30.0)*1.2;
  return c;
}
vec4 effect(vec2 p){
  float beat=exp(-4.0*iBeat.x);
  vec3 col=mix(vec3(0.02,0.02,0.07),vec3(0.09,0.03,0.14),smoothstep(0.9,-0.9,p.y));
  vec2 c=vec2(0.0,0.02);
  // spotlight beams
  for(int i=0;i<4;i++){
    float fi=float(i);
    float x0=-0.75+0.5*fi;
    vec2 o=vec2(x0,-1.15);
    float ang=0.35*sin(iPhase+fi*1.7)-x0*0.35;
    vec2 d=vec2(sin(ang),cos(ang));
    vec2 v=p-o; float along=dot(v,d); float off=abs(v.x*d.y-v.y*d.x);
    vec3 k=mod(fi,2.0)<0.5?vec3(1.0,0.2,0.6):vec3(0.15,0.7,1.0);
    col+=k*smoothstep(0.02+0.09*along,0.0,off)*0.20*step(0.0,along)*(0.6+0.6*beat);
  }
  // mast
  float mast=step(abs(p.x),0.016)*step(p.y,c.y);
  col=mix(col,vec3(0.22,0.22,0.3)+0.25*step(0.5,fract(p.y*14.0)),mast);
  vec2 q=(p-c)/0.47; float r2=dot(q,q);
  col+=vec3(1.0,0.82,0.55)*exp(-3.2*max(length(p-c)-0.47,0.0)*3.0)*(0.18+0.22*beat);
  if(r2<1.0){
    vec3 n=vec3(q,sqrt(1.0-r2));
    float lat=asin(clamp(n.y,-1.0,1.0));
    float lon=atan(n.x,n.z)+iPhase*(4.0/28.0);
    float N=18.0, M=28.0;
    vec2 g=vec2(lon/6.2831853*M,(lat/3.14159265+0.5)*N);
    vec2 id=floor(g); vec2 f=fract(g);
    float la=((id.y+0.5)/N-0.5)*3.14159265;
    float lo=(id.x+0.5)/M*6.2831853-iPhase*(4.0/28.0);
    vec3 fn=vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));
    vec2 w=vec2(mod(id.x,4.0),id.y);
    fn=normalize(fn+0.16*(vec3(h1(w),h1(w+7.0),h1(w+13.0))-0.5));
    vec3 rf=reflect(vec3(0,0,-1),fn);
    vec3 s=env(rf)+vec3(0.10,0.09,0.13)*(0.4+h1(w+3.0));
    float gap=smoothstep(0.0,0.09,min(min(f.x,1.0-f.x),min(f.y,1.0-f.y)));
    s*=0.25+0.85*gap;
    float tw=step(0.90,h1(w+floor(mod(iBeat.z,4.0))*3.3));
    s+=tw*beat*1.3*gap;
    col=mix(col,s,smoothstep(1.0,0.985,r2));
  }
  // star glints
  for(int i=0;i<5;i++){
    float fi=float(i);
    vec2 s=c+0.47*vec2(0.8*sin(fi*2.4+0.3),0.8*cos(fi*1.7));
    vec2 v=p-s; float k=pow(max(sin(iPhase*4.0+fi*2.1),0.0),6.0);
    col+=vec3(1.0,0.95,0.85)*k*(0.004*exp(-abs(v.x)*14.0)/(abs(v.y)*40.0+0.02)+0.004*exp(-abs(v.y)*14.0)/(abs(v.x)*40.0+0.02))*2.0;
  }
  col=col/(0.85+col)*1.5;
  return vec4(col,1.0);
}
