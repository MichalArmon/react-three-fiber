import { useMemo, useLayoutEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useControls } from "leva";

const lineStyles = {
  Shell_Boundaries: {
    color: "#eeeeee",
    lineWidth: 3,
  },

  Shell_RadialSections: {
    color: "#999999",
    lineWidth: 1.5,
  },

  Shell_GuideCurves: {
    color: "#999999",
    lineWidth: 0.7,
  },
  building_lines_vertical: {
    color: "#555555",
    lineWidth: 0.8,
  },
};

export default function TerraflowNew(props) {
  const { scene } = useGLTF("/models/TERRAFLOW.glb");

  const { progress } = useControls("Terraflow", {
    progress: {
      value: 0,
      min: 0,
      max: 1,
      step: 0.01,
    },
  });

  const meshOpacity = 1 - progress;
  const edgeOpacity = progress;

  const { model, meshes, edges } = useMemo(() => {
    const model = scene.clone(true);

    const meshes = [];
    const edges = [];

    model.traverse((node) => {
      if (node.isMesh || node.isLine) {
        node.material = Array.isArray(node.material)
          ? node.material.map((m) => m.clone())
          : node.material.clone();

        if (node.isMesh) {
          meshes.push(node);
        }

        if (node.isLine) {
          const style = lineStyles[node.parent?.name];

          if (style) {
            node.material.color.set(style.color);
          }

          edges.push(node);
        }
      }
    });

    return { model, meshes, edges };
  }, [scene]);

  useLayoutEffect(() => {
    const updateOpacity = (objects, opacity) => {
      objects.forEach((node) => {
        node.visible = opacity > 0;

        const materials = Array.isArray(node.material)
          ? node.material
          : [node.material];

        materials.forEach((material) => {
          material.transparent = true;
          material.opacity = opacity;

          material.depthWrite = node.isMesh;
          material.depthTest = true;
        });
      });
    };

    updateOpacity(meshes, meshOpacity);
    updateOpacity(edges, edgeOpacity);
  }, [meshes, edges, meshOpacity, edgeOpacity]);
  console.table(
    edges.map((edge) => ({
      name: edge.name,
      parent: edge.parent?.name,
      type: edge.type,
      material: edge.material?.name,
    })),
  );

  return (
    <group {...props} dispose={null}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload("/models/TERRAFLOW.glb");
