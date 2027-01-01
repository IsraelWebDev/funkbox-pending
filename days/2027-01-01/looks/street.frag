// Umbrellas from above, crossing wet cobbles in the rain. Each one walks its lane once per loop.
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec3 dye(float i){ i=mod(i,6.0); return i<1.0?vec3(0.90,0.16,0.14):i<2.0?vec3(0.98,0.74,0.14):i<3.0?vec3(0.10,0.55,0.60):i<4.0?vec3(0.96,0.92,0.84):i<5.0?vec3(0.95,0.46,0.55):vec3(0.16,0.26,0.58); }
// canopy seen from above: eight panels with scalloped hems; returns colour and coverage
vec4 canopy(vec2 q, float r, float turn, vec3 c, float two){
  q=rot(q,turn); float a=atan(q.y,q.x), d=length(q)/r, n=8.0, k=6.2831853/n;
  float cell=floor(a/k+0.5), f=a-cell*k; float hem=0.93+0.07*cos(f*2.0)/cos(k)*1.0-0.10*(1.0-pow(abs(f)/(0.5*k),2.0));
  float cov=smoothstep(0.012,-0.012,d-hem);
  vec3 col=mix(c,mix(c,vec3(1.0,0.97,0.90),0.92),two*step(0.5,mod(cell,2.0)));
  vec2 dir=rot(vec2(cos(cell*k),sin(cell*k)),-turn); float lit=dot(dir,normalize(vec2(-0.6,0.8)));
  col*=0.80+0.26*lit*smoothstep(0.0,0.5,d)+0.10*(1.0-d);
  col*=1.0-0.35*smoothstep(0.045,0.0,abs(abs(f)-0.5*k)*d)*smoothstep(0.05,0.3,d);
  col=mix(col,vec3(0.15,0.12,0.12),smoothstep(0.065,0.045,d)); col+=0.5*smoothstep(0.022,0.008,length(q/r-vec2(-0.01,0.015)));
  return vec4(col,cov); }
vec3 ground(vec2 p){ vec2 g=p*vec2(4.2,6.0); g.x+=0.5*mod(floor(g.y),2.0); vec2 c=floor(g), f=fract(g)-0.5;
  float e=max(abs(f.x)*0.92,abs(f.y)*0.96); float st=smoothstep(0.48,0.40,e); float t=h1(c);
  vec3 col=mix(vec3(0.045,0.06,0.085),mix(vec3(0.13,0.17,0.23),vec3(0.20,0.25,0.32),t),st);
  col+=vec3(0.95,0.62,0.25)*0.20*st*smoothstep(0.55,0.0,length(f-vec2(-0.1,0.18)))*smoothstep(1.5,-0.2,length(p-vec2(0.7,1.0)));
  col+=vec3(0.30,0.55,0.75)*0.14*st*smoothstep(0.5,0.0,length(f-vec2(0.1,0.2)))*smoothstep(1.7,0.0,length(p-vec2(-0.7,-0.9))); return col; }
vec4 effect(vec2 p){ vec3 col=ground(p);
  for(int i=0;i<26;i++){ float f=float(i); vec2 c=vec2(h1(vec2(f,1.7))*2.2-1.1,h1(vec2(f,8.1))*3.8-1.9); float a=fract(iLoop*4.0+h1(vec2(f,3.3))); float r=length((p-c)*vec2(1.0,1.15));
    col+=vec3(0.55,0.70,0.82)*0.42*(1.0-a)*smoothstep(0.011,0.0,abs(r-0.17*a)); }
  for(int pass=0;pass<2;pass++) for(int i=0;i<12;i++){ float f=float(i); float s=mod(f,2.0)<1.0?1.0:-1.0;
    float span=5.4; float ln=mod(f,6.0); s=mod(ln,2.0)<1.0?1.0:-1.0; float u=fract(ln*0.29+0.5*floor(f/6.0)+0.07*h1(vec2(f,5.0))+s*iLoop); vec2 c=vec2(-0.90+0.36*ln+0.03*sin(iPhase*2.0+f*2.0),(u-0.5)*span);
    float r=0.34+0.07*h1(vec2(f,2.0)); float bob=1.0+0.025*sin(iPhase*8.0+f*1.7);
    if(pass==0){ float sh=length(p-c-vec2(0.09,-0.15))/r; col*=1.0-0.62*smoothstep(1.08,0.72,sh); }
    else { float step2=iPhase*8.0+f*1.7; for(int k=0;k<2;k++){ float w=k==0?1.0:-1.0; vec2 ft=p-c-vec2(0.06*w,s*(r*0.98+0.05*w*sin(step2))); float fd=length(ft*vec2(1.7,1.0))-0.055; col=mix(col,vec3(0.07,0.05,0.05),smoothstep(0.006,-0.006,fd)); }
      vec4 um=canopy(p-c,r*bob,0.3*sin(iPhase+f)+f,dye(f),step(0.5,mod(f*0.5+0.25,1.0))); col=mix(col,um.rgb,um.a); } }
  vec2 rn=vec2(p.x*26.0+p.y*2.0,0.0); rn.y=p.y*1.3+iLoop*8.0+h1(vec2(floor(rn.x),2.0)); vec2 ci=vec2(floor(rn.x),mod(floor(rn.y),8.0)); float on=step(0.80,h1(ci+4.0)); float fy=fract(rn.y); col+=vec3(0.75,0.85,0.95)*0.22*on*smoothstep(0.16,0.0,abs(fract(rn.x)-0.5))*smoothstep(0.0,0.1,fy)*smoothstep(0.35,0.1,fy);
  return vec4(col,1.0); }
