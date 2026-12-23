// The first bar of the drop in today's score, as pads: four drums side by side, sixteen steps from top to bottom.
// kick X.....x.X.....x. 16705
// snare ...x..x....x..x. 18504
// hat x.x.x.x.x.x.x.x. 21845
// crash X............... 1
int LANES[4]=int[4](16705,18504,21845,1);
float rbox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
float aa(float d){ return smoothstep(0.004,-0.004,d); }
float cross2(vec2 p, float s, float w){ p=abs(rot(p,0.7853982)); return min(rbox(p,vec2(s,w),w),rbox(p,vec2(w,s),w)); }
vec4 effect(vec2 p){
  float step16=iBeat.y*16.0;
  vec3 col=mix(vec3(0.045,0.03,0.12),vec3(0.10,0.05,0.24),smoothstep(-1.8,1.8,p.y));
  float top=1.60, dy=0.122; vec2 g=vec2((p.x+0.94)/0.47,(top-p.y)/dy);
  float playY=top-(step16)*dy;
  float lx=floor(g.x), ly=floor(g.y);
  if(lx>=0.0&&lx<4.0&&ly>=0.0&&ly<16.0){
    int i=int(lx), j=int(ly);
    vec3 hue=i==0?vec3(1.0,0.36,0.22):i==1?vec3(1.0,0.76,0.18):i==2?vec3(0.20,0.88,0.72):vec3(0.95,0.42,0.86);
    bool hit=((LANES[i]>>j)&1)==1;
    float age=mod(step16-ly,16.0)/4.0; float lit=hit?exp(-2.6*age):0.0; float now=exp(-9.0*age);
    vec2 q=vec2((fract(g.x)-0.5)*0.47,-(fract(g.y)-0.5)*dy);
    float beat=mod(ly,4.0)<0.5?1.0:0.0;
    vec2 b=vec2(0.215,0.051)*(1.0+0.05*lit);
    vec3 base=hit?hue*0.62:vec3(0.17,0.13,0.30)+0.05*beat+0.10*now;
    col=mix(col,vec3(0.02,0.01,0.06),aa(rbox(q-vec2(0.0,-0.012),b,0.022)));
    float d=rbox(q,b,0.022); base=mix(base,hue*1.15+0.25,lit); base*=0.86+0.28*smoothstep(-0.06,0.06,q.y);
    col=mix(col,base,aa(d));
    if(hit) col=mix(col,mix(vec3(0.06,0.03,0.12),vec3(1.0),lit*0.2),aa(cross2(q,0.043,0.010)));
    else col=mix(col,vec3(0.48,0.43,0.68),aa(length(q)-0.010));
    col+=hue*lit*0.35*exp(-9.0*max(d,0.0))*step(0.0,d);
  }
  float line=abs(p.y-playY); float wrap=smoothstep(0.0,0.3,step16)*smoothstep(16.0,15.7,step16);
  col+=vec3(1.0,0.95,0.85)*(0.9*smoothstep(0.007,0.003,line)+0.12*exp(-26.0*line))*step(abs(p.x),0.96)*wrap;
  return vec4(col,1.0); }
