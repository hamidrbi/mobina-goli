"use client";
import { Component, Suspense, useEffect, type ReactNode } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { SRGBColorSpace } from "three";
import { img } from "../lib/content";

class Boundary extends Component<
  { children: ReactNode; fallback: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fallback();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Space({
  angle,
  room,
  fallback,
}: {
  angle: number;
  room: number;
  fallback: () => void;
}) {
  const texture = useTexture(img("panorama-" + room));
  const { gl, invalidate } = useThree();
  useEffect(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    invalidate();
  }, [texture, invalidate]);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", fallback);
    return () => canvas.removeEventListener("webglcontextlost", fallback);
  }, [gl, fallback]);
  return (
    <mesh scale={[-1, 1, 1]} rotation={[0, ((angle - 50) * Math.PI) / 50, 0]}>
      <sphereGeometry args={[26, 56, 36]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}
export default function Panorama({
  angle,
  room,
  fallback,
}: {
  angle: number;
  room: number;
  fallback: () => void;
}) {
  return (
    <Boundary fallback={fallback}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.3]}
        camera={{ position: [0, 0, 0.15], fov: 67 }}
        aria-label="پانورامای ۳۶۰ درجه فضای مفهومی"
      >
        <Suspense fallback={null}>
          <Space room={room} angle={angle} fallback={fallback} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={-0.38}
        />
      </Canvas>
    </Boundary>
  );
}
