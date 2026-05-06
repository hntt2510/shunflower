import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Float,
} from '@react-three/drei';
import * as THREE from 'three';

/**
 * Bouquet3D
 * ---------
 * Lightweight react-three-fiber scene rendering a stylized bouquet.
 *
 * Approach:
 * - Each "flower" is a cluster of small spheres (petals) around a center.
 * - Stems are thin cylinders that fan out from the vase.
 * - Leaves are simple beveled planes.
 * - Materials use MeshStandardMaterial with soft roughness for a realistic
 *   pastel finish under the studio HDR environment.
 *
 * Props:
 *   palette: optional override `{ petals, center, stem, leaf }`
 *   typeKey: 'tulip' | 'hydrangea' | 'dried' | 'felt' — picks a default palette.
 */

const PALETTES = {
  tulip: {
    petals: ['#f4a0b3', '#e08d8a', '#fbcbd6', '#d44b78'],
    center: '#fff3c4',
    stem: '#5d8240',
    leaf: '#7ea25a',
  },
  hydrangea: {
    petals: ['#cdb4ff', '#b3c8ff', '#e1d4ff', '#a3b9ff'],
    center: '#fef5f7',
    stem: '#5d8240',
    leaf: '#7ea25a',
  },
  dried: {
    petals: ['#d6a875', '#c98a5a', '#e2c39d', '#a26a3f'],
    center: '#8a5a2b',
    stem: '#8a6a44',
    leaf: '#9c8255',
  },
  felt: {
    petals: ['#f4a0b3', '#fbcbd6', '#fde6ec', '#eeb4b1'],
    center: '#fef5f7',
    stem: '#a3c082',
    leaf: '#a3c082',
  },
};

/* A single flower bloom — center sphere wrapped by a corolla of petals. */
function Flower({ position, rotation, color, centerColor, scale = 1, soft = false }) {
  const petalCount = 7;
  const petals = useMemo(() => {
    return Array.from({ length: petalCount }, (_, i) => {
      const angle = (i / petalCount) * Math.PI * 2;
      const r = 0.22;
      return {
        x: Math.cos(angle) * r,
        z: Math.sin(angle) * r,
        y: 0,
        rot: angle,
      };
    });
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {petals.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]} rotation={[0, p.rot, 0]}>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial
            color={color}
            roughness={soft ? 0.85 : 0.55}
            metalness={0}
          />
        </mesh>
      ))}
      {/* center bud */}
      <mesh position={[0, 0.04, 0]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial
          color={centerColor}
          roughness={0.6}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

/* A single stem-with-bloom unit; positioned via spherical coords. */
function Stem({ angle, tilt, length, color, palette, soft }) {
  // Stems lean outward; each stem ends with a flower head.
  const stemRef = useRef();

  const dir = useMemo(() => {
    const v = new THREE.Vector3(
      Math.sin(tilt) * Math.cos(angle),
      Math.cos(tilt),
      Math.sin(tilt) * Math.sin(angle),
    );
    return v.normalize();
  }, [angle, tilt]);

  const tip = useMemo(
    () => dir.clone().multiplyScalar(length),
    [dir, length],
  );

  // Build a quaternion that aligns +Y to the stem direction for cleaner orient.
  const stemQuat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return q;
  }, [dir]);

  // Compute Euler from quat for the head so it tilts along the stem.
  const headEuler = useMemo(() => {
    return new THREE.Euler().setFromQuaternion(stemQuat);
  }, [stemQuat]);

  return (
    <group>
      <mesh
        ref={stemRef}
        position={[tip.x / 2, tip.y / 2 + 0.05, tip.z / 2]}
        quaternion={stemQuat}
      >
        <cylinderGeometry args={[0.018, 0.022, length, 12]} />
        <meshStandardMaterial color={palette.stem} roughness={0.8} />
      </mesh>

      {/* a leaf pair midway up the stem */}
      <mesh
        position={[tip.x * 0.45, tip.y * 0.45, tip.z * 0.45]}
        quaternion={stemQuat}
      >
        <coneGeometry args={[0.07, 0.3, 8]} />
        <meshStandardMaterial color={palette.leaf} roughness={0.8} />
      </mesh>

      <Flower
        position={[tip.x, tip.y + 0.05, tip.z]}
        rotation={[headEuler.x, headEuler.y, headEuler.z]}
        color={color}
        centerColor={palette.center}
        scale={0.95}
        soft={soft}
      />
    </group>
  );
}

/* Glass-ish vase using a tapered cylinder. */
function Vase() {
  return (
    <group position={[0, -1.1, 0]}>
      {/* outer body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.4, 0.9, 48]} />
        <meshPhysicalMaterial
          color="#f7eee2"
          roughness={0.25}
          metalness={0}
          clearcoat={0.4}
          clearcoatRoughness={0.3}
          transmission={0.15}
          ior={1.3}
          thickness={0.2}
        />
      </mesh>
      {/* rim */}
      <mesh position={[0, 0.45, 0]}>
        <torusGeometry args={[0.55, 0.025, 16, 48]} />
        <meshStandardMaterial color="#e5d6c1" roughness={0.6} />
      </mesh>
    </group>
  );
}

/* The full bouquet group; gently sways for life. */
function BouquetGroup({ palette, soft }) {
  const group = useRef();
  // Deterministic "random" stems for stable layout.
  const stems = useMemo(() => {
    const items = [];
    const ringConfigs = [
      { count: 1, tilt: 0.0, length: 1.7, ring: 0 }, // center
      { count: 6, tilt: 0.35, length: 1.55, ring: 1 },
      { count: 8, tilt: 0.6, length: 1.4, ring: 2 },
    ];
    let idx = 0;
    ringConfigs.forEach((cfg) => {
      for (let i = 0; i < cfg.count; i++) {
        const angle = (i / cfg.count) * Math.PI * 2 + cfg.ring * 0.3;
        items.push({
          key: `s-${idx++}`,
          angle,
          tilt: cfg.tilt,
          length: cfg.length,
          colorIdx: idx % palette.petals.length,
        });
      }
    });
    return items;
  }, [palette]);

  useFrame((state) => {
    if (!group.current) return;
    // very subtle breathing motion
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.15) * 0.05;
  });

  return (
    <group ref={group} position={[0, -0.4, 0]}>
      <Vase />
      {stems.map((s) => (
        <Stem
          key={s.key}
          angle={s.angle}
          tilt={s.tilt}
          length={s.length}
          color={palette.petals[s.colorIdx]}
          palette={palette}
          soft={soft}
        />
      ))}
    </group>
  );
}

/* Public component used by ProductDetailPage. */
export default function Bouquet3D({ typeKey = 'tulip', className = '' }) {
  const palette = PALETTES[typeKey] || PALETTES.tulip;
  const soft = typeKey === 'felt'; // felt looks better with high-roughness petals

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-3xl bg-gradient-to-br from-blush-50 via-cream-50 to-leaf-50 ${className}`}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [3.4, 1.4, 3.4], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Soft cinematic studio lighting */}
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[5, 6, 4]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 3, -2]} intensity={0.4} color="#e8d4ff" />
        <pointLight position={[0, -1, 2]} intensity={0.3} color="#fbcbd6" />

        <Suspense fallback={null}>
          <Environment preset="apartment" />
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
            <BouquetGroup palette={palette} soft={soft} />
          </Float>

          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.55}
            blur={2.6}
            far={4}
            scale={6}
            color="#a64b46"
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={3}
          maxDistance={6}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.05}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>

      {/* Hint chip */}
      <div className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-white/80 px-3 py-1.5 text-[11px] tracking-wide text-ink-700 backdrop-blur-sm">
        drag to rotate · scroll to zoom
      </div>
    </div>
  );
}
