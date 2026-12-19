"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { PETALS } from "@/lib/mark";
import { rig } from "@/lib/rig";
import { Backdrop } from "./Backdrop";

const UNIT = 300;
const toX = (x: number) => (x - 640) / UNIT;
const toY = (y: number) => -(y - 600) / UNIT;

function pathToShape(d: string) {
  const nums = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const shape = new THREE.Shape();
  shape.moveTo(toX(nums[0]), toY(nums[1]));
  for (let i = 2; i < nums.length; i += 6) {
    shape.bezierCurveTo(toX(nums[i]), toY(nums[i + 1]), toX(nums[i + 2]), toY(nums[i + 3]), toX(nums[i + 4]), toY(nums[i + 5]));
  }
  return shape;
}

const PARTS = [
  { dir: [-0.75, 0.75, 0.5], z: 0.12, stage: 0 },
  { dir: [0.05, 0.1, -0.9], z: -0.16, stage: 1 },
  { dir: [0.95, 0.35, 0.25], z: 0, stage: 1 },
  { dir: [-0.15, -1, 0.45], z: 0.06, stage: 2 },
] as const;

function Logo({ compact }: { compact: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const meshes = useRef<THREE.Mesh[]>([]);
  const geos = useMemo(
    () => PETALS.map((d) => {
      const g = new THREE.ExtrudeGeometry(pathToShape(d), {
        depth: 0.1, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 12, curveSegments: 48,
      });
      g.translate(0, 0, -0.05);
      return g;
    }),
    [],
  );
  const pose = useRef({ x: 0, y: 0, s: 0 });

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const heroS = 1 - rig.hero;
    const layersS = rig.layersIn * (1 - rig.layersOut);
    const ctaS = rig.cta;
    const scale = Math.max(heroS, layersS, ctaS) * rig.intro;

    const vw = state.viewport.width;

    const h = state.size.height;
    const fit = Math.max(0.24, ((h - 400) / h) * 0.75);
    let x = 0, y = -(100 / h) * state.viewport.height, base = Math.min(compact ? 0.42 : 0.62, fit);
    if (ctaS > 0.01) { x = compact ? 0 : vw * 0.26; y = compact ? 1 : 0; base = compact ? 0.42 : 0.68; }
    else if (layersS > 0.01) { x = compact ? 0 : vw * 0.24; y = compact ? 0.7 : 0; base = compact ? 0.42 : 0.62; }

    const k = 1 - Math.exp(-dt * 5);
    const p = pose.current;
    p.x += (x - p.x) * k; p.y += (y - p.y) * k; p.s += (scale * base - p.s) * k;

    const g = group.current;
    g.visible = p.s > 0.004;
    g.position.set(p.x, p.y + Math.sin(t * 0.7) * 0.04, 0);
    g.scale.setScalar(p.s);
    const turn = layersS > 0.01 ? rig.layers * Math.PI * 0.3 - 0.45 : 0;
    g.rotation.y += (turn + state.pointer.x * 0.35 + Math.sin(t * 0.4) * 0.08 - g.rotation.y) * k;
    g.rotation.x += (-state.pointer.y * 0.25 + 0.05 - g.rotation.x) * k;

    const stage = Math.min(2, Math.floor(rig.layers * 3));
    const open = layersS > 0.01 ? Math.sin(Math.min(1, rig.layers * 1.15) * Math.PI) ** 0.5 : 0;
    const intro = 1 - rig.intro;
    PARTS.forEach((part, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const lift = open * (part.stage === stage ? 0.6 : 0.22) + intro * 3 + (1 - heroS) * (layersS < 0.01 && ctaS < 0.01 ? 1 : 0);
      m.position.x += (part.dir[0] * lift - m.position.x) * k;
      m.position.y += (part.dir[1] * lift - m.position.y) * k;
      m.position.z += (part.z + part.dir[2] * lift - m.position.z) * k;
      m.rotation.z = intro * (i % 2 ? 1.2 : -1.2);
    });
  });

  return (
    <group ref={group}>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} ref={(el) => { if (el) meshes.current[i] = el; }}>
          <meshPhysicalMaterial color="#d9dde3" metalness={0.92} roughness={0.34} clearcoat={0.35} clearcoatRoughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Stars({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < a.length; i += 3) {
      a[i] = (Math.random() - 0.5) * 22;
      a[i + 1] = (Math.random() - 0.5) * 16;
      a[i + 2] = -Math.random() * 10 - 0.5;
    }
    return a;
  }, [count]);
  useFrame((state, dt) => {
    ref.current.rotation.z += dt * 0.006;
    ref.current.position.y = rig.scroll * 2.5;
    ref.current.position.x += (state.pointer.x * 0.12 - ref.current.position.x) * 0.03;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#c9d4ee" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function Scene() {
  const [ready, setReady] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas");
    setReady(!!c.getContext("webgl2"));
    const mq = matchMedia("(max-width: 760px)");
    const on = () => setCompact(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  if (!ready) return null;
  return (
    <div className="scene" aria-hidden>
      <Canvas camera={{ position: [0, 0, 5.2], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} eventSource={typeof document !== "undefined" ? document.body : undefined} eventPrefix="client">
        <Backdrop />
        <directionalLight position={[-3, 4, 4]} intensity={0.9} />
        <Stars count={compact ? 500 : 1200} />
        <Logo compact={compact} />
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#17191e"]} />
          <Lightformer form="rect" intensity={0.55} position={[0, 0, 6]} scale={[14, 14, 1]} />
          <Lightformer form="rect" intensity={7} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={3} color="#b9ccff" position={[-5, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={4} position={[5, -1, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[3, 6, 1]} />
          <Lightformer form="ring" intensity={1.5} color="#8ea8ff" position={[0, -4, 3]} scale={5} />
        </Environment>
      </Canvas>
    </div>
  );
}
