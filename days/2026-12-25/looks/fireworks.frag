// New Year's sky: rockets burst on the beat over a row of roofs with lit windows, seen across water.
float h1(float n){ return fract(sin(n*91.3458+1.7)*47453.5453); }
vec3 hue(float h){ return clamp(abs(fract(h+vec3(0.0,0.667,0.333))*6.0-3.0)-1.0,0.0,1.0); }
vec3 burst(vec2 p, float k, float age){
  vec2 c=vec2(-0.62+1.24*h1(k), 0.02+0.62*h1(k+11.0));
  vec3 tint=mix(hue(h1(k+5.0)),vec3(1.0,0.85,0.55),0.2);
  vec3 col=vec3(0);
  float R=(0.46+0.26*h1(k+7.0))*(1.0-exp(-4.5*age));
  float fade=exp(-1.0*age)*(0.12+0.88*smoothstep(0.0,0.3,age));
  for(int i=0;i<44;i++){
    float a=6.2831853*(float(i)/44.0)+h1(k+float(i))*0.25;
    float sp=0.55+0.45*h1(k*3.0+float(i)*1.7);
    vec2 d=vec2(cos(a),sin(a));
    for(int j=0;j<4;j++){
      float back=1.0-0.11*float(j);
      vec2 q=c+d*R*sp*back+vec2(0.0,-0.045*age*age);
      float r=length(p-q);
      col+=tint*fade*(0.000085/(r*r+0.000040))*(1.0-0.23*float(j));
    }
  }
  col+=tint*exp(-9.0*age)*0.25*exp(-6.0*length(p-c));
  return col;
}
vec4 effect(vec2 p){
  float water=-0.56;
  bool refl=p.y<water;
  vec2 q=p;
  if(refl){ q.y=2.0*water-p.y; q.x+=0.012*sin(p.y*150.0+iPhase*3.0); }
  vec3 col=mix(vec3(0.015,0.015,0.06),vec3(0.07,0.04,0.17),smoothstep(0.7,-0.6,q.y));
  vec2 g=floor(q*70.0); float st=h1(g.x*13.0+g.y*71.0);
  col+=step(0.988,st)*0.35*(0.6+0.4*sin(iPhase*2.0+st*40.0));
  float beats=4.0;
  float t=iLoop*beats;
  for(int b=0;b<4;b++){
    float age=mod(t-float(b),beats);
    col+=burst(q,float(b)*23.0+iSeed,age*0.55);
    col+=burst(q,float(b)*23.0+iSeed+101.0,mod(age+2.0,beats)*0.55)*0.6;
  }
  float x=q.x*9.0; float id=floor(x);
  float H=water+0.08+0.36*h1(id+3.0);
  if(q.y<H){
    col=vec3(0.02,0.015,0.04);
    vec2 w=vec2(fract(x)*4.0,(q.y-water)*40.0); vec2 f=fract(w);
    float on=step(0.62,h1(floor(w.x)+floor(w.y)*9.0+id*31.0));
    col+=vec3(1.0,0.72,0.3)*on*step(0.2,f.x)*step(f.x,0.75)*step(0.25,f.y)*step(f.y,0.75)*0.8;
  }
  if(refl) col*=vec3(0.42,0.45,0.6)*(0.85+0.15*sin(p.y*230.0-iPhase*4.0));
  col=col/(0.8+col)*1.55;
  return vec4(col,1.0);
}
