import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useControls } from "leva";

export default function Cube(props) {
  const { nodes } = useGLTF("/models/Cube.glb");
  console.table(
    Object.values(nodes).map((node) => ({
      name: node.name,
      type: node.type,
      isMesh: !!node.isMesh,
      isLine: !!node.isLine,
      isPoints: !!node.isPoints,
    })),
  );

  const { progress } = useControls("Transformation", {
    progress: {
      value: 0,
      min: 0,
      max: 1,
      step: 0.01,
    },
  });
  const meshOpacity = Math.max(0, 1 - progress * 2);

  const edgeOpacity = 1 - Math.abs(progress * 2 - 1);

  const vertexOpacity = Math.max(0, progress * 2 - 1);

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

  const vertices = useMemo(() => {
    return Object.values(nodes)
      .filter((node) => node.isPoints)
      .map((node) => ({
        name: node.name,
        geometry: node.geometry,
        material: node.material.clone(),
      }));
  }, [nodes]);
  console.log(vertices[0]?.geometry.attributes.position.count);

  return (
    <group {...props} dispose={null}>
      {/* Meshes */}
      <group visible={meshOpacity > 0}>
        {meshes.map((mesh) => (
          <mesh
            key={mesh.name}
            geometry={mesh.geometry}
            material={mesh.material}
            material-transparent={true}
            material-opacity={meshOpacity}
            material-depthWrite={meshOpacity === 1}
          />
        ))}
      </group>

      {/* Edges */}
      <group visible={edgeOpacity > 0}>
        {edges.map((edge) => (
          <line
            key={edge.name}
            geometry={edge.geometry}
            material={edge.material}
            material-transparent={true}
            material-opacity={edgeOpacity}
            material-depthWrite={false}
          />
        ))}
      </group>

      {/* Vertices */}
      <group visible={vertexOpacity > 0}>
        {vertices.map((vertex) => (
          <points key={vertex.name} geometry={vertex.geometry}>
            <pointsMaterial
              color="#ad72e6"
              size={0.08}
              sizeAttenuation={true}
              transparent={true}
              opacity={vertexOpacity}
              depthWrite={false}
            />
          </points>
        ))}
      </group>
    </group>
  );
}

useGLTF.preload("/models/Cube.glb");
