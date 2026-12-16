import { useMemo } from "react";
import { useGLTF, useTexture, CubicBezierLine } from "@react-three/drei";
import { useControls } from "leva";

export default function Cube(props) {
  const { nodes } = useGLTF("/models/Cube.glb");
  // console.table(
  //   Object.values(nodes).map((node) => ({
  //     name: node.name,
  //     type: node.type,
  //     isMesh: !!node.isMesh,
  //     isLine: !!node.isLine,
  //     isPoints: !!node.isPoints,
  //   })),
  // );
  const nodeTexture = useTexture("/textures/node.png");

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
  const curvature = vertexOpacity * 0.5;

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
      .map((node) => {
        const position = node.geometry.attributes.position;

        return {
          name: node.name,
          geometry: node.geometry,
          material: node.material.clone(),

          start: [position.getX(0), position.getY(0), position.getZ(0)],

          end: [
            position.getX(position.count - 1),
            position.getY(position.count - 1),
            position.getZ(position.count - 1),
          ],
        };
      });
  }, [nodes]);
  console.log(edges);
  const vertices = useMemo(() => {
    return Object.values(nodes)
      .filter((node) => node.isPoints)
      .map((node) => ({
        name: node.name,
        geometry: node.geometry,
        material: node.material.clone(),
      }));
  }, [nodes]);
  // console.log(vertices[0]?.geometry.attributes.position.count);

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

      {/* Bezier Edges */}
      <group visible={vertexOpacity > 0}>
        {edges.map((edge) => (
          <CubicBezierLine
            key={edge.name}
            start={edge.start}
            end={edge.end}
            midA={[
              edge.start[0],
              edge.start[1] + curvature,
              edge.start[2] + curvature,
            ]}
            midB={[
              edge.end[0],
              edge.end[1] + curvature,
              edge.end[2] + curvature,
            ]}
            color="white"
            lineWidth={2}
            transparent
            opacity={vertexOpacity}
            depthWrite={false}
          />
        ))}
      </group>

      {/* Vertices */}
      <group visible={vertexOpacity > 0}>
        {vertices.map((vertex) => (
          <points key={vertex.name} geometry={vertex.geometry}>
            <pointsMaterial
              map={nodeTexture}
              size={0.15}
              color="white"
              transparent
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
