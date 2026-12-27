// Three hot-air balloons over rolling hills on a bright morning; they rise and sink, the hills stay.
float aa(float d){ return smoothstep(0.006,-0.006,d); }
vec3 balloon(vec3 col, vec2 p, vec2 c, float s, vec3 a, vec3 b){
  vec2 q=(p-c)/s;
  float env=min(length(q-vec2(0.0,0.12))-0.42, max(abs(q.x)-mix(0.09,0.40,clamp((q.y+0.46)/0.50,0.0,1.0)), max(-0.46-q.y, q.y-0.10)));
  float u=q.x/max(sqrt(max(0.18-(q.y-0.12)*(q.y-0.12),0.02)),0.12);
  float g=asin(clamp(u,-1.0,1.0))+iPhase;
  vec3 e=mod(floor(g*2.5464791+0.37),2.0)<0.5?a:b;
  e*=1.08-0.45*smoothstep(-0.3,1.0,u);
  col=mix(col,e,aa(env*s));
  float rope=min(abs(q.x-0.09-(q.y+0.46)*0.0)-0.006, abs(q.x+0.09)-0.006);
  col=mix(col,vec3(0.20,0.14,0.12),aa(max(rope*s,max(q.y+0.45,-0.66-q.y)*s)));
  col=mix(col,vec3(0.55,0.30,0.14),aa(max(abs(q.x)-0.12,abs(q.y+0.73)-0.08)*s));
  col=mix(col,vec3(1.0,0.75,0.15),aa((length((q-vec2(0.0,-0.53))*vec2(1.6,1.0))-0.04-0.03*exp(-4.0*iBeat.x))*s));
  return col;
}
float cloud(vec2 p){ return min(min(length(p)-0.16,length(p-vec2(0.17,-0.04))-0.12),length(p+vec2(0.17,0.04))-0.11); }
vec4 effect(vec2 p){
  vec3 col=mix(vec3(0.99,0.91,0.74),vec3(0.30,0.68,0.90),smoothstep(-0.7,1.4,p.y));
  float sx=0.06*sin(iPhase);
  col=mix(col,vec3(1.0,0.98,0.95),aa(cloud(p-vec2(-0.55+sx,1.05))));
  col=mix(col,vec3(1.0,0.98,0.95),aa(cloud((p-vec2(0.62-sx,0.05))*1.3)/1.3));
  col=balloon(col,p,vec2(-0.48,0.50+0.06*sin(iPhase+2.0)),0.62,vec3(0.16,0.55,0.50),vec3(0.98,0.80,0.25));
  col=balloon(col,p,vec2(0.60,0.92+0.05*sin(iPhase+4.0)),0.46,vec3(0.45,0.24,0.62),vec3(0.97,0.60,0.62));
  col=balloon(col,p,vec2(0.14,0.04+0.08*sin(iPhase)),1.05,vec3(0.90,0.20,0.17),vec3(0.99,0.93,0.80));
  col=mix(col,vec3(0.56,0.73,0.42),aa(p.y-(-0.80+0.14*sin(p.x*2.4+1.0))));
  float h2=-1.08+0.16*sin(p.x*2.9+4.0);
  vec3 f=mod(floor((p.x+p.y*0.7)*9.0),2.0)<0.5?vec3(0.33,0.57,0.28):vec3(0.40,0.64,0.30);
  col=mix(col,f,aa(p.y-h2));
  float h3=-1.42+0.12*sin(p.x*2.0);
  col=mix(col,vec3(0.17,0.35,0.22),aa(p.y-h3));
  return vec4(col,1.0);
}
