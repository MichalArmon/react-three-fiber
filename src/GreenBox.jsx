import { useFrame } from "@react-three/fiber";
import { button, useControls } from "leva";
import { useRef } from "react";

function GreenBox() {
  const greenBoxRef = useRef();

  // =========================
  // Cube Controls
  // =========================

  const cubeControls = useControls("cube", {
    position: { value: { x: 0, y: 0, z: 0 } },
    color: "#04f004",
    wireframe: false,
    click: button(() => {
      console.log("Cube clicked");
    }),
    scale: { value: 1, options: [1, 2, 3, 4] },
  });

  // =========================
  // Sphere Controls
  // =========================

  const sphereControls = useControls("sphere", {
    position: { value: { x: 2, y: 0, z: 0 } },
    color: "#ff0000",
    wireframe: false,
    click: button(() => {
      console.log("Sphere clicked");
    }),
    scale: { value: 1, options: [1, 2, 3, 4] },
  });

  // =========================
  // Animation
  // =========================

  useFrame((_, delta) => {
    // greenBoxRef.current.rotation.y += delta * 0.9;
  });

  return (
    <>
      {/* Cube */}

      <mesh
        ref={greenBoxRef}
        position={[
          cubeControls.position.x,
          cubeControls.position.y,
          cubeControls.position.z,
        ]}
        scale={cubeControls.scale}
      >
        <boxGeometry />
        <meshBasicMaterial
          color={cubeControls.color}
          wireframe={cubeControls.wireframe}
        />
      </mesh>

      {/* Sphere */}

      <mesh
        position={[
          sphereControls.position.x,
          sphereControls.position.y,
          sphereControls.position.z,
        ]}
        scale={sphereControls.scale}
      >
        <sphereGeometry />
        <meshBasicMaterial
          color={sphereControls.color}
          wireframe={sphereControls.wireframe}
        />
      </mesh>
    </>
  );
}

export default GreenBox;
