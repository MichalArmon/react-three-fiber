import { OrbitControls } from "@react-three/drei";
import { useFrame, extend, useThree, useLoader } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";

import Custom from "./Custom";
import Particles from "./Particles";
import YellowBox from "./YellowBox";
import LowPolyBicycle from "./Low_poly_bicycle";
import CameraControls from "./CameraControls";
import GreenBox from "./GreenBox";
import Cube from "./components/Cube";
import Bezier from "./components/Bezier";
import Terraflow from "./components/Terraflow";
import TerraflowNew from "./components/TerraflowNew";

function Scene() {
  const cubeRef = useRef();
  const planeRef = useRef();

  const { gl, camera } = useThree();

  // =========================
  // Textures
  // =========================

  // const texture = useLoader(
  //   THREE.TextureLoader,
  //   "./img/onyx-light.jpg"
  // );

  // =========================
  // Animation
  // =========================

  useFrame((state, delta) => {
    // const elapsedTime = state.clock.elapsedTime;
    // Camera animation
    // state.camera.position.x = Math.sin(elapsedTime);
    // Cube rotation
    // cubeRef.current.rotation.y += delta;
    // Plane rotation
    // planeRef.current.rotation.x += delta;
  });

  // extend({ OrbitControls: OrbitControls });

  return (
    <>
      {/* =========================
          Camera Controls
      ========================= */}
      {/* <CameraControls /> */}
      <OrbitControls
        enablePan={true}
        enableRotate={true}
        enableZoom={true}
        screenSpacePanning={true}
        mouseButtons={{
          LEFT: THREE.MOUSE.ROTATE,
          MIDDLE: THREE.MOUSE.DOLLY,
          RIGHT: THREE.MOUSE.PAN,
        }}
      />
      {/* =========================
          Lighting
      ========================= */}
      <ambientLight intensity={1} />
      {/* =========================
          Green Box
      ========================= */}
      <TerraflowNew />
      {/* <Terraflow /> */}
      {/* <Cube /> */}
      {/* <Bezier /> */}
      {/* <GreenBox /> */}
      {/* =========================
          Suspense & 3D Models
      ========================= */}
      {/*
      <Suspense
        fallback={
          <mesh>
            <boxGeometry />
            <meshBasicMaterial color="purple" />
          </mesh>
        }
      >
        <YellowBox />
        <LowPolyBicycle />
      </Suspense>
      */}
      {/* =========================
          Custom Geometry
      ========================= */}
      {/* <Custom /> */}
      {/* =========================
          Purple Cube
      ========================= */}
      {/*
      <mesh ref={cubeRef} position-x={2}>
        <boxGeometry />
        <meshBasicMaterial color="#7A00CA" />
      </mesh>
      */}
      {/* =========================
          Textured Cube
      ========================= */}
      {/*
      <mesh ref={cubeRef}>
        <boxGeometry />
        <meshBasicMaterial map={texture} />
      </mesh>
      */}
      {/* =========================
          Particles
      ========================= */}
      {/* <Particles /> */}
    </>
  );
}

export default Scene;
