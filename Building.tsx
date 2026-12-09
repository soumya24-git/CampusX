
import { useState } from "react";
import { Html } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";

interface BuildingProps {
  id: string;
  name: string;
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  selected?: boolean;
  onSelect?: (id: string) => void;
}

export default function Building({
  id,
  name,
  position,
  size,
  color = "#e8e5dc",
  selected = false,
  onSelect,
}: BuildingProps) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect?.(id);
  };

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = () => {
    setHovered(false);
  };

  return (
    <group position={position}>
      {/* Main building structure */}
      <mesh
        position={[0, size[1] / 2, 0]}
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={selected ? "#e9a23b" : hovered ? "#b9dce8" : color}
          roughness={0.65}
          metalness={0.08}
          emissive={selected ? "#b87920" : "#000000"}
          emissiveIntensity={selected ? 0.2 : 0}
        />
      </mesh>

      {/* Blue glass facade */}
      <mesh
        position={[0, size[1] / 2, size[2] / 2 + 0.015]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={[size[0] * 0.82, size[1] * 0.72, 0.035]} />
        <meshStandardMaterial
          color={selected ? "#e9a23b" : "#2688b8"}
          metalness={0.45}
          roughness={0.2}
          emissive={selected ? "#b87920" : "#000000"}
          emissiveIntensity={selected ? 0.15 : 0}
        />
      </mesh>

      {/* Roof */}
      <mesh
        position={[0, size[1] + 0.12, 0]}
        castShadow
        onClick={handleClick}
      >
        <boxGeometry args={[size[0] + 0.25, 0.24, size[2] + 0.25]} />
        <meshStandardMaterial color="#d6d3ca" />
      </mesh>

      {/* Building name label */}
      <Html
        position={[0, size[1] + 0.75, 0]}
        center
        distanceFactor={18}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            background: selected ? "#e9a23b" : "#173d54",
            color: "white",
            padding: "5px 10px",
            borderRadius: "5px",
            fontSize: "11px",
            fontWeight: 600,
            whiteSpace: "nowrap",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          {name}
        </div>
      </Html>
    </group>
  );
}
