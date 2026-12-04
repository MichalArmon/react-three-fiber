import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Particles() {
  const snowTexture = useLoader(THREE.TextureLoader, "./img/alphaSnow.jpg");
  const verticesAmount = 2000;
  const positionArray = new Float32Array(verticesAmount * 3);
  for (let i = 0; i < positionArray.length; i++) {
    positionArray[i] = (Math.random() - 0.5) * 10;
  }

  const { gl, camera } = useThree();
  const particlesRef = useRef();
  useFrame((state, delta) => {
    const elapsedTime = state.clock.elapsedTime;
    // state.camera.position.x = Math.sin(elapsedTime);
    particlesRef.current.rotation.y += delta * 0.01;
    particlesRef.current.rotation.x += delta * 0.01;
  });
  return (
    <>
      <points ref={particlesRef} position-z={2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={verticesAmount}
            itemSize={3}
            array={positionArray}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          alphaMap={snowTexture}
          transparent={true}
          depthTest={false}
        />
      </points>
    </>
  );
}

export default Particles;
