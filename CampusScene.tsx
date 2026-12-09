
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import Building from "./Building";

interface CampusSceneProps {
  selectedId: string | null;
  onBuildingSelect: (id: string) => void;
}

function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.25, 2, 8]} />
        <meshStandardMaterial color="#765039" />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow>
        <sphereGeometry args={[1.05, 10, 8]} />
        <meshStandardMaterial color="#397c49" />
      </mesh>
    </group>
  );
}

function Ground() {
  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.15, 5]}
        receiveShadow
      >
        <planeGeometry args={[46, 65]} />
        <meshStandardMaterial color="#71936a" />
      </mesh>

      {/* Main pedestrian pathway */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.05, 5]}
      >
        <planeGeometry args={[5, 60]} />
        <meshStandardMaterial color="#c5bba8" />
      </mesh>

      {/* Entrance road */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.04, -24]}
      >
        <planeGeometry args={[30, 7]} />
        <meshStandardMaterial color="#555b60" />
      </mesh>
    </>
  );
}

function MainGate() {
  return (
    <group position={[0, 0, -20]}>
      {/* Gate pillars */}
      {[-6, 6].map((x) => (
        <mesh key={x} position={[x, 2, 0]} castShadow>
          <boxGeometry args={[0.8, 4, 0.8]} />
          <meshStandardMaterial color="#eeeae0" />
        </mesh>
      ))}

      {/* Top beam */}
      <mesh position={[0, 4.1, 0]} castShadow>
        <boxGeometry args={[13, 0.55, 1]} />
        <meshStandardMaterial color="#eeeae0" />
      </mesh>

      {/* Metal gate bars */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[-5 + i * 0.7, 1.7, 0.2]}>
          <boxGeometry args={[0.09, 3.2, 0.12]} />
          <meshStandardMaterial color="#303a40" metalness={0.6} />
        </mesh>
      ))}

      <Html position={[0, 4.8, 0]} center distanceFactor={18}>
        <div
          style={{
            background: "#173d54",
            color: "white",
            padding: "5px 12px",
            borderRadius: 5,
            fontSize: 11,
            whiteSpace: "nowrap",
          }}
        >
          DSATM MAIN GATE
        </div>
      </Html>
    </group>
  );
}

function Steps() {
  return (
    <group position={[0, 0, -12]}>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={i}
          position={[0, -i * 0.22, i * 0.65]}
          receiveShadow
        >
          <boxGeometry args={[13, 0.25, 0.72]} />
          <meshStandardMaterial color="#c9c3b9" />
        </mesh>
      ))}
    </group>
  );
}

function BasketballCourt() {
  return (
    <group position={[0, 0.02, 21]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[13, 9]} />
        <meshStandardMaterial color="#b96e48" />
      </mesh>

      {/* Court boundary */}
      <mesh position={[0, 0.03, -4.4]}>
        <boxGeometry args={[13, 0.04, 0.08]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0, 0.03, 4.4]}>
        <boxGeometry args={[13, 0.04, 0.08]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Basketball hoops */}
      {[-5.5, 5.5].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 1.6, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 3.2, 8]} />
            <meshStandardMaterial color="#303b43" />
          </mesh>

          <mesh position={[0, 3.2, 0]}>
            <boxGeometry args={[1.1, 0.8, 0.12]} />
            <meshStandardMaterial color="#e8e8e8" />
          </mesh>

          <mesh position={[0, 2.8, 0.15]}>
            <torusGeometry args={[0.22, 0.035, 8, 16]} />
            <meshStandardMaterial color="#ed8b34" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Parking({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9, 7]} />
        <meshStandardMaterial color="#737a7d" />
      </mesh>

      {[-3, 0, 3].map((x) => (
        <mesh key={x} position={[x, 0.02, 0]}>
          <boxGeometry args={[0.08, 0.03, 6]} />
          <meshStandardMaterial color="white" />
        </mesh>
      ))}
    </group>
  );
}

function Mantapa() {
  return (
    <group position={[8, 0, -15]}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[2.5, 0.8, 2.5]} />
        <meshStandardMaterial color="#c99b5a" />
      </mesh>

      {[-0.9, 0.9].flatMap((x) =>
        [-0.9, 0.9].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.5, z]}>
            <cylinderGeometry args={[0.1, 0.12, 2.2, 8]} />
            <meshStandardMaterial color="#e0c28c" />
          </mesh>
        ))
      )}

      <mesh position={[0, 2.7, 0]}>
        <coneGeometry args={[1.8, 1.2, 4]} />
        <meshStandardMaterial color="#b66c3e" />
      </mesh>
    </group>
  );
}

function FoodTruck() {
  return (
    <group position={[-8, 0, -15]}>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3.2, 1.8, 1.8]} />
        <meshStandardMaterial color="#e5a13b" />
      </mesh>

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[3.3, 0.2, 1.9]} />
        <meshStandardMaterial color="#f5f0e6" />
      </mesh>

      {[-1, 1].map((x) => (
        <mesh key={x} position={[x, 0.35, 0.95]}>
          <cylinderGeometry args={[0.32, 0.32, 0.16, 16]} />
          <meshStandardMaterial color="#25292b" />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({
  selectedId,
  onBuildingSelect,
}: CampusSceneProps) {
  const trees: [number, number, number][] = [
    [-12, 0, -5],
    [12, 0, -7],
    [-12, 0, 5],
    [13, 0, 12],
    [-10, 0, 20],
    [10, 0, 25],
    [-15, 0, 29],
    [15, 0, 32],
  ];

  const buildings: {
    id: string;
    name: string;
    position: [number, number, number];
    size: [number, number, number];
    color: string;
  }[] = [
    {
      id: "library",
      name: "Library & Information Centre",
      position: [-8, -1.8, 2],
      size: [5, 5, 5],
      color: "#d8d9d4",
    },
    {
      id: "student-activity",
      name: "Student Activity Centre",
      position: [-8, -1.8, 9],
      size: [5, 4, 5],
      color: "#b66c45",
    },
    {
      id: "auditorium",
      name: "Auditorium",
      position: [-8, -1.8, 15],
      size: [6, 4, 5],
      color: "#d9d7cf",
    },
    {
      id: "amphitheatre",
      name: "Amphitheatre",
      position: [9, 0, 4],
      size: [7, 2, 5],
      color: "#c9b99e",
    },
    {
      id: "a-block",
      name: "A Block",
      position: [-10, 0, 34],
      size: [7, 9, 7],
      color: "#d9d3c7",
    },
    {
      id: "b-block",
      name: "B Block",
      position: [0, 0, 37],
      size: [7, 11, 7],
      color: "#d8d6ce",
    },
    {
      id: "m-block",
      name: "M Block",
      position: [10, 0, 34],
      size: [7, 8, 7],
      color: "#c9b5a0",
    },
    {
      id: "c-block",
      name: "C Block",
      position: [0, 0, 47],
      size: [8, 9, 7],
      color: "#d9d3c7",
    },
  ];

  return (
    <>
      <color attach="background" args={["#b9d2dc"]} />
      <fog attach="fog" args={["#b9d2dc", 65, 110]} />

      <ambientLight intensity={1.1} />

      <directionalLight
        position={[15, 25, -10]}
        intensity={2}
        castShadow
      />

      <Ground />
      <MainGate />
      <Steps />
      <Parking position={[-10, 0, -15]} />
      <Parking position={[10, 0, -15]} />
      <FoodTruck />
      <Mantapa />
      <BasketballCourt />

      {/* All eight directory locations are selectable */}
      {buildings.map((building) => (
        <Building
          key={building.id}
          id={building.id}
          name={building.name}
          position={building.position}
          size={building.size}
          color={building.color}
          selected={selectedId === building.id}
          onSelect={onBuildingSelect}
        />
      ))}

      {trees.map((position, i) => (
        <Tree key={i} position={position} />
      ))}
    </>
  );
}

export default function CampusScene({
  selectedId,
  onBuildingSelect,
}: CampusSceneProps) {
  return (
    <div style={{ width: "100%", height: "550px" }}>
      <Canvas
        camera={{ position: [34, 30, -42], fov: 45 }}
        shadows
      >
        <SceneContent
          selectedId={selectedId}
          onBuildingSelect={onBuildingSelect}
        />

        <OrbitControls
          makeDefault
          minDistance={12}
          maxDistance={90}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 0, 12]}
        />
      </Canvas>
    </div>
  );
}
