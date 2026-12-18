import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export async function createEngine(container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x11101f);
  scene.fog = new THREE.Fog(0x11101f, 22, 85);

  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 250);
  camera.position.set(0, 4.2, 8);

  const renderer = new THREE.WebGLRenderer({
    antialias: window.devicePixelRatio < 2,
    alpha: false,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const resize = () => {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const adaptiveRatio = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.6);
    renderer.setPixelRatio(adaptiveRatio);
    renderer.setSize(width, height, false);
  };
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(resize, 150), { passive: true });

  return {
    THREE, scene, camera, renderer,
    setSceneReady() { resize(); },
    render() { renderer.render(scene, camera); },
    dispose() {
      window.removeEventListener("resize", resize);
      renderer.dispose();
    }
  };
}
