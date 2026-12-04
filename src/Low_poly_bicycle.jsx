import React, { useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function LowPolyBicycle(props) {
  const { nodes, materials } = useGLTF("./models/low_poly_bicycle.glb");
  const wheel2_1 = useRef();
  const wheel2_2 = useRef();
  useEffect(() => {
    // wheel2_1.current.position.z = 2;
  }, []);
  useFrame((_, delta) => {
    // wheel2_1.current.rotation.y += -0.8 * delta;
  });

  return (
    <group {...props} dispose={null} position={[-2.5, -1, 0]}>
      {/* WHEEL-1 */}
      <group
        position={[0.905, -0.047, -0.013]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[0.028, 0.235, 0.028]}
      >
        <mesh
          geometry={nodes.Object_4.geometry}
          material={materials["Material.001"]}
        />
        <mesh
          geometry={nodes.Object_5.geometry}
          material={materials["Material.002"]}
        />
        <mesh
          geometry={nodes.Object_6.geometry}
          material={materials["Material.003"]}
        />
        <mesh
          geometry={nodes.Object_7.geometry}
          material={materials["Material.009"]}
        />
      </group>
      {/* BODY*/}
      <group
        position={[1.424, 1.457, 0]}
        rotation={[0, 0, -0.329]}
        scale={[0.108, 0.333, 0.108]}
      >
        <mesh
          geometry={nodes.Object_9.geometry}
          material={materials["Material.005"]}
        />
        <mesh
          geometry={nodes.Object_10.geometry}
          material={materials["Material.006"]}
        />
        <mesh
          geometry={nodes.Object_11.geometry}
          material={materials["Material.007"]}
        />
        <mesh
          geometry={nodes.Object_12.geometry}
          material={materials["Material.008"]}
        />
      </group>
      {/* WHEEL-2*/}
      <group
        position={[4.76, -0.063, -0.16]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={0.23}
      >
        <mesh
          ref={wheel2_1}
          geometry={nodes.Object_14.geometry}
          material={materials["Material.001"]}
        />
        <mesh
          geometry={nodes.Object_15.geometry}
          material={materials["Material.002"]}
        />
        <mesh
          geometry={nodes.Object_16.geometry}
          material={materials["Material.003"]}
        />
        <mesh
          geometry={nodes.Object_17.geometry}
          material={materials["Material.009"]}
        />
      </group>
      <mesh
        geometry={nodes.Object_19.geometry}
        material={materials.material_0}
        position={[1.424, 1.457, 0]}
        rotation={[0, 0, -0.329]}
        scale={[0.108, 0.333, 0.108]}
      />
      <mesh
        geometry={nodes.Object_21.geometry}
        material={materials.material_0}
        position={[1.249, -0.389, -0.005]}
        rotation={[0, 0, -2.356]}
        scale={[0.008, 0.437, 0.008]}
      />
      <mesh
        geometry={nodes.Object_23.geometry}
        material={materials.material_0}
        position={[1.355, -0.231, -0.005]}
        rotation={[0, 0, -1.963]}
        scale={[0.008, 0.437, 0.008]}
      />
    </group>
  );
}

useGLTF.preload("./models/low_poly_bicycle.glb");
