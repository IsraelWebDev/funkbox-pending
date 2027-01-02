// The inside of a music box in 3D: a brass drum with pins turns past a steel comb, one row of pins per beat.
// Twelve rows, the pattern repeats every four, and the drum turns four rows per loop.
const float R=0.62, W=0.20, ROW=0.5235988, LET=0.26, PINL=0.10;
float hit(float c, float r){ r=mod(r,4.0);      // which pins there are: column, row
  return step(0.5, r<0.5 ? float(c==-4.0||c==0.0||c==3.0) : r<1.5 ? float(c==-2.0||c==2.0) : r<2.5 ? float(c==-3.0||c==1.0||c==4.0) : float(c==-1.0||c==3.0)); }
float bend(float c){                            // how far this column's tooth is lifted now
  float b=iBeat.x, n=iBeat.z; float a=LET-ROW*(1.0-b);
  float up=(R+PINL)*sin(max(a,0.0))*hit(c,n+1.0);
  float ring=0.16*exp(-5.0*b)*cos(6.2831853*3.0*b)*hit(c,n);
  return a>0.0 && hit(c,n+1.0)>0.5 ? up : ring; }
float box(vec3 p, vec3 b){ vec3 d=abs(p)-b; return length(max(d,0.0))+min(max(d.x,max(d.y,d.z)),0.0); }
vec2 opU(vec2 a, vec2 b){ return a.x<b.x?a:b; }
vec2 map(vec3 p){
  vec2 o=vec2(p.y+0.95,0.0);                    // wooden floor
  float cx=clamp(floor(p.x/W+0.5),-4.0,4.0), lx=p.x-cx*W;
  float r=length(p.yz);
  o=opU(o,vec2(max(r-R,abs(p.x)-1.0)*0.9,1.0)); // drum
  o=opU(o,vec2(box(vec3(abs(p.x)-1.10,p.y+0.35,p.z),vec3(0.03,0.62,0.20))-0.02,3.0));
  o=opU(o,vec2(max(r-0.10,abs(p.x)-1.24),3.0));
  float turn=ROW*iBeat.x+LET, a=atan(p.y,p.z)-turn, id=floor(a/ROW+0.5);
  if(r>R-0.1 && r<R+0.5){ float aa=a-id*ROW; vec3 q=vec3(lx,r*sin(aa),r*cos(aa)-R);
    // the pin that lets go at beat n is row n; the one behind it comes a beat later
    float pin=max(length(q.xy)-0.026,abs(q.z)-PINL);
    o=opU(o,vec2(mix(0.12,pin,hit(cx,iBeat.z-id))*0.8,2.0)); } else o=opU(o,vec2(max(r-R-PINL,0.1),2.0));
  float z0=R+PINL-0.03, z1=1.42+0.05*cx, u=clamp((z1-p.z)/(z1-z0),0.0,1.0);  // teeth
  float y=p.y-0.02-bend(cx)*u*u; vec3 t=vec3(lx,y,p.z-0.5*(z0+z1+0.3));
  o=opU(o,vec2(box(t,vec3(0.076,0.022,0.5*(z1+0.3-z0)))*0.6,4.0));
  o=opU(o,vec2(box(p-vec3(0.0,-0.10,1.98),vec3(1.02,0.13,0.42))-0.02,4.0));
  o=opU(o,vec2(box(p-vec3(0.0,-0.60,2.05),vec3(0.84,0.40,0.22))-0.02,3.0));
  vec3 s=vec3(abs(p.x)-0.62,p.y-0.05,p.z-1.95); o=opU(o,vec2(max(length(s.xz)-0.11,abs(s.y)-0.07),1.0));
  return o; }
vec3 nrm(vec3 p){ vec2 e=vec2(0.0015,0.0); return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x)); }
vec3 env(vec3 d){ float k=smoothstep(0.1,0.9,d.y); vec3 c=mix(vec3(0.10,0.05,0.05),vec3(1.0,0.86,0.66),k);
  return c+vec3(1.3,1.1,0.8)*smoothstep(0.86,0.97,dot(d,normalize(vec3(-0.5,0.8,0.35))))+0.35*vec3(0.3,0.5,0.9)*smoothstep(0.3,1.0,d.x); }
vec4 effect(vec2 p){
  vec3 ro=vec3(1.5,3.1,4.6), ta=vec3(-0.12,-0.10,0.98), f=normalize(ta-ro), rt=normalize(cross(f,vec3(0,1,0))), up=cross(rt,f);
  vec3 rd=normalize(f*2.95+rt*p.x+up*p.y); float t=3.4, m=-1.0;
  for(int i=0;i<110;i++){ vec2 h=map(ro+rd*t); if(h.x<0.001*t){ m=h.y; break; } t+=h.x; if(t>12.0) break; }
  vec3 col=vec3(0.10,0.035,0.05);
  if(m>-0.5){ vec3 q=ro+rd*t, n=nrm(q), l=normalize(vec3(-0.55,1.0,0.45)); float sh=1.0, s=0.03;
    for(int i=0;i<28;i++){ float h=map(q+n*0.004+l*s).x; sh=min(sh,10.0*h/s); s+=clamp(h,0.02,0.2); if(h<0.001||s>2.6) break; }
    sh=clamp(sh,0.0,1.0); float df=max(dot(n,l),0.0)*sh, ao=clamp(map(q+n*0.12).x/0.12,0.25,1.0); vec3 rf=env(reflect(rd,n));
    if(m<0.5){ float g=sin(q.z*9.0+1.5*sin(q.x*1.3)+3.0*snoise2(vec2(q.x*0.5,q.z*2.0))); vec3 wd=mix(vec3(0.34,0.10,0.09),vec3(0.50,0.17,0.12),0.5+0.5*g); col=wd*(0.28*ao+1.0*df); }
    else { vec3 k=m<1.5?vec3(0.98,0.66,0.22):m<2.5?vec3(1.0,0.90,0.66):m<3.5?vec3(0.72,0.40,0.18):vec3(0.66,0.78,0.92);
      if(m>3.5 && q.z<1.6){ float c=clamp(floor(q.x/W+0.5),-4.0,4.0); k=mix(k,vec3(1.0,0.34,0.24),hit(c,iBeat.z)*exp(-4.0*iBeat.x)); }
      col=k*(0.18*ao+0.55*df+0.75*rf*mix(0.35,1.0,sh)*ao); }
  }
  col*=1.0-0.28*dot(p*0.55,p*0.55); return vec4(pow(clamp(col,0.0,1.0),vec3(0.85)),1.0); }
