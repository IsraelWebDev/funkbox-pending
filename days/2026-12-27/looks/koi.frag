// Koi seen from above: three fish circle a pond once per loop among lily pads, rings opening on the beat.
float aa(float d){ return smoothstep(0.006,-0.006,d); }
vec3 koi(vec3 col, vec2 p, float r, float a0, float s, vec3 body, vec3 spot, float way){
  float a=a0+way*iPhase;
  vec2 c=vec2(cos(a),sin(a)*1.35)*r;
  vec2 dir=normalize(vec2(-sin(a),cos(a)*1.35)*way);
  vec2 q=p-c; q=vec2(dot(q,dir), dot(q,vec2(-dir.y,dir.x)))/s;
  q.y+=0.07*sin(q.x*6.0+iPhase*8.0)*smoothstep(0.2,-0.5,q.x);
  float w=0.17*sqrt(max(1.0-pow((q.x-0.02)/0.44,2.0),0.0))*mix(0.45,1.0,smoothstep(-0.42,0.05,q.x));
  float b=max(abs(q.y)-w, abs(q.x-0.02)-0.44);
  float tail=max(abs(q.y)-(-q.x-0.34)*0.75-0.02, max(q.x+0.34,-0.68-q.x));
  float fin=length(vec2((q.x-0.06)*1.3, abs(q.y)-0.19))-0.085;
  float all_=min(min(b,tail),fin);
  vec2 sq=p-c-vec2(0.07,-0.09);
  col=mix(col,col*0.55,aa(length(sq/s)*s-0.22*s));
  col=mix(col,body*0.85+0.12,aa(min(tail,fin)*s));
  col=mix(col,body,aa(b*s));
  float sp=min(length((q-vec2(0.17,0.02))*vec2(1.0,1.2))-0.11, length(q-vec2(-0.17,-0.03))-0.09);
  col=mix(col,spot,aa(max(sp,b)*s));
  col=mix(col,vec3(0.05,0.05,0.08),aa((length(vec2(q.x-0.34,abs(q.y)-0.07))-0.028)*s));
  return col;
}
vec3 pad(vec3 col, vec2 p, vec2 c, float r, float turn){
  vec2 q=rot(p-c, turn+0.12*sin(iPhase+c.x*3.0));
  float d=length(q)-r; float notch=abs(atan(q.y,q.x))-0.30;
  col=mix(col,col*0.55,aa(length(p-c-vec2(0.08,-0.10))-r));
  float m=max(d,-notch*length(q));
  col=mix(col,vec3(0.36,0.66,0.30),aa(m));
  col=mix(col,vec3(0.56,0.82,0.40),aa(max(m, abs(mod(atan(q.y,q.x),0.7854)-0.39)*length(q)-0.007)));
  return col;
}
vec4 effect(vec2 p){
  vec3 col=mix(vec3(0.03,0.27,0.33),vec3(0.10,0.52,0.52),smoothstep(1.9,0.0,length(p-vec2(-0.3,0.4))));
  col+=0.035*sin(p.x*7.0+sin(p.y*5.0+iPhase))*sin(p.y*6.0-iPhase);
  for(int i=0;i<3;i++){
    float fi=float(i);
    vec2 c=vec2(-0.45+0.5*fi, 0.9-0.95*fi);
    float k=fract((iBeat.z+iBeat.x)/4.0+fi*0.33);
    float d=abs(length(p-c)-0.05-0.55*k)-0.008;
    col=mix(col,vec3(0.75,0.95,0.92),aa(d)*(1.0-k)*0.8);
  }
  col=koi(col,p,0.55,0.3,1.05,vec3(0.97,0.95,0.90),vec3(0.95,0.35,0.10),1.0);
  col=koi(col,p,0.62,2.5,0.90,vec3(0.98,0.55,0.08),vec3(0.98,0.93,0.85),1.0);
  col=koi(col,p,0.34,4.6,0.75,vec3(0.90,0.17,0.12),vec3(0.99,0.80,0.25),1.0);
  col=pad(col,p,vec2(-0.82,1.35),0.42,0.6);
  col=pad(col,p,vec2(0.86,0.98),0.27,2.6);
  col=pad(col,p,vec2(0.78,-1.18),0.46,-2.2);
  col=pad(col,p,vec2(-0.80,-0.95),0.24,1.0);
  vec2 f=p-vec2(0.70,-1.02);
  float a=atan(f.y,f.x), rr=length(f);
  col=mix(col,vec3(0.98,0.62,0.75),aa(rr-0.17*(0.65+0.35*abs(cos(a*4.0)))));
  col=mix(col,vec3(1.0,0.88,0.35),aa(rr-0.05));
  return vec4(col,1.0);
}
