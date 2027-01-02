// Side view of a music box: a pin lifts the end of a steel tooth, lets go, and the tooth rings.
// One pluck every two beats; the drum turns two pin spacings per loop, so the last frame meets the first.
const float R=0.62, PIN=0.15, N=12.0, LET=0.30;
const vec2 C=vec2(-0.36,-0.30);
const vec3 PAPER=vec3(0.20,0.39,0.66), INK=vec3(0.13,0.16,0.27), CORAL=vec3(0.93,0.36,0.27), TEAL=vec3(0.09,0.52,0.52), SUN=vec3(0.99,0.75,0.24);
float seg(vec2 p, vec2 a, vec2 b){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0)); }
void ink(inout vec3 c, float d, vec3 k){ float w=2.0/iResolution.x; c=mix(c,INK,smoothstep(w,-w,d-0.014)); c=mix(c,k,smoothstep(w,-w,d)); }
float half2(){ return fract((iBeat.z+iBeat.x)*0.5); }
float lift(float b){                       // height of the tooth's end
  float a=LET-6.2831853/N*(1.0-b), up=(R+PIN)*sin(max(a,0.0));
  float ring=(R+PIN)*sin(LET)*exp(-6.0*b)*cos(6.2831853*3.0*b);
  return mix(ring,up,smoothstep(0.0,0.05,a)); }
vec4 effect(vec2 p){
  p*=1.14; p.y-=0.02;
  float b=half2(), w=2.0/iResolution.x; vec3 col=PAPER;
  vec2 g=abs(fract(p*5.0+0.5)-0.5)/5.0; col=mix(col,PAPER*1.13,smoothstep(0.005,0.0,min(g.x,g.y)));
  vec2 tip=C+vec2(R+PIN*0.86,0.0);          // sound: arcs leaving the tooth at each pluck
  for(int i=0;i<3;i++){ float r=0.18+1.5*b-0.20*float(i); vec2 q=p-tip-vec2(0.16,0.0);
    float arc=abs(length(q)-r)-0.022*(1.0-b); float on=step(0.18,r)*step(0.25,q.y/length(q))*(1.0-b)*smoothstep(0.0,0.12,b);
    col=mix(col,SUN,on*smoothstep(w,-w,arc)); }
  // the plate the comb is screwed to
  ink(col,max(abs(p.x-0.84)-0.20,abs(p.y+1.02)-0.56)-0.03,TEAL);
  ink(col,max(abs(p.x-0.0)-1.05,abs(p.y+1.50)-0.09)-0.02,INK*1.6);
  ink(col,max(abs(p.x+0.36)-0.10,abs(p.y+0.90)-0.54)-0.02,TEAL*0.8);
  // drum with pins
  vec2 q=p-C; float turn=6.2831853/N*b+LET, a=atan(q.y,q.x)-turn, s=6.2831853/N; a=mod(a+0.5*s,s)-0.5*s;
  vec2 k=length(q)*vec2(cos(a),sin(a));
  ink(col,seg(k,vec2(R-0.05,0.0),vec2(R+PIN-0.025,0.0))-0.028,vec3(0.98,0.94,0.84));
  ink(col,length(q)-R,SUN);
  ink(col,length(q)-R+0.13,SUN*vec3(0.93,0.84,0.7));
  vec2 h=rot(q,-turn-6.2831853/N*floor(iBeat.z*0.5)); float ha=mod(atan(h.y,h.x)+0.5236,1.0472)-0.5236; vec2 hh=length(h)*vec2(cos(ha),sin(ha));
  ink(col,length(hh-vec2(0.31,0.0))-0.09,PAPER);
  ink(col,length(q)-0.10,CORAL); ink(col,length(q)-0.03,INK);
  // the tooth: fixed on the right, bent at the left end
  float x0=tip.x-0.03, x1=0.72, u=clamp((x1-p.x)/(x1-x0),0.0,1.0);
  float y=C.y+0.03+lift(b)*u*u*(1.5-0.5*u), slope=lift(b)*(3.0*u-1.5*u*u)/(x1-x0);
  float th=mix(0.055,0.026,u), d=max(abs(p.y-y)/sqrt(1.0+slope*slope)-th,max(x0-p.x,p.x-1.02));
  ink(col,d,mix(vec3(0.62,0.72,0.80),CORAL,exp(-4.0*b)*smoothstep(0.0,0.08,b)*u));
  ink(col,max(abs(p.x-0.86)-0.15,abs(p.y-C.y-0.14)-0.055)-0.01,CORAL);
  ink(col,length(p-vec2(0.86,C.y+0.24))-0.065,SUN);
  return vec4(col,1.0); }
