"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { rig } from "@/lib/rig";

const vertex = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`;

const fragment = `
precision highp float;
varying vec2 vUv;
uniform float uTime, uScroll, uAspect, uBoost;
uniform vec2 uPointer;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.0; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = vUv - 0.5;
  uv.x *= uAspect;
  vec2 p = uv * 1.5 + vec2(0.0, -uScroll * 2.2) + uPointer * 0.06;
  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p + 3.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 3.2 * r);
  float ridge = pow(1.0 - abs(f * 2.0 - 1.0), 7.0);
  float sheen = smoothstep(0.3, 0.85, length(q));

  vec3 col = vec3(0.022, 0.025, 0.036);
  col = mix(col, vec3(0.055, 0.085, 0.19), smoothstep(0.25, 0.8, f) * 0.85);
  col += vec3(0.13, 0.2, 0.42) * sheen * f * 0.55;
  col += vec3(0.62, 0.68, 0.84) * ridge * (0.27 + uBoost * 0.35);

  float vignette = smoothstep(1.15, 0.2, length(vUv - 0.5) * 1.5);
  col *= 0.42 + 0.58 * vignette;
  col += (hash(vUv * 917.0 + fract(uTime)) - 0.5) * 0.014;
  gl_FragColor = vec4(col, 1.0);
}`;

export function Backdrop() {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 }, uScroll: { value: 0 }, uAspect: { value: 1 }, uBoost: { value: 0 }, uPointer: { value: new THREE.Vector2() },
  }), []);
  useFrame((state, dt) => {
    const u = mat.current.uniforms;

    const speed = Math.min(1, Math.abs(rig.vel) / 40);
    u.uTime.value += dt * (1 + speed * 7);
    u.uBoost.value += (speed - u.uBoost.value) * 0.06;
    u.uScroll.value = rig.scroll;
    u.uAspect.value = state.viewport.aspect;
    u.uPointer.value.lerp(state.pointer, 0.03);
  });
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
