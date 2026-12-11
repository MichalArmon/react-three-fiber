import { useFrame } from "@react-three/fiber";
import { useControls } from "leva";
import { useRef } from "react";

function GreenBox() {
  const { position, color } = useControls({
    position: { value: { x: 0, y: 0, z: 0 } },
    color: "#0fffff",
  });
  const greenBoxRef = useRef();

  useFrame((_, delta) => {
    // greenBoxRef.current.rotation.y += delta * 0.9;
  });
  return (
    <>
      <mesh ref={greenBoxRef} position={[position.x, position.y, position.z]}>
        <boxGeometry />
        <meshBasicMaterial color={color} />
      </mesh>
    </>
  );
}

export default GreenBox;
