// orbit_dots: rings of glowing dots, each ring turning a whole number of times per loop
uniform int k_rings; // @param 7 11 10
uniform int k_dots;  // @param 8 16 12
vec4 effect(vec2 p) {
  float r = length(p), a = atan(p.y, p.x);
  vec3 col = vec3(0.02, 0.01, 0.05);
  for (int i = 1; i <= 11; i++) {
    if (i > k_rings) break;
    float fi = float(i);
    float R = 0.15 * fi;
    float dir = (i % 2 == 0) ? 1.0 : -1.0;
    float n = float(k_dots + 2 * i);
    float aa = a + dir * iPhase * float(1 + i % 3) / n;
    float cell = fract(aa * n / 6.2831853 + 0.5) - 0.5;
    float d = length(vec2(cell * 6.2831853 * R / n, r - R));
    float pulse = 0.5 + 0.5 * sin(fi * 0.9 - 2.0 * iPhase);
    float glow = 0.0009 / (d * d + 0.00025) * (0.3 + 0.7 * pulse);
    col += palette(fi / 11.0 + 0.08 * cell) * glow * 0.5;
  }
  col += palette(r * 0.4 + 0.5) * 0.12 * smoothstep(1.8, 0.0, r);
  return vec4(1.0 - exp(-col * 1.6), 1.0);
}
