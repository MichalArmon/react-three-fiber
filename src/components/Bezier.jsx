import { CubicBezierLine } from "@react-three/drei";
import { useControls } from "leva";

function Bezier() {
  const { curvature, color, lineWidth } = useControls("Bezier", {
    curvature: {
      value: 2,
      min: -5,
      max: 5,
      step: 0.01,
    },
    color: "#ffffff",
    lineWidth: {
      value: 2,
      min: 1,
      max: 10,
      step: 0.1,
    },
  });

  return (
    <CubicBezierLine
      start={[-2, 0, 0]}
      end={[2, 0, 0]}
      midA={[-1, curvature, 0]}
      midB={[1, curvature, 0]}
      color={color}
      lineWidth={lineWidth}
    />
  );
}

export default Bezier;
