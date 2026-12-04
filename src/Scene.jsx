import { OrbitControls } from "@react-three/drei";
import { useFrame, extend, useThree, useLoader } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import Custom from "./Custom";
import Particles from "./Particles";
import YellowBox from "./YellowBox";
import LowPolyBicycle from "./Low_poly_bicycle";
import CameraControls from "./CameraControls";
function Scene() {
  const cubeRef = useRef();
  const planeRef = useRef();
  const { gl, camera } = useThree();

  const texture = useLoader(THREE.TextureLoader, "./img/onyx-light.jpg");

  useFrame((state, delta) => {
    // const elapsedTime = state.clock.elapsedTime;
    // state.camera.position.x = Math.sin(elapsedTime);
    // cubeRef.current.rotation.y += delta;
    // planeRef.current.rotation.x += delta;
  });
  // extend({ OrbitControls: OrbitControls });
  return (
    <>
      <CameraControls />
      <ambientLight intensity={1} />
      <OrbitControls />
      <Suspense
        fallback={
          <mesh>
            <boxGeometry />
            <meshBasicMaterial color="purple" />
          </mesh>
        }
      >
        <YellowBox />
        {/* <LowPolyBicycle /> */}
      </Suspense>

      {/* <Custom /> */}

      {/* <mesh ref={cubeRef} position-x={2}>
        <boxGeometry />
        <meshBasicMaterial color="#7A00CA" />
      </mesh> */}
      {/* <mesh ref={cubeRef}>
        <boxGeometry />
        <meshBasicMaterial map={texture} />
      </mesh> */}
      <Particles />
    </>
  );
}

export default Scene;
