'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Float } from '@react-three/drei';
import { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

/** Dipole magnetic field lines: r = L·sin²θ, rotated around the magnet axis. */
function useFieldCurves() {
  return useMemo(() => {
    const curves: THREE.CatmullRomCurve3[] = [];
    const shells = [1.55, 2.15, 2.9];
    const azimuths = 7;
    shells.forEach((L, si) => {
      for (let a = 0; a < azimuths; a++) {
        const phi = (a / azimuths) * Math.PI * 2 + si * 0.35;
        const pts: THREE.Vector3[] = [];
        const eps = Math.asin(Math.sqrt(0.62 / L)); // start just outside the core
        for (let i = 0; i <= 64; i++) {
          const th = eps + (i / 64) * (Math.PI - 2 * eps);
          const r = L * Math.sin(th) ** 2;
          pts.push(new THREE.Vector3(r * Math.sin(th) * Math.cos(phi), r * Math.cos(th), r * Math.sin(th) * Math.sin(phi)));
        }
        curves.push(new THREE.CatmullRomCurve3(pts));
      }
    });
    return curves;
  }, []);
}

function Field({ gold, blue, still }: { gold: string; blue: string; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const particles = useRef<THREE.InstancedMesh>(null);
  const curves = useFieldCurves();
  const { pointer } = useThree();
  const COUNT = 110;
  const seeds = useMemo(
    () => Array.from({ length: COUNT }, (_, i) => ({ c: i % curves.length, p: Math.random(), s: 0.035 + Math.random() * 0.05 })),
    [curves.length]
  );
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const goldMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: gold, metalness: 1, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 }),
    [gold]
  );

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    if (!still) g.rotation.y += dt * 0.12;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.25 + pointer.y * 0.25, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, 0.18 - pointer.x * 0.2, 0.05);
    const m = particles.current;
    if (!m) return;
    seeds.forEach((sd, i) => {
      if (!still) sd.p = (sd.p + dt * sd.s) % 1;
      const pos = curves[sd.c].getPointAt(sd.p);
      tmp.position.copy(pos);
      const k = Math.sin(sd.p * Math.PI);
      tmp.scale.setScalar(0.008 + 0.02 * k);
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} rotation={[-0.25, 0, 0.18]}>
      {curves.map((c, i) => (
        <mesh key={i} material={goldMat}>
          <tubeGeometry args={[c, 96, i % 3 === 0 ? 0.012 : 0.007, 6, false]} />
        </mesh>
      ))}
      <instancedMesh ref={particles} args={[undefined, undefined, COUNT]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color={blue} toneMapped={false} transparent opacity={0.85} />
      </instancedMesh>
      <Float speed={still ? 0 : 1.4} rotationIntensity={0.3} floatIntensity={0.4}>
        {/* the magnet core */}
        <mesh>
          <sphereGeometry args={[0.78, 96, 96]} />
          <meshPhysicalMaterial color={blue} metalness={0.15} roughness={0.06} transmission={0.55} thickness={1.4} ior={1.45} clearcoat={1} clearcoatRoughness={0.04} attenuationColor={blue} attenuationDistance={0.9} iridescence={0.35} />
        </mesh>
        {/* gold equator ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.98, 0.018, 24, 160]} />
          <primitive object={goldMat} attach="material" />
        </mesh>
      </Float>
    </group>
  );
}

export default function MagnetField({ gold = '#B08A3E', blue = '#039FFF' }: { gold?: string; blue?: string }) {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStill(mq.matches);
  }, []);
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 7.4], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <Field gold={gold} blue={blue} still={still} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -2]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffe9c2" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#cfeaff" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
      </Environment>
    </Canvas>
  );
}
