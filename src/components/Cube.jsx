import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useControls } from "leva";

export default function Cube(props) {
  const { nodes } = useGLTF("/models/Cube.glb");

  const { progress } = useControls("Transformation", {
    progress: {
      value: 0,
      min: 0,
      max: 1,
      step: 0.01,
    },
  });

  const meshes = useMemo(() => {
    // הפיכת האובייקט למערך
    return (
      Object.values(nodes)

        // סינון: השארת משטחים בלבד
        .filter((node) => node.isMesh)

        // יצירת מערך חדש של אובייקטים
        .map((node) => ({
          // שם האובייקט
          name: node.name,

          // הגיאומטריה המקורית
          geometry: node.geometry,

          // עותק עצמאי של החומר המקורי
          material: node.material.clone(),
        }))
    );

    // חישוב מחדש כאשר nodes משתנה
  }, [nodes]);

  const edges = useMemo(() => {
    return Object.values(nodes)
      .filter((node) => node.isLine)
      .map((node) => ({
        name: node.name,
        geometry: node.geometry,
        material: node.material.clone(),
      }));
  }, [nodes]);

  return (
    <group {...props} dispose={null}>
      {/* Meshes */}
      <group visible={progress < 1}>
        {meshes.map((mesh) => (
          <mesh
            key={mesh.name}
            geometry={mesh.geometry}
            material={mesh.material}
            material-transparent={true}
            material-opacity={1 - progress}
            material-depthWrite={progress === 0}
          />
        ))}
      </group>

      {/* Edges */}
      <group visible={progress > 0}>
        {edges.map((edge) => (
          <line
            key={edge.name}
            geometry={edge.geometry}
            material={edge.material}
            material-transparent={true}
            material-opacity={progress}
            material-depthWrite={false}
          />
        ))}
      </group>
    </group>
  );
}

useGLTF.preload("/models/Cube.glb");
