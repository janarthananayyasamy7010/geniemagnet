'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Html } from '@react-three/drei';
import { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { genieShapes } from './genieShape';

/** Dipole magnetic field lines: r = L·sin²θ, rotated around the magnet axis. */
function useFieldCurves() {
  return useMemo(() => {
    const curves: THREE.CatmullRomCurve3[] = [];
    const shells = [2.45, 3.3];
    const azimuths = 6;
    shells.forEach((L, si) => {
      for (let a = 0; a < azimuths; a++) {
        const phi = (a / azimuths) * Math.PI * 2 + si * 0.35;
        const pts: THREE.Vector3[] = [];
        const eps = Math.asin(Math.sqrt(1.3 / L));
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

function useGenieGeometry() {
  return useMemo(() => {
    const shapes = genieShapes.map((s) => {
      const shape = new THREE.Shape(s.o.map(([x, y]) => new THREE.Vector2(x, y)));
      s.h.forEach((h) => shape.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))));
      return shape;
    });
    const g = new THREE.ExtrudeGeometry(shapes, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.012, bevelSegments: 4, curveSegments: 6 });
    g.center();
    g.computeVertexNormals();
    return g;
  }, []);
}

function Genie({ blue, gold, still }: { blue: string; gold: string; still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const geo = useGenieGeometry();
  const { pointer } = useThree();
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = (still ? 0 : Math.sin(t * 0.45) * 0.42) + pointer.x * 0.35;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, 0.06);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.12, 0.06);
    g.position.y = still ? 0 : Math.sin(t * 0.9) * 0.06;
  });
  return (
    <group ref={ref}>
      <mesh geometry={geo} scale={2.45}>
        <meshPhysicalMaterial color={blue} metalness={0.05} roughness={0.28} clearcoat={0.8} clearcoatRoughness={0.12} envMapIntensity={0.3} emissive={blue} emissiveIntensity={0.12} />
      </mesh>
      {/* the magnet halo the genie rises from */}
      <mesh rotation={[Math.PI / 2 - 0.18, 0, 0]} position={[0.05, -0.7, 0]}>
        <torusGeometry args={[1.08, 0.024, 24, 160]} />
        <meshPhysicalMaterial color={gold} metalness={1} roughness={0.2} clearcoat={1} />
      </mesh>
    </group>
  );
}

function Field({ gold, blue, still }: { gold: string; blue: string; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const particles = useRef<THREE.InstancedMesh>(null);
  const curves = useFieldCurves();
  const { pointer } = useThree();
  const COUNT = 110;
  const seeds = useMemo(() => Array.from({ length: COUNT }, (_, i) => ({ c: i % curves.length, p: Math.random(), s: 0.03 + Math.random() * 0.045 })), [curves.length]);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const goldMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: gold, metalness: 1, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 }), [gold]);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    if (!still) g.rotation.y += dt * 0.1;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.22 + pointer.y * 0.2, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, 0.16 - pointer.x * 0.15, 0.05);
    const m = particles.current;
    if (!m) return;
    seeds.forEach((sd, i) => {
      if (!still) sd.p = (sd.p + dt * sd.s) % 1;
      tmp.position.copy(curves[sd.c].getPointAt(sd.p));
      tmp.scale.setScalar(0.008 + 0.022 * Math.sin(sd.p * Math.PI));
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} rotation={[-0.22, 0, 0.16]}>
      {curves.map((c, i) => (
        <mesh key={i} material={goldMat}>
          <tubeGeometry args={[c, 96, i % 2 === 0 ? 0.011 : 0.006, 6, false]} />
        </mesh>
      ))}
      <instancedMesh ref={particles} args={[undefined, undefined, COUNT]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color={blue} toneMapped={false} transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
}

/** Result chips orbiting the genie — the wishes it grants. Edited in Dashboard → Homepage → Hero. */
function Results({ items, still }: { items: string[]; still: boolean }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const dom = useRef<(HTMLDivElement | null)[]>([]);
  const { size } = useThree();
  const narrow = size.width < 520;
  const list = items.slice(0, narrow ? 4 : 6);
  const t = useRef(0);
  useFrame((_, dt) => {
    if (!still) t.current += dt * 0.16;
    list.forEach((_, i) => {
      const a = t.current + (i / list.length) * Math.PI * 2;
      const g = refs.current[i];
      if (!g) return;
      const rx = narrow ? 1.25 : 1.85;
      const y = ((i % 3) - 1) * (narrow ? 0.75 : 0.95) + Math.sin(a * 2) * 0.1;
      g.position.set(Math.cos(a) * rx, y, Math.sin(a) * 1.6);
      const front = (Math.sin(a) + 1) / 2; // 0 behind → 1 in front
      const el = dom.current[i];
      if (el) {
        el.style.opacity = String(front < 0.45 ? 0.08 + front * 0.4 : 0.3 + front * 0.7);
        el.style.transform = `scale(${0.8 + front * 0.2})`;
      }
    });
  });
  return (
    <>
      {list.map((txt, i) => (
        <group key={txt + i} ref={(el) => { refs.current[i] = el; }}>
          <Html center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
            <div
              ref={(el) => { dom.current[i] = el; }}
              className="whitespace-nowrap rounded-full bg-white/85 backdrop-blur-md border border-[color:var(--gold)]/40 shadow-[0_10px_30px_-12px_rgba(11,27,46,.35)] px-3 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[13px] font-semibold text-ink flex items-center gap-2"
            >
              <span className="size-1.5 rounded-full bg-gold" />
              {txt}
            </div>
          </Html>
        </group>
      ))}
    </>
  );
}

export default function MagnetField({ gold = '#B08A3E', blue = '#039FFF', results = [] }: { gold?: string; blue?: string; results?: string[] }) {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 8.6], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <directionalLight position={[-4, -2, 3]} intensity={0.8} color="#ffe2b0" />
      <Field gold={gold} blue={blue} still={still} />
      <Genie gold={gold} blue={blue} still={still} />
      {results.length > 0 && <Results items={results} still={still} />}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -2]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffe9c2" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#cfeaff" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[0, -3, 4]} scale={[6, 1, 1]} />
      </Environment>
    </Canvas>
  );
}
