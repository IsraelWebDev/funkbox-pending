// A split-flap departure board: amber and ivory flaps clatter over in a diagonal wave, one wave per beat.
float box(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.0))+min(max(d.x,d.y),0.0)-r; }
float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*13758.5); }
vec3 ink(float k){ k=fract(k); return k<0.4?vec3(0.11,0.11,0.13):k<0.6?vec3(1.0,0.68,0.10):k<0.75?vec3(0.95,0.93,0.86):k<0.88?vec3(0.93,0.30,0.14):vec3(0.11,0.11,0.13); }
vec4 effect(vec2 p){
  vec2 cell=vec2(0.40,0.56); vec2 g=p/cell; vec2 id=floor(g); vec2 f=(fract(g)-0.5)*cell;
  float delay=0.5*fract((id.x-id.y)*0.11);
  float e=clamp((iBeat.x-delay)/0.45,0.0,1.0);
  float n=mod(iBeat.z,4.0);
  vec3 a=ink(hs(id+n*7.0)), b=ink(hs(id+mod(n+1.0,4.0)*7.0));
  vec3 col=vec3(0.025,0.025,0.03);
  float tile=smoothstep(0.004,-0.004,box(f,cell*0.5-0.014,0.025));
  vec3 face;
  if(f.y>0.0){ face=b; // top: next flap revealed behind the falling one
    float h=max(cos(min(e,0.5)*3.14159),0.0);
    if(e<0.5 && f.y<h*cell.y*0.5) face=a*(0.6+0.4*h);
    face*=1.12;
  } else { face=a;
    float h=max(-cos(max(e,0.5)*3.14159),0.0);
    if(e>0.5 && -f.y<h*cell.y*0.5) face=b*(0.55+0.45*h);
    else if(e>0.5) face*=1.0-0.4*(1.0-h)*0.6;
    face*=0.86;
  }
  if(e>=1.0) face=b*(f.y>0.0?1.12:0.86);
  col=mix(col,face,tile);
  col=mix(col,vec3(0.0),smoothstep(0.007,0.003,abs(f.y))*tile);
  float pin=length(vec2(abs(f.x)-cell.x*0.5+0.02,f.y)); col=mix(col,vec3(0.55),smoothstep(0.02,0.014,pin));
  col*=1.0-0.18*dot(p*vec2(0.6,0.3),p*vec2(0.6,0.3));
  return vec4(col,1.0);
}
