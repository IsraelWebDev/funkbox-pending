// A bar chart as a little isometric city on cream paper: every block is a column that grows on the beat.
float hs(vec2 p){ return fract(sin(dot(p,vec2(12.7,311.7)))*43758.5); }
vec4 effect(vec2 p){
  vec3 col=mix(vec3(0.99,0.93,0.80),vec3(0.98,0.84,0.68),0.5-0.5*p.y/1.8);
  col=mix(col,vec3(0.96,0.42,0.22),smoothstep(0.004,-0.004,length(p-vec2(0.45,1.15))-0.27));
  float s=0.20; float beat=iBeat.z+1.0-pow(1.0-clamp(iBeat.x*2.2,0.0,1.0),3.0);
  for(int d=0;d<13;d++){ for(int i=0;i<7;i++){
    int j=d-i; if(j<0||j>6) continue;
    vec2 g=vec2(float(i),float(j));
    vec2 o=vec2((g.x-g.y)*s*0.92, 0.12-(g.x+g.y)*s*0.53);
    float rise=0.5+0.5*sin(beat*1.5707963+hs(g)*6.2831853);
    float h=0.06+(0.18+0.55*hs(g+3.0))*(0.35+0.65*rise)*(1.0-0.07*float(d));
    vec2 q=p-o; float w=s*0.84, t=w*0.577;
    float ax=abs(q.x);
    float k=floor(hs(g+9.0)*4.0);
    vec3 base=k<1.0?vec3(0.10,0.36,0.78):k<2.0?vec3(0.93,0.29,0.20):k<3.0?vec3(0.99,0.70,0.10):vec3(0.06,0.55,0.46);
    float top=ax/w+abs(q.y-h)/t;
    float side=step(ax,w)*step(-t*(1.0-ax/w),q.y)*step(q.y,h-t*(1.0-ax/w));
    if(side>0.5){ col=base*(q.x<0.0?0.82:0.56); float rows=step(0.55,fract((q.y+ax*0.577)*16.0))*step(0.2,fract(ax*22.0))*step(ax,w*0.86); col=mix(col,col*1.35,rows*0.5); }
    if(top<1.0) col=mix(base,vec3(1.0),0.28);
  }}
  return vec4(col,1.0);
}
