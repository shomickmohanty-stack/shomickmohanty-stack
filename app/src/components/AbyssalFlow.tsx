import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 v_uv;
  void main() {
    v_uv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  varying vec2 v_uv;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p, int octaves) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 8; i++) {
      if (i >= octaves) break;
      v += a * valueNoise(p);
      p = rot * p * 2.0 + vec2(100.0);
      a *= 0.5;
    }
    return v;
  }

  float waveSteepness(float x) {
    return pow(max(0.0, x), 1.5);
  }

  void main() {
    vec2 uv = v_uv;
    uv.y = 1.0 - uv.y;
    uv = (uv * 2.0 - 1.0) * vec2(u_resolution.x / u_resolution.y, 1.0);

    float t = u_time * 0.4;

    vec2 waveDir1 = normalize(vec2(0.3, 0.7));
    vec2 waveDir2 = normalize(vec2(-0.6, 0.4));
    vec2 waveDir3 = normalize(vec2(0.1, -0.9));

    float wave1 = 0.0;
    float wave2 = 0.0;
    float wave3 = 0.0;
    float detail = 0.0;

    for (int i = 0; i < 50; i++) {
      float fi = float(i);
      // Wave 1
      float freq1 = 0.5 + fi * 0.15;
      float phase1 = dot(uv, waveDir1 * freq1) + t * (1.0 + fi * 0.1);
      wave1 += sin(phase1) / freq1;
      // Wave 2
      float freq2 = 0.6 + fi * 0.18;
      float phase2 = dot(uv, waveDir2 * freq2) + t * (0.8 + fi * 0.08);
      wave2 += sin(phase2) / freq2;
      // Wave 3
      float freq3 = 0.4 + fi * 0.12;
      float phase3 = dot(uv, waveDir3 * freq3) - t * (1.2 + fi * 0.12);
      wave3 += sin(phase3) / freq3;
    }

    float turbulence = fbm(uv * 1.5 + vec2(t * 0.1, t * 0.15), 4) * 0.4 - 0.2;
    float height = wave1 * 0.3 + wave2 * 0.25 + wave3 * 0.2 + turbulence;

    for (int i = 0; i < 50; i++) {
      float fi = float(i);
      float freq = 2.0 + fi * 0.8;
      float phase = dot(uv, normalize(vec2(0.5, 0.5)) * freq) + t * (2.0 + fi * 0.2);
      detail += sin(phase) / freq;
    }

    float steepness = waveSteepness(height + detail * 0.1);
    float foam = smoothstep(0.5, 0.8, steepness);
    float sharp_foam = smoothstep(0.7, 0.9, steepness);

    vec3 deepWater = vec3(0.01, 0.018, 0.03);
    vec3 midWater = vec3(0.05, 0.07, 0.10);
    vec3 shallowWater = vec3(0.12, 0.14, 0.18);
    vec3 foamColor = vec3(0.9, 0.95, 1.0);

    vec3 color = mix(deepWater, midWater, smoothstep(0.0, 0.3, steepness));
    color = mix(color, shallowWater, smoothstep(0.2, 0.5, steepness));
    color = mix(color, foamColor, foam);

    float heightMap = smoothstep(-0.5, 0.8, height);

    if (u_mouse.x > 0.0) {
      vec2 mUV = (u_mouse / u_resolution) * 2.0 - 1.0;
      mUV.x *= u_resolution.x / u_resolution.y;
      float dist = length(uv - mUV);
      heightMap *= 1.0 - smoothstep(0.0, 0.8, dist);
    }

    color += vec3(0.02, 0.03, 0.05) * heightMap;
    color = mix(color, foamColor, sharp_foam * 0.8);

    float sparkle = pow(valueNoise(uv * 50.0 + t), 20.0) * 0.5;
    color += vec3(0.8, 0.9, 1.0) * sparkle * steepness * (1.0 - foam);

    color += (hash(uv * u_resolution) - 0.5) * 0.02;

    float vignette = 1.0 - dot(uv * 0.5, uv * 0.5);
    color *= 0.5 + vignette * 0.5;

    color = color / (1.0 + color * 0.2);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

function OceanPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });

  const uniforms = useMemo(() => ({
    u_time: { value: 0 },
    u_resolution: { value: new THREE.Vector2(size.width, size.height) },
    u_mouse: { value: new THREE.Vector2(0, 0) },
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.u_time.value = state.clock.elapsedTime;
      material.uniforms.u_resolution.value.set(size.width, size.height);

      // Smooth mouse tracking
      const targetX = state.pointer.x * size.width * 0.5 + size.width * 0.5;
      const targetY = -state.pointer.y * size.height * 0.5 + size.height * 0.5;
      mouseRef.current.x += (targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetY - mouseRef.current.y) * 0.05;
      material.uniforms.u_mouse.value.set(mouseRef.current.x, mouseRef.current.y);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function AbyssalFlow() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas
        orthographic
        camera={{ zoom: 1, position: [0, 0, 1] }}
        gl={{ antialias: false, alpha: false }}
        dpr={Math.min(window.devicePixelRatio, 1.5)}
      >
        <OceanPlane />
      </Canvas>
    </div>
  );
}
