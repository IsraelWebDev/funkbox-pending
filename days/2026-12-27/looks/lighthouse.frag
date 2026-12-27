// A striped lighthouse on a headland at dusk: the lamp sweeps once per loop and the sea swells.
float aa(float d){ return smoothstep(0.006,-0.006,d); }
float box(vec2 p, vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.0))+min(max(d.x,d.y),0.0); }
float hh(vec2 c){ return fract(sin(dot(c,vec2(41.3,289.1)))*4513.7); }
float wave(float x, float k, float m, float a){ return a*sin(x*k+iPhase*m)+a*0.4*sin(x*k*2.3-iPhase*m); }
vec4 effect(vec2 p){
  float y=p.y;
  vec3 col=mix(vec3(1.0,0.66,0.36), vec3(0.83,0.30,0.45), smoothstep(-0.45,0.35,y));
  col=mix(col, vec3(0.09,0.10,0.32), smoothstep(0.25,1.35,y));
  vec2 c=floor(p*13.0); float h=hh(c);
  if(y>0.55 && h>0.91){ float tw=0.6+0.4*sin(iPhase*3.0+h*60.0); col+=tw*aa(length(fract(p*13.0)-0.5)-0.09)*vec3(0.9); }
  col=mix(col, vec3(1.0,0.90,0.55), aa(length(p-vec2(-0.55,-0.28))-0.27));
  vec2 lamp=vec2(0.20,0.70);
  float an=atan(p.y-lamp.y,p.x-lamp.x), sw=iPhase;
  float d=abs(mod(an-sw+3.14159,6.28318)-3.14159), d2=abs(mod(an-sw,6.28318)-3.14159);
  float beam=smoothstep(0.20,0.10,min(d,d2))*exp(-0.55*length(p-lamp));
  col=mix(col, vec3(1.0,0.95,0.70), beam*0.75);
  // far sea
  float s1=-0.42+wave(p.x,7.0,1.0,0.018);
  col=mix(col, vec3(0.24,0.30,0.55), aa(y-s1));
  float glint=step(0.55,sin(y*90.0+iPhase*4.0))*smoothstep(0.30,0.0,abs(p.x+0.55))*aa(y-s1);
  col=mix(col, vec3(1.0,0.78,0.42), glint*0.8);
  // rock
  float top=-0.45+0.14*smoothstep(0.55,0.1,abs(p.x-0.28))+0.02*sin(p.x*23.0);
  float rock=max(y-top, abs(p.x-0.34)-0.62-(-0.45-y)*0.5);
  col=mix(col, vec3(0.16,0.11,0.17), aa(rock)*step(-1.2,y));
  // tower
  float t=clamp((y+0.33)/0.88,0.0,1.0); float w=mix(0.19,0.115,t);
  float tower=max(abs(p.x-0.20)-w, abs(y-0.11)-0.44);
  vec3 tc=mod(floor((y+0.33)/0.176),2.0)<0.5?vec3(0.88,0.18,0.16):vec3(0.97,0.94,0.86);
  tc*=1.0-0.35*smoothstep(-w,w,p.x-0.20);
  col=mix(col,tc,aa(tower));
  col=mix(col,vec3(0.10,0.08,0.14),aa(box(p-vec2(0.20,-0.24),vec2(0.045,0.09))));
  col=mix(col,vec3(1.0,0.80,0.30),aa(box(p-vec2(0.20,0.20),vec2(0.03,0.045))));
  col=mix(col,vec3(0.11,0.09,0.16),aa(box(p-vec2(0.20,0.575),vec2(0.17,0.025))));
  float flash=exp(-3.0*iBeat.x);
  col=mix(col,mix(vec3(1.0,0.86,0.40),vec3(1.0),flash),aa(box(p-lamp,vec2(0.095,0.10))));
  col=mix(col,vec3(0.11,0.09,0.16),aa(box(p-lamp,vec2(0.008,0.10))));
  float roof=max(y-(0.99-1.25*abs(p.x-0.20)), 0.80-y);
  col=mix(col,vec3(0.80,0.16,0.16),aa(roof));
  col=mix(col,vec3(0.11,0.09,0.16),aa(length(p-vec2(0.20,1.0))-0.03));
  // boat
  float bob=0.02*sin(iPhase*2.0);
  vec2 b=rot(p-vec2(-0.50,-0.66+bob),0.06*sin(iPhase*2.0+1.0));
  // near seas
  float s2=-0.70+wave(p.x,5.0,-1.0,0.035);
  col=mix(col,vec3(0.10,0.09,0.12),aa(max(abs(b.x)-0.19-b.y*0.8, abs(b.y)-0.05)));
  col=mix(col,vec3(0.97,0.94,0.86),aa(max(max(b.x-0.14+(b.y-0.05)*0.45, 0.01-b.x), 0.06-b.y)));
  col=mix(col,vec3(0.95,0.55,0.25),aa(max(max(-b.x-0.11+(b.y-0.05)*0.35, b.x+0.01), 0.06-b.y)));
  col=mix(col,vec3(0.14,0.20,0.45),aa(y-s2));
  col=mix(col,vec3(0.75,0.82,0.95),aa(abs(y-s2)-0.012));
  float s3=-1.02+wave(p.x,4.0,1.0,0.06);
  col=mix(col,vec3(0.08,0.13,0.33),aa(y-s3));
  col=mix(col,vec3(0.55,0.68,0.90),aa(abs(y-s3)-0.014));
  float s4=-1.38+wave(p.x,3.0,-1.0,0.07);
  col=mix(col,vec3(0.04,0.07,0.20),aa(y-s4));
  col=mix(col,vec3(0.40,0.52,0.80),aa(abs(y-s4)-0.014));
  return vec4(col,1.0);
}
