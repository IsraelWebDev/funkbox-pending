// Bar four of today's score, the clarinet part, falling onto a piano: A Bb C A C D Eb F# D, sixteenth by sixteenth.
// notes: ^5 ^6 ^7 r ^5 ~ ^7 r ^8 ^9 ^10 r ^8 ~ ~ ~ in D freygish. x: place on the keyboard in white keys from A.
const int N=9;
vec4 NOTE[N]=vec4[N](vec4(0.5,0,1,0),vec4(1.0,1,1,1),vec4(2.5,2,1,0),vec4(0.5,4,2,0),vec4(2.5,6,1,0),vec4(3.5,8,1,0),vec4(4.0,9,1,1),vec4(6.0,10,1,1),vec4(3.5,12,4,0));
float rbox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
float aa(float d){ return smoothstep(0.004,-0.004,d); }
float WX(float x){ return -1.0+x*2.0/7.0; }
vec3 hueOf(int i){ float f=float(i%4); return f<0.5?vec3(0.95,0.28,0.42):f<1.5?vec3(0.18,0.38,0.92):f<2.5?vec3(0.98,0.62,0.10):vec3(0.10,0.62,0.45); }
float press(float x, out vec3 h){ float s=iBeat.y*16.0, v=0.0; h=vec3(1); for(int i=0;i<N;i++){ float a=s-NOTE[i].y; if(abs(NOTE[i].x-x)<0.01){ float k=smoothstep(-0.12,0.05,a)*(1.0-smoothstep(NOTE[i].z-0.25,NOTE[i].z,a)); if(k>v){v=k;h=hueOf(i);} } } return v; }
vec4 effect(vec2 p){
  float s=iBeat.y*16.0, hit=-0.62, sp=0.135;
  vec3 col=mix(vec3(1.0,0.87,0.80),vec3(0.80,0.88,1.0),smoothstep(-0.6,1.8,p.y));
  for(int b=0;b<8;b++){ float y=hit+mod(float(b)*4.0-s,32.0)*sp; col=mix(col,vec3(1.0),0.65*smoothstep(0.006,0.002,abs(p.y-y))); }
  float gx=fract((p.x+1.0)*3.5); col=mix(col,col*0.965,step(0.5,fract((p.x+1.0)*1.75)));
  if(p.y>hit-0.05) for(int r=-1;r<3;r++) for(int i=0;i<N;i++){
    vec4 n=NOTE[i]; float y0=hit+(n.y+16.0*float(r)-s)*sp, y1=y0+n.z*sp-0.022; if(y1<hit||y0>1.9) continue;
    float w=n.w>0.5?0.085:0.122; vec2 c=vec2(WX(n.x),0.5*(y0+y1)); vec2 b=vec2(w,0.5*(y1-y0));
    vec2 q=p-c; vec3 h=hueOf(i);
    col=mix(col,col*0.70,smoothstep(0.035,-0.02,rbox(q-vec2(0.018,-0.022),b,0.035))*0.7);
    float d=rbox(q,b,0.035); vec3 f=h*(0.94+0.16*smoothstep(-b.y,b.y,q.y)); f=mix(f,vec3(1.0),0.45*aa(rbox(q-vec2(-w+0.03,0.0),vec2(0.008,max(b.y-0.03,0.008)),0.008)));
    float on=step(y0,hit)*step(hit,y1); col=mix(col,mix(f,vec3(1.0),0.25*on),aa(d));
  }
  if(p.y<hit){                                              // the keyboard: A B C D E F G, black keys between
    float kx=(p.x+1.0)*3.5; float i=clamp(floor(kx),0.0,6.0); vec3 h; float v=press(i+0.5,h);
    float fx=abs(kx-i-0.5); vec3 w=mix(vec3(0.99,0.98,0.96),h*0.5+0.5,v); w*=1.0-0.22*smoothstep(0.30,0.0,p.y+1.78)*0.5; w*=1.0-0.28*smoothstep(hit-0.16,hit,p.y);
    w=mix(w,vec3(0.35,0.33,0.40),smoothstep(0.470,0.490,fx)); float lip=hit-1.02+0.03*v; w=mix(w,w*0.72,step(p.y,lip)); col=w;
    for(int b=0;b<5;b++){ float bx=b==0?1.0:b==1?3.0:b==2?4.0:b==3?6.0:7.0; vec3 h2; float v2=press(bx,h2); vec2 q=p-vec2(WX(bx),hit-0.28+0.018*v2);
      col=mix(col,col*0.55,smoothstep(0.03,-0.02,rbox(q-vec2(0.02,-0.03),vec2(0.080,0.32),0.02))*0.8);
      vec3 k=mix(vec3(0.10,0.09,0.13),h2*0.85,v2); k+=0.14*aa(rbox(q-vec2(0.0,0.04),vec2(0.052,0.26),0.02)); col=mix(col,k,aa(rbox(q,vec2(0.082,0.32),0.02))); }
    col=mix(col,vec3(0.72,0.10,0.18),smoothstep(hit-0.028,hit-0.022,p.y));
  }
  return vec4(col,1.0); }
