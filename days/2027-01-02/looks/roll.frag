// The drum's pins laid out flat: dots fall toward the comb, and a key lights on the beat its dot arrives.
// Eight half-beat rows per loop, and the pattern repeats every eight.
float h1(vec2 c){ return fract(sin(dot(c,vec2(41.3,289.1)))*43758.5); }
const float COLS=7.0, ROWH=0.30, Y0=-0.86;
float on(float c, float r){ r=mod(r,8.0); float t=mod(r*3.0+2.0*floor(r/3.0),7.0); return max(1.0-step(0.5,abs(c-t)),step(0.5,1.0-mod(r,2.0))*(1.0-step(0.5,abs(c-mod(t+3.0,7.0))))); }
vec3 ck(float c){ return c<0.5?vec3(1.0,0.45,0.35):c<1.5?vec3(1.0,0.68,0.25):c<2.5?vec3(1.0,0.88,0.40):c<3.5?vec3(0.55,0.88,0.50):c<4.5?vec3(0.30,0.84,0.80):c<5.5?vec3(0.45,0.66,1.0):vec3(0.80,0.56,1.0); }
vec4 effect(vec2 p){
  float w=2.5/iResolution.x, t=(iBeat.z+iBeat.x)*2.0; vec3 col=mix(vec3(0.05,0.09,0.20),vec3(0.10,0.07,0.24),0.5+0.3*p.y);
  float cw=1.84/COLS, c=clamp(floor((p.x+0.92)/cw),0.0,COLS-1.0), x=p.x+0.92-(c+0.5)*cw;
  col+=0.045*smoothstep(0.0045,0.0,abs(x));
  float now=floor(t), since=t-now, lit=on(c,now)*exp(-3.0*since); vec3 k=ck(c);
  if(p.y>Y0){ float v=(p.y-Y0)/ROWH+t, r=floor(v+0.5), dy=(v-r)*ROWH;
    if(r>t-0.001){ float d=length(vec2(x,dy)); float a=on(c,r); float near=exp(-1.3*(p.y-Y0));
      col+=a*k*0.30*near*smoothstep(0.13,0.085,d); col=mix(col,k,a*smoothstep(w,-w,d-0.085)); col=mix(col,vec3(1.0),a*0.55*smoothstep(0.03,0.0,length(vec2(x+0.028,dy-0.03)))); }
    float rr=0.05+0.075*since; col+=k*on(c,now)*(1.0-since)*smoothstep(0.016,0.0,abs(length(vec2(x,p.y-Y0))-rr)); }
  // the comb: seven keys, the short ones on the right
  float len=0.66-0.055*c, y=p.y-Y0+0.05+0.045*on(c,now)*exp(-4.0*since)*cos(18.85*since);
  float d=max(abs(x)-0.40*cw,abs(y+0.5*len)-0.5*len); d=max(d,length(max(vec2(abs(x)-0.40*cw+0.04,y+0.04),0.0))-0.04);
  col=mix(col,mix(vec3(0.80,0.85,0.94),k,0.25+0.75*lit)*(0.72+0.28*smoothstep(-0.10,0.10,x+0.05)+0.5*lit),smoothstep(w,-w,d));
  col+=k*lit*0.35*exp(-6.0*max(d,0.0))*step(0.0,d);
  return vec4(col,1.0); }
