"use client";
import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { SphereGeometry, Vector3 } from "three";
import type { OrbitControls as Controls } from "three-stdlib";

type Point = [number, number, number];
const points: Point[] = [
  [0, 0.71, 0.67],
  [-0.35, 0.27, 0.68],
  [-0.46, -0.04, 0.66],
  [0, 0.04, 0.9],
  [0, -0.34, 0.73],
  [0, -0.65, 0.57],
  [0.52, -0.47, 0.47],
  [0, -1.03, 0.37],
];
class Boundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Camera({
  view,
  reset,
  onError,
}: {
  view: string;
  reset: number;
  onError: () => void;
}) {
  const ref = useRef<Controls>(null);
  const { camera, gl, invalidate } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onError);
    return () => canvas.removeEventListener("webglcontextlost", onError);
  }, [gl, onError]);
  useEffect(() => {
    camera.position.copy(
      view === "front" ? new Vector3(0, 0.05, 4) : new Vector3(3, 0.1, 2.4),
    );
    ref.current?.target.set(0, -0.08, 0);
    ref.current?.update();
    invalidate();
  }, [view, reset, camera, invalidate]);
  return (
    <OrbitControls
      ref={ref}
      enablePan={false}
      minDistance={2.2}
      maxDistance={6}
    />
  );
}
function Bust({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (n: number) => void;
}) {
  const geometry = useMemo(() => {
    const g = new SphereGeometry(1, 72, 56),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const jaw = y < 0 ? 1 + y * 0.26 : 1;
      const front = z > 0 ? Math.pow(z, 3) : 0;
      const cheeks =
        Math.exp(-((Math.abs(x) - 0.46) ** 2 * 19 + (y + 0.02) ** 2 * 12)) *
        0.13;
      const eye =
        Math.exp(-((Math.abs(x) - 0.31) ** 2 * 29 + (y - 0.23) ** 2 * 39)) *
        0.08;
      p.setXYZ(i, x * 0.78 * jaw, y * 1.03, z * 0.66 + (cheeks - eye) * front);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const skin = "#d7a185",
    shadow = "#925d53";
  const oval = (position: Point, scale: Point, color: string) => (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1, 24, 16]} />
      <meshStandardMaterial color={color} roughness={0.73} />
    </mesh>
  );
  return (
    <group position={[0, 0.03, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={skin} roughness={0.76} />
      </mesh>
      {oval([0, -1.02, -0.04], [0.34, 0.46, 0.36], skin)}
      {oval([0, -1.39, -0.06], [0.77, 0.27, 0.47], skin)}
      {oval([0, 0.045, 0.58], [0.123, 0.24, 0.21], skin)}
      {oval([0, -0.09, 0.737], [0.16, 0.093, 0.149], skin)}
      {oval([0, -0.33, 0.61], [0.219, 0.052, 0.095], "#b67873")}
      {oval([0, -0.395, 0.594], [0.2, 0.055, 0.091], "#bd8279")}
      {[-1, 1].map((side) => (
        <group key={side}>
          {oval([side * 0.77, 0.01, -0.02], [0.11, 0.22, 0.11], skin)}
          {oval([side * 0.31, 0.22, 0.585], [0.139, 0.032, 0.06], "#e3cebe")}
          {oval([side * 0.31, 0.22, 0.637], [0.042, 0.035, 0.018], "#6d6654")}
          {oval([side * 0.31, 0.345, 0.581], [0.17, 0.026, 0.034], shadow)}
          {oval([side * 0.073, -0.147, 0.813], [0.043, 0.017, 0.024], shadow)}
        </group>
      ))}
      {points.map((position, i) => (
        <mesh
          key={i}
          position={position}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(i);
          }}
        >
          <sphereGeometry args={[active === i ? 0.063 : 0.043, 20, 14]} />
          <meshStandardMaterial
            color={i === active ? "#14757a" : "#f5e1c4"}
            emissive={i === active ? "#165658" : "#000000"}
          />
        </mesh>
      ))}
    </group>
  );
}
export default function Scene({
  active,
  onSelect,
  view,
  reset,
  onError,
}: {
  active: number;
  onSelect: (v: number) => void;
  view: string;
  reset: number;
  onError: () => void;
}) {
  return (
    <Boundary onError={onError}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 4], fov: 42 }}
        aria-label="مدل مفهومی سه‌بعدی صورت"
      >
        <ambientLight intensity={1.7} />
        <directionalLight position={[3, 3, 4]} intensity={3} color="#fff4e4" />
        <directionalLight
          position={[-3, 1, -1]}
          intensity={1.7}
          color="#c6e8df"
        />
        <Bust active={active} onSelect={onSelect} />
        <Camera view={view} reset={reset} onError={onError} />
      </Canvas>
    </Boundary>
  );
}
