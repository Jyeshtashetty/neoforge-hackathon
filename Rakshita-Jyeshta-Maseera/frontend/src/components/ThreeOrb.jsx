import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uMorph;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vNoise;

  // Compact 3D simplex-style organic wave
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float t = uTime * uSpeed;
    float n = noise(normal * 2.2 + vec3(t * 0.55, t * 0.35, -t * 0.45));
    float breathing = sin(uTime * 1.4) * 0.035;
    float displacement = (n - 0.5) * uMorph + breathing;

    vec3 displaced = position + normal * displacement;
    displaced.x += uPointer.x * 0.08 * (position.z + 1.0);
    displaced.y += uPointer.y * 0.08 * (position.z + 1.0);

    vNormal = normalize(normalMatrix * normal);
    vPos = displaced;
    vNoise = n;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uSpeed;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vNoise;

  void main() {
    vec3 terracotta = vec3(0.851, 0.467, 0.341); // #D97757
    vec3 warmSand   = vec3(0.922, 0.788, 0.678); // #EBC9AD
    vec3 deepClay   = vec3(0.690, 0.325, 0.212); // #B05336
    vec3 cream      = vec3(0.980, 0.976, 0.961); // #FAF9F5

    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
    float swirl = 0.5 + 0.5 * sin(vPos.y * 3.0 + vNoise * 4.0 + uTime * uSpeed * 0.8);

    vec3 baseCol = mix(deepClay, terracotta, swirl);
    baseCol = mix(baseCol, warmSand, smoothstep(0.35, 0.85, vNoise));
    vec3 finalCol = mix(baseCol, cream, fresnel * 0.42);

    gl_FragColor = vec4(finalCol, 0.96);
  }
`;

export default function ThreeOrb({ size = 140, isTyping = false, isThinking = false }) {
  const containerRef = useRef(null);
  const stateRef = useRef({ isTyping, isThinking, targetX: 0, targetY: 0 });

  useEffect(() => {
    stateRef.current.isTyping = isTyping;
    stateRef.current.isThinking = isThinking;
  }, [isTyping, isThinking]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 3.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uSpeed: { value: 0.7 },
      uMorph: { value: 0.16 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const geo = new THREE.IcosahedronGeometry(1.0, 32);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      stateRef.current.targetX = Math.max(-1, Math.min(1, nx));
      stateRef.current.targetY = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const { isTyping: typing, isThinking: thinking, targetX, targetY } = stateRef.current;

      const desiredSpeed = thinking ? 2.6 : typing ? 1.7 : 0.65;
      const desiredMorph = thinking ? 0.28 : typing ? 0.22 : 0.14;

      uniforms.uSpeed.value += (desiredSpeed - uniforms.uSpeed.value) * 0.08;
      uniforms.uMorph.value += (desiredMorph - uniforms.uMorph.value) * 0.08;
      uniforms.uTime.value += dt;

      uniforms.uPointer.value.x += (targetX - uniforms.uPointer.value.x) * 0.06;
      uniforms.uPointer.value.y += (targetY - uniforms.uPointer.value.y) * 0.06;

      mesh.rotation.y += dt * (thinking ? 1.1 : typing ? 0.55 : 0.22);
      mesh.rotation.x += dt * 0.12;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size }}
      className="select-none pointer-events-none flex items-center justify-center shrink-0"
      aria-hidden="true"
    />
  );
}
