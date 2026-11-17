import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EULER_ORDER, MATERIAL_FACE_ORDER, topFace, type RollTarget } from "@/lib/dice";
import { PIPS, sectionForFace, type FaceNumber } from "@/lib/sections";

// Feel constants
const DICE_SIZE = 1.6;
const EDGE_RADIUS = 0.2;
const RESET_TIME = 0.4; // seconds to glide back to the starting pose
const ROLL_TIME = 2.1; // seconds of tumbling
const BOUNCE_HEIGHT = 1.5;
const BOUNCES = 3.15;

export type RollRequest = { id: number; target: RollTarget };

type Props = {
  roll: RollRequest | null;
  onSettled: (face: FaceNumber) => void;
  onReady?: () => void;
};

function makeFaceTexture(face: FaceNumber): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = sectionForFace(face).hex;
  ctx.fillRect(0, 0, size, size);
  // faint edge falloff so the face reads as a solid surface
  const vignette = ctx.createRadialGradient(size / 2, size / 2, size * 0.25, size / 2, size / 2, size * 0.75);
  vignette.addColorStop(0, "rgba(255,255,255,0.10)");
  vignette.addColorStop(1, "rgba(0,0,0,0.05)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, size, size);

  const r = face === 1 ? 58 : 46;
  const coords = [0.26, 0.5, 0.74].map((p) => p * size);
  for (const idx of PIPS[face]) {
    const x = coords[idx % 3] ?? 0;
    const y = coords[Math.floor(idx / 3)] ?? 0;
    // rim highlight on the lower edge — reads as a drilled, inset pip
    ctx.beginPath();
    ctx.arc(x + 2, y + 3, r + 3, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fill();
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, "#000000");
    g.addColorStop(0.7, "#0b0b0b");
    g.addColorStop(1, "#2a2a2a");
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function Die({ roll, onSettled, onReady }: Props) {
  const group = useRef<THREE.Group>(null);
  const hover = useRef(0);
  const [hovered, setHovered] = useState(false);
  const readySent = useRef(false);
  const anim = useRef({
    phase: "idle" as "idle" | "reset" | "roll" | "settled",
    t: 0,
    fromQ: new THREE.Quaternion(),
    fromPos: new THREE.Vector3(),
    target: { x: 0, y: 0, z: 0 } as RollTarget,
    lastId: -1,
  });

  const geometry = useMemo(() => new RoundedBoxGeometry(DICE_SIZE, DICE_SIZE, DICE_SIZE, 6, EDGE_RADIUS), []);
  const materials = useMemo(
    () =>
      MATERIAL_FACE_ORDER.map(
        (face) =>
          new THREE.MeshPhysicalMaterial({
            map: makeFaceTexture(face),
            roughness: 0.38,
            clearcoat: 0.55,
            clearcoatRoughness: 0.35,
            sheen: 0.2,
          }),
      ),
    [],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
    },
    [geometry, materials],
  );

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, rawDelta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(rawDelta, 0.05);
    const a = anim.current;
    g.rotation.order = EULER_ORDER;

    if (roll && roll.id !== a.lastId) {
      a.lastId = roll.id;
      a.phase = "reset";
      a.t = 0;
      a.fromQ.copy(g.quaternion);
      a.fromPos.copy(g.position);
      a.target = roll.target;
    }

    a.t += dt;
    if (a.phase === "idle") {
      const time = state.clock.elapsedTime;
      g.position.set(0, 0.05 * Math.sin(time * 1.3), 0);
      g.rotation.set(0, 0, 0);
    } else if (a.phase === "reset") {
      const p = Math.min(a.t / RESET_TIME, 1);
      const e = easeInOut(p);
      g.quaternion.slerpQuaternions(a.fromQ, new THREE.Quaternion(), e);
      g.position.lerpVectors(a.fromPos, new THREE.Vector3(0, 0, 0), e);
      if (p >= 1) {
        g.rotation.set(0, 0, 0);
        a.phase = "roll";
        a.t = 0;
      }
    } else if (a.phase === "roll") {
      const p = Math.min(a.t / ROLL_TIME, 1);
      const e = easeOutCubic(p);
      g.rotation.set(a.target.x * e, a.target.y * e, a.target.z * e);
      const decay = Math.pow(1 - p, 1.7);
      g.position.set(
        0.45 * Math.sin(p * Math.PI) * (1 - p),
        BOUNCE_HEIGHT * decay * Math.abs(Math.sin(Math.PI * BOUNCES * p)),
        -0.25 * Math.sin(p * Math.PI) * (1 - p),
      );
      if (p >= 1) {
        g.rotation.set(a.target.x, a.target.y, a.target.z);
        g.position.set(0, 0, 0);
        a.phase = "settled";
        onSettled(topFace(g.quaternion));
      }
    }

    hover.current = THREE.MathUtils.damp(hover.current, hovered && a.phase !== "roll" ? 1 : 0, 8, dt);
    g.scale.setScalar(1 + hover.current * 0.04);

    if (!readySent.current) {
      readySent.current = true;
      onReady?.();
    }
  });

  return (
    <group ref={group}>
      <mesh
        geometry={geometry}
        material={materials}
        castShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      />
    </group>
  );
}

export default function DiceScene(props: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [3.6, 3.9, 5.2], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl, camera }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.setClearColor(0x000000, 0);
        camera.lookAt(0, 0.25, 0);
      }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 8, 5]} intensity={1.5} />
      <directionalLight position={[-5, 3, -2]} intensity={0.35} />
      <directionalLight position={[1, 2, 8]} intensity={0.45} />
      <Environment resolution={128}>
        <Lightformer intensity={1.6} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer intensity={0.8} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[12, 3, 1]} />
        <Lightformer intensity={0.6} color="#ffe9e0" position={[6, 1, 4]} rotation-y={-Math.PI / 2} scale={[12, 3, 1]} />
      </Environment>
      <Die {...props} />
      <ContactShadows position={[0, -DICE_SIZE / 2 - 0.02, 0]} opacity={0.42} scale={7} blur={2.6} far={3.5} resolution={512} />
    </Canvas>
  );
}
