import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useControls, folder, button } from "leva";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const STORAGE_KEY = "savedCameraViews";

const VIEW_OPTIONS = [
  "Perspective",
  "Top",
  "Bottom",
  "Front",
  "Back",
  "Left",
  "Right",
  "Isometric",
];

export default function CameraControls() {
  const { size, set, invalidate } = useThree();

  const controls = useRef();
  const panel = useRef();
  const pendingView = useRef(null);
  const syncing = useRef(false);
  const viewRef = useRef("Perspective");

  // =========================
  // Saved Views
  // =========================

  const [savedViews, setSavedViews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  const savedViewsRef = useRef(savedViews);

  function updateSavedViews(next) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));

    savedViewsRef.current = next;
    setSavedViews(next);
  }

  // =========================
  // Cameras
  // =========================

  const perspective = useMemo(() => {
    const camera = new THREE.PerspectiveCamera(45, 1, 0.001, 1000000);

    camera.position.set(10, 5, 10);
    camera.lookAt(0, 0, 0);

    return camera;
  }, []);

  const orthographic = useMemo(() => {
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.001, 1000000);

    camera.position.set(0, 15, 0.0001);
    camera.zoom = 100;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    return camera;
  }, []);

  // =========================
  // Update Camera
  // =========================

  function updateCamera(callback) {
    if (!controls.current || syncing.current) return;

    const orbit = controls.current;

    callback(orbit.object, orbit);

    orbit.object.updateProjectionMatrix();
    orbit.update();

    syncPanel();
    invalidate();
  }

  // =========================
  // Read Camera Data
  // =========================

  function getCameraData() {
    if (!controls.current) return null;

    const camera = controls.current.object;
    const target = controls.current.target;

    return {
      view: viewRef.current,
      type: camera.type,
      position: camera.position.toArray(),
      target: target.toArray(),
      rotation: camera.rotation.toArray(),
      quaternion: camera.quaternion.toArray(),
      up: camera.up.toArray(),
      zoom: camera.zoom,
      fov: perspective.fov,
      distance: camera.position.distanceTo(target),
      near: camera.near,
      far: camera.far,
    };
  }

  // =========================
  // Synchronize Leva
  // =========================

  function syncPanel() {
    if (!controls.current || !panel.current || syncing.current) {
      return;
    }

    const data = getCameraData();

    if (!data) return;

    syncing.current = true;

    try {
      panel.current.set({
        position: data.position,
        target: data.target,
        distance: data.distance,
        fov: data.fov,
        zoom: data.type === "PerspectiveCamera" ? data.zoom * 100 : data.zoom,
      });
    } finally {
      syncing.current = false;
    }

    invalidate();
  }

  // =========================
  // Save View
  // =========================

  function saveView() {
    const data = getCameraData();

    if (!data || !panel.current) return;

    const name = panel.current.get("viewName")?.trim() || `View ${Date.now()}`;

    const next = {
      ...savedViewsRef.current,
      [name]: data,
    };

    updateSavedViews(next);

    console.log("Saved View:", name, data);
  }

  // =========================
  // Load View
  // =========================

  function loadView() {
    const name = panel.current.get("savedView");
    const data = savedViewsRef.current[name];

    if (!data) return;

    if (data.view === viewRef.current) {
      restoreCamera(data);
    } else {
      pendingView.current = data;

      panel.current.set({
        view: data.view,
      });
    }
  }

  function restoreCamera(data) {
    if (!controls.current) return;

    const orbit = controls.current;
    const camera = orbit.object;

    camera.position.fromArray(data.position);

    // Keep Y as the vertical axis
    camera.up.set(0, 1, 0);

    camera.zoom = data.zoom;
    camera.near = data.near;
    camera.far = data.far;

    perspective.fov = data.fov;
    perspective.updateProjectionMatrix();

    orbit.target.fromArray(data.target);

    camera.lookAt(orbit.target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    orbit.update();

    syncPanel();
    invalidate();
  }

  // =========================
  // Delete View
  // =========================

  function deleteView() {
    const name = panel.current.get("savedView");

    if (!savedViewsRef.current[name]) return;

    const next = {
      ...savedViewsRef.current,
    };

    delete next[name];

    updateSavedViews(next);
  }

  // =========================
  // Export Views JSON
  // =========================

  function exportViews() {
    const json = JSON.stringify(savedViewsRef.current, null, 2);

    const blob = new Blob([json], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "camera-views.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  // =========================
  // Reset Camera
  // =========================

  function resetCamera() {
    const data = {
      view: "Perspective",
      position: [10, 5, 10],
      target: [0, 0, 0],
      zoom: 1,
      fov: 45,
      near: 0.001,
      far: 1000000,
    };

    if (viewRef.current === "Perspective") {
      restoreCamera(data);
    } else {
      pendingView.current = data;

      panel.current.set({
        view: "Perspective",
      });
    }
  }

  // =========================
  // Leva Panel
  // =========================

  const [
    { view, rotate, pan, zoomSpeed, rotateSpeed, panSpeed },
    setPanel,
    getPanel,
  ] = useControls("Camera", () => ({
    view: {
      value: "Perspective",
      options: VIEW_OPTIONS,
    },

    Position: folder({
      position: {
        value: [10, 5, 10],
        step: 0.001,

        onChange: (value, path, context) => {
          if (!context?.fromPanel) return;

          updateCamera((camera) => {
            camera.position.set(...value);
          });
        },
      },
    }),

    Target: folder({
      target: {
        value: [0, 0, 0],
        step: 0.001,

        onChange: (value, path, context) => {
          if (!context?.fromPanel) return;

          updateCamera((camera, orbit) => {
            orbit.target.set(...value);
          });
        },
      },
    }),

    Projection: folder({
      fov: {
        value: 45,
        min: 1,
        max: 179,
        step: 0.1,

        onChange: (value, path, context) => {
          if (!context?.fromPanel) return;

          perspective.fov = value;
          perspective.updateProjectionMatrix();

          invalidate();
        },
      },

      zoom: {
        value: 100,
        min: 0.0001,
        step: 0.01,

        onChange: (value, path, context) => {
          if (!context?.fromPanel) return;

          updateCamera((camera) => {
            camera.zoom = camera.isPerspectiveCamera ? value / 100 : value;
          });
        },
      },

      distance: {
        value: 15,
        min: 0.0001,
        step: 0.01,

        onChange: (value, path, context) => {
          if (!context?.fromPanel) return;

          updateCamera((camera, orbit) => {
            const direction = camera.position.clone().sub(orbit.target);

            if (direction.lengthSq() === 0) {
              direction.set(0, 0, 1);
            }

            direction.normalize();

            camera.position
              .copy(orbit.target)
              .addScaledVector(direction, value);
          });
        },
      },
    }),

    Mouse: folder({
      rotate: true,

      pan: true,

      zoomSpeed: {
        value: 1,
        min: 0.001,
        step: 0.1,
      },

      rotateSpeed: {
        value: 1,
        min: 0.001,
        step: 0.1,
      },

      panSpeed: {
        value: 1,
        min: 0.001,
        step: 0.1,
      },
    }),

    Reset: button(resetCamera),
  }));

  // =========================
  // Named Views Panel
  // =========================

  const names = Object.keys(savedViews);

  const [, , getSavedPanel] = useControls(
    "Named Views",
    () => ({
      viewName: {
        value: "View 1",
        label: "View Name",
      },

      "Save View": button(saveView),

      savedView: {
        value: names[0] || "",
        options: ["", ...names],
        label: "Saved Views",
      },

      "Load View": button(loadView),

      "Delete View": button(deleteView),

      "Export Views": button(exportViews),
    }),
    [savedViews],
  );

  useLayoutEffect(() => {
    panel.current = {
      set: setPanel,

      get: (key) => {
        if (key === "savedView" || key === "viewName") {
          return getSavedPanel(key);
        }

        return getPanel(key);
      },
    };
  }, [setPanel, getPanel, getSavedPanel]);

  // =========================
  // Active Camera
  // =========================

  const activeCamera = view === "Perspective" ? perspective : orthographic;

  // Preserve the target when switching cameras
  const lastTarget = useRef(new THREE.Vector3(0, 0, 0));

  const lastDistance = useRef(15);

  function handleOrbitChange() {
    if (!controls.current) return;

    const orbit = controls.current;

    lastTarget.current.copy(orbit.target);

    lastDistance.current = orbit.object.position.distanceTo(orbit.target);

    syncPanel();
  }

  // =========================
  // Responsive Camera
  // =========================

  useLayoutEffect(() => {
    const width = Math.max(size.width, 1);
    const height = Math.max(size.height, 1);

    perspective.aspect = width / height;
    perspective.updateProjectionMatrix();

    orthographic.left = -width / 2;
    orthographic.right = width / 2;
    orthographic.top = height / 2;
    orthographic.bottom = -height / 2;

    orthographic.updateProjectionMatrix();

    invalidate();
  }, [size, perspective, orthographic, invalidate]);

  // =========================
  // Change View
  // =========================

  useLayoutEffect(() => {
    if (!controls.current) return;

    viewRef.current = view;

    const camera = activeCamera;
    const orbit = controls.current;

    const target = lastTarget.current.clone();

    const distance = Math.max(lastDistance.current, 0.001);

    // Avoid changing the OrbitControls vertical axis
    camera.up.set(0, 1, 0);

    const epsilon = distance * 0.000001;

    switch (view) {
      case "Top":
        camera.position.set(0, distance, epsilon);
        break;

      case "Bottom":
        camera.position.set(0, -distance, epsilon);
        break;

      case "Front":
        camera.position.set(0, 0, distance);
        break;

      case "Back":
        camera.position.set(0, 0, -distance);
        break;

      case "Left":
        camera.position.set(-distance, 0, 0);
        break;

      case "Right":
        camera.position.set(distance, 0, 0);
        break;

      case "Isometric":
        camera.position.set(1, 1, 1).normalize().multiplyScalar(distance);
        break;

      default:
        camera.position.set(1, 0.5, 1).normalize().multiplyScalar(distance);
    }

    camera.position.add(target);

    orbit.target.copy(target);

    camera.lookAt(target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    set({ camera });

    if (pendingView.current) {
      const data = pendingView.current;

      pendingView.current = null;

      restoreCamera(data);
    } else {
      orbit.update();
      handleOrbitChange();
    }

    invalidate();
  }, [view, activeCamera, set, invalidate]);

  // =========================
  // Orbit Controls
  // =========================

  return (
    <OrbitControls
      key={activeCamera.uuid}
      ref={controls}
      camera={activeCamera}
      enableDamping={false}
      enableRotate={rotate}
      enablePan={pan}
      enableZoom={true}
      minDistance={0.0001}
      maxDistance={Infinity}
      minZoom={0.0001}
      maxZoom={Infinity}
      zoomSpeed={zoomSpeed}
      rotateSpeed={rotateSpeed}
      panSpeed={panSpeed}
      screenSpacePanning={true}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN,
      }}
      onChange={handleOrbitChange}
    />
  );
}
