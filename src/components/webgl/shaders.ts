export const liquidOrbVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHold;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;
  varying float vNoise;

  // Compact 3D Simplex-like trigonometric flow noise for smooth 60fps morphing
  float gyroid(vec3 p) {
    return dot(sin(p), cos(p.yzx));
  }

  float fbm(vec3 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 3; i++) {
      val += amp * gyroid(p);
      p = p * 1.85 + vec3(0.4, 0.7, 0.2);
      amp *= 0.48;
    }
    return val;
  }

  void main() {
    vec3 pos = position;
    float pointerDist = length(pos.xy - uPointer * 1.35);
    float pointerWave = exp(-pointerDist * 1.45) * 0.22;

    float freq = 1.65 + uHold * 1.9;
    float speed = 0.55 + uHold * 1.4;
    float n = fbm(pos * freq + vec3(uTime * speed, -uTime * speed * 0.65, uTime * 0.4));

    float displacement = n * (0.24 + uHold * 0.26) + pointerWave * sin(uTime * 3.5 + pointerDist * 5.0);
    pos += normal * displacement;

    vNoise = n;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const liquidOrbFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHold;
  uniform float uIsLight;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.35);

    // Palette
    vec3 deepObsidian = mix(vec3(0.04, 0.04, 0.07), vec3(0.92, 0.90, 0.98), uIsLight);
    vec3 electricPurple = vec3(0.545, 0.361, 0.965); // #8B5CF6
    vec3 neonPurple = vec3(0.659, 0.333, 0.969);     // #A855F7
    vec3 softLavender = vec3(0.769, 0.710, 0.992);   // #C4B5FD
    vec3 deepCrimson = vec3(0.525, 0.004, 0.027);    // #860107

    // Iridescent phase across curvature & noise
    float swirl = sin(vNoise * 5.2 + uTime * 0.9 + vWorldPos.y * 1.8) * 0.5 + 0.5;
    vec3 baseCol = mix(deepObsidian, electricPurple * 0.82, smoothstep(0.15, 0.85, swirl));
    baseCol = mix(baseCol, neonPurple, fresnel * 0.78);
    baseCol = mix(baseCol, softLavender, pow(fresnel, 3.6) * 0.85);

    // Selective crimson highlight along extreme silhouette + active hold energy
    float crimsonMask = smoothstep(0.55, 0.95, fresnel) * (0.28 + uHold * 0.58)
      * (0.5 + 0.5 * sin(vWorldPos.x * 2.5 - uTime * 1.4));
    baseCol = mix(baseCol, deepCrimson * 1.55, crimsonMask);

    // Specular liquid glass highlight
    vec3 lightDir = normalize(vec3(uPointer.x * 1.4 + 0.6, uPointer.y * 1.2 + 0.9, 1.3));
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);
    baseCol += softLavender * spec * (0.65 + uHold * 0.5);

    // Light-mode pearl translucency boost
    if (uIsLight > 0.5) {
      baseCol = mix(baseCol, vec3(0.96, 0.94, 1.0), 0.25);
    }

    float alpha = mix(0.92, 0.97, fresnel);
    gl_FragColor = vec4(baseCol, alpha);
  }
`;

export const liquidFloorVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const liquidFloorFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHold;
  uniform float uIsLight;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered);

    // Concentric ripple waves radiating from center + pointer
    vec2 ptrUv = centered - uPointer * 0.16;
    float ptrDist = length(ptrUv);
    float ripple = sin(dist * 34.0 - uTime * 1.65) * 0.5 + 0.5;
    float ptrRipple = sin(ptrDist * 48.0 - uTime * 3.1) * exp(-ptrDist * 5.2);

    vec3 darkBg = vec3(0.031, 0.031, 0.043);      // #08080B
    vec3 lightBg = vec3(0.955, 0.945, 0.988);
    vec3 base = mix(darkBg, lightBg, uIsLight);

    vec3 purpleGlow = vec3(0.545, 0.361, 0.965);
    vec3 crimsonGlow = vec3(0.525, 0.004, 0.027);

    float ringBand = smoothstep(0.32, 0.04, dist) * (0.24 + ripple * 0.26 + uHold * 0.35);
    vec3 reflection = mix(base, purpleGlow, ringBand * mix(0.52, 0.28, uIsLight));
    reflection += purpleGlow * max(ptrRipple, 0.0) * (0.28 + uHold * 0.3);
    reflection += crimsonGlow * smoothstep(0.18, 0.0, dist) * uHold * 0.45;

    // Fade softly toward horizon edges
    float edgeFade = smoothstep(0.52, 0.12, dist);
    vec3 finalCol = mix(base, reflection, edgeFade);

    gl_FragColor = vec4(finalCol, edgeFade * 0.94);
  }
`;
