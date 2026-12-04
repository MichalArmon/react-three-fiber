import { useAnimations, useGLTF } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { useEffect } from "react";

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

function YellowBox() {
  // const yellowBoxModel = useLoader(GLTFLoader, "./models/yellowCube2.glb");
  const dog = useGLTF("./models/dog.glb");
  const myModel = useGLTF("./models/yellowCube2.glb");
  // const dog = useLoader(GLTFLoader, "./models/dog.glb");
  // const animations = useAnimations(dog.animations, dog.scene);
  // console.log(animations);
  // useEffect(() => {
  //   animations.actions.Pleased.play();
  // }, []);
  return (
    <>
      <primitive object={myModel.scene} />
    </>
  );
}
useGLTF.preload("./models/dog.glb");

export default YellowBox;
