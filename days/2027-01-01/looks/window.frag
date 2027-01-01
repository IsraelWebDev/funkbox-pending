// A wet shop window at dusk: an umbrella stand glows behind the glass, drops bend the picture.
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
float S(float d,float b){ return smoothstep(b,-b,d); }
vec3 dye(float i){ return i<1.0?vec3(0.88,0.15,0.14):i<2.0?vec3(0.97,0.72,0.14):i<3.0?vec3(0.08,0.52,0.56):i<4.0?vec3(0.95,0.45,0.55):vec3(0.20,0.32,0.68); }
vec3 shop(vec2 p, float b){ vec3 col=mix(vec3(0.42,0.20,0.13),vec3(0.20,0.09,0.09),smoothstep(-0.2,1.6,length(p-vec2(0.0,0.35)))); col+=vec3(0.9,0.5,0.2)*0.05*step(0.5,fract(p.x*3.0));
  col=mix(col,vec3(0.24,0.12,0.08),S(p.y+0.92,b)); 
  for(int i=0;i<3;i++){ float f=float(i)-1.0; vec2 l=vec2(f*0.66,1.10-0.16*f*f); col=mix(col,vec3(0.08,0.05,0.05),S(max(abs(p.x-l.x)-0.006,l.y-p.y),b)); float d=length(p-l); col+=vec3(1.0,0.62,0.25)*0.16/(0.08+d*d*3.0)*0.35; col=mix(col,vec3(1.0,0.90,0.62),S(d-0.10,b)); }
  for(int i=0;i<5;i++){ float f=float(i); vec2 a=vec2((f-2.0)*0.13,-0.62), t=vec2((f-2.0)*0.30,0.26-0.05*abs(f-2.0)); vec2 u=normalize(t-a); vec2 q=p-a; float y=dot(q,u), x=dot(q,vec2(u.y,-u.x)); float L=length(t-a);
    float wd=0.085*smoothstep(L*0.98,L*0.55,y)+0.012; wd*=smoothstep(-0.2,0.25,y)*0.5+0.5; float d=max(abs(x)-wd,max(y-L,-y)); vec3 c=dye(f)*(0.75+0.45*smoothstep(-0.09,0.09,-x)); c*=1.0-0.25*step(0.5,fract(x*18.0+y*1.5)); col=mix(col,c,S(d,b));
    vec2 hk=q-u*(L+0.10)-vec2(u.y,-u.x)*0.055; float hd=dot(hk,u); float h=abs(length(hk)-0.055)-0.017; h=hd>0.0?h:1.0; h=min(h,seg(q,u*L,u*(L+0.10))-0.017); col=mix(col,vec3(0.72,0.42,0.20),S(h,b)); }
  vec2 v=p-vec2(0.0,-0.78); float pot=max(abs(v.x)-0.40+0.10*(0.25-v.y),abs(v.y)-0.27); vec3 pc=mix(vec3(0.80,0.58,0.25),vec3(0.42,0.24,0.10),smoothstep(-0.35,0.4,v.x)); pc*=0.85+0.15*smoothstep(0.1,0.2,abs(fract(v.y*9.0)-0.5)); col=mix(col,pc,S(pot,b)); return col; }
// drops on the glass: still beads plus runners that slide a whole cell count per loop
vec3 beads(vec2 p, float n, float run){ vec2 g=p*n; float col=floor(g.x); g.y+=h1(vec2(col,7.0))+run*iLoop; vec2 c=vec2(col,mod(floor(g.y),run>0.0?run:997.0)); vec2 f=fract(g)-0.5; float a=h1(c+n), b=h1(c+n+3.1); if(a<0.42) return vec3(0.0); vec2 o=(vec2(b,h1(c+5.5))-0.5)*0.45; float r=0.10+0.20*(a-0.42); vec2 d=(f-o)*vec2(1.0,run>0.0?0.72:0.9); float l=length(d)/r; float m=smoothstep(1.0,0.86,l); return vec3(d/r*m,m); }
vec4 effect(vec2 p){ vec3 d=beads(p,4.0,8.0), e=beads(p+3.0,9.0,0.0), s=beads(p+7.0,17.0,0.0); vec3 w=d.z>0.0?d:(e.z>0.0?e:s); float breath=0.5+0.5*sin(iPhase);
  vec3 blur=shop(p,0.035); blur=mix(blur,vec3(0.45,0.52,0.60),0.10+0.05*smoothstep(0.3,1.8,abs(p.y)));
  vec3 drop=shop(p-w.xy*0.55,0.03); drop*=0.75+0.45*smoothstep(-0.8,0.8,-w.y); drop+=0.75*smoothstep(0.30,0.12,length(w.xy-vec2(-0.35,0.42))); 
  vec3 col=mix(blur,drop,w.z); col*=0.97+0.05*breath; 
  float fr=min(1.0-abs(p.x),1.7778-abs(p.y)); col=mix(col,vec3(0.07,0.20,0.19),S(fr-0.075,0.004)); col=mix(col,vec3(0.13,0.34,0.31),S(abs(fr-0.045)-0.010,0.004));
  return vec4(col,1.0); }
