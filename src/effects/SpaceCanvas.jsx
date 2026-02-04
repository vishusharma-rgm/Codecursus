
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef } from "react";

function Stars() {
  const ref = useRef();

  const positions = new Float32Array(
    Array.from({ length: 6000 }, () => (Math.random() - 0.5) * 20)
  );

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0004;
      ref.current.rotation.x += 0.0002;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#a855f7"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function SpaceCanvas() {
  return (
    <div className="fixed inset-0 -z-50">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Stars />
      </Canvas>
    </div>
  );
}
