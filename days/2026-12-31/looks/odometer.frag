// A car dashboard: the odometer drum rolls over from 2026 to 2027 while the needle swings.
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float arcd(vec2 p, float r, float mid, float h){ float c=cos(mid), s=sin(mid); p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);
  return abs(atan(p.y,p.x))<h ? abs(length(p)-r) : length(vec2(p.x,abs(p.y))-r*vec2(cos(h),sin(h))); }
// distance to the pen line of a digit, 0.5 wide and 1 high
float d2(vec2 p){ return min(arcd(p-vec2(0.0,0.25),0.25,1.13,1.83),min(seg(p,vec2(0.191,0.089),vec2(-0.25,-0.5)),seg(p,vec2(-0.25,-0.5),vec2(0.25,-0.5)))); }
float d0(vec2 p){ return abs(length(vec2(p.x,p.y-clamp(p.y,-0.25,0.25)))-0.25); }
float d6(vec2 p){ return min(abs(length(p-vec2(0.0,-0.25))-0.25),arcd(p-vec2(0.5,-0.25),0.75,2.55,0.6)); }
float d7(vec2 p){ return min(seg(p,vec2(-0.25,0.5),vec2(0.25,0.5)),seg(p,vec2(0.25,0.5),vec2(-0.08,-0.5))); }
float beatPos(){ return iLoop*8.0; }
// 0 while it is still 2026, 1 once it is 2027; back to 2026 before the loop wraps
float turn(float a, float b){ float t=beatPos(); return smoothstep(a,b,t)*(1.0-smoothstep(7.2,7.8,t)); }
float bx(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float S(float d){ return smoothstep(0.005,-0.005,d); }
vec4 effect(vec2 p){ float k=exp(-4.0*iBeat.x);
  vec3 leather=vec3(0.36,0.13,0.10)*(0.85+0.10*snoise2(p*26.0)+0.05*snoise2(p*60.0)); leather*=1.15-0.28*length(p-vec2(-0.3,0.7));
  vec3 col=leather; float sy=abs(p.y-1.38); col=mix(col,vec3(0.93,0.78,0.55),step(sy,0.010)*step(0.35,fract(p.x*9.0)));
  sy=abs(p.y+1.52); col=mix(col,vec3(0.93,0.78,0.55),step(sy,0.010)*step(0.35,fract(p.x*9.0)));
  vec2 c=p-vec2(0.0,-0.22); float r=length(c), a=atan(c.y,c.x);
  col*=1.0-0.55*smoothstep(0.16,-0.05,length(c-vec2(0.03,-0.07))-0.95);
  float ring=0.5+0.5*sin(a*2.0+0.8); col=mix(col,mix(vec3(0.32,0.34,0.38),vec3(0.97,0.97,0.94),ring*ring),S(r-0.95));
  col=mix(col,vec3(0.18),S(r-0.875)); vec3 face=mix(vec3(0.96,0.92,0.80),vec3(0.83,0.76,0.60),smoothstep(0.2,0.9,r)); col=mix(col,face,S(r-0.86));
  float ta=a+1.5708; if(ta>3.14159) ta-=6.28318; // 0 is straight down
  if(abs(ta)>0.75){ float n=3.14159/20.0; float f=abs(mod(a+n*0.5,n)-n*0.5)*r; float big=step(abs(mod(a+n*2.5,n*5.0)-n*2.5),n*0.5);
    col=mix(col,vec3(0.12,0.10,0.10),smoothstep(0.004,-0.004,f-mix(0.005,0.012,big))*step(mix(0.76,0.68,big),r)*step(r,0.82));
    float red=step(0.0,a)*step(a,0.62)+step(a,0.0)*step(-0.75,a); col=mix(col,vec3(0.85,0.16,0.10),red*step(0.825,r)*step(r,0.85)); }
  float ang=1.9-1.15*sin(iPhase-1.2)+0.10*k; vec2 dir=vec2(cos(ang),sin(ang)); vec2 cs=c-vec2(0.02,-0.03);
  col*=1.0-0.35*smoothstep(0.03,0.0,seg(cs,vec2(0.0),dir*0.70)); col=mix(col,vec3(0.88,0.18,0.10),S(seg(c,-dir*0.14,dir*0.72)-0.017+0.010*r)); 
  col=mix(col,vec3(0.13),S(r-0.10)); col=mix(col,vec3(0.45),S(length(c-vec2(-0.02,0.03))-0.035));
  vec2 o=c-vec2(0.0,-0.40); col=mix(col,vec3(0.10,0.10,0.11),S(bx(o,vec2(0.72,0.25),0.05)));
  for(int i=0;i<4;i++){ vec2 q=o-vec2((float(i)-1.5)*0.335,0.0); float w=bx(q,vec2(0.155,0.205),0.012); if(w<0.004){
      float y=q.y/0.205; float sc=i==3?turn(1.7,2.5):0.0; float bend=asin(clamp(y*0.92,-1.0,1.0))/1.17; // drum curvature
      float v=bend*0.62-0.0+sc*1.24; vec3 drum=i==3?vec3(0.86,0.20,0.12):vec3(0.95,0.93,0.88); vec3 ink=i==3?vec3(1.0,0.97,0.9):vec3(0.10);
      vec2 g=vec2(q.x/0.33,v); vec2 g2=vec2(q.x/0.33,v-1.24); float d;
      if(i==0||i==2) d=d2(g/0.92); else if(i==1) d=d0(g/0.92); else d=min(d6(vec2(g.x,g.y)/0.92),d7(g2/0.92));
      vec3 dc=mix(drum,ink,smoothstep(0.082,0.062,d)); dc*=1.0-0.75*pow(abs(y),2.6); dc+=0.10*smoothstep(0.25,0.0,abs(y-0.35)); col=mix(col,dc,S(w)); } }
  col+=0.10*smoothstep(0.02,-0.02,abs(c.x+c.y*0.6-0.05)-0.16)*S(r-0.86)*smoothstep(-0.2,0.8,c.y);
  return vec4(col,1.0); }
