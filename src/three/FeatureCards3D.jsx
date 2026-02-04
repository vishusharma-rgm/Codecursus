import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Environment } from "@react-three/drei";
import { useRef } from "react";

function Card({ position, color }) {
  const ref = useRef();

  useFrame(({ mouse }) => {
    if (!ref.current) return;
    ref.current.rotation.y = mouse.x * 0.4;
    ref.current.rotation.x = mouse.y * 0.2;
  });

  return (
    <mesh ref={ref} position={position}>
      <RoundedBox args={[2.8, 1.6, 0.25]} radius={0.15} smoothness={6}>
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.4}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </RoundedBox>
    </mesh>
  );
}

export default function FeatureCards3D() {
  return (
    <div className="h-[420px] w-full mt-32">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} />
        <Environment preset="city" />

        <Card position={[-3, 0, 0]} color="#facc15" />
        <Card position={[0, 0, 0]} color="#22d3ee" />
        <Card position={[3, 0, 0]} color="#f472b6" />
      </Canvas>
    </div>
  );
}
