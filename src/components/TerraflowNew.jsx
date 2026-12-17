import { useGLTF } from "@react-three/drei";

export default function TerraflowNew() {
  const { scene, nodes, materials } = useGLTF("/models/TERRAFLOW.glb");

  const objects = Object.values(nodes);

  console.log({
    total: objects.length,
    meshes: objects.filter((node) => node.isMesh).length,
    lines: objects.filter((node) => node.isLine).length,
    points: objects.filter((node) => node.isPoints).length,
    groups: objects.filter((node) => node.isGroup).length,
  });

  return <primitive object={scene} />;
}
