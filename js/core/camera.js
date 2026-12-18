export function createCameraRig(THREE, camera, target) {
  let yaw = 0.28;
  let pitch = 0.16;
  let distance = 7.2;
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;
  const lookTarget = new THREE.Vector3();

  function positionCamera() {
    const focusY = 1.35;
    const horizontal = Math.cos(pitch) * distance;
    camera.position.set(
      target.position.x + Math.sin(yaw) * horizontal,
      target.position.y + focusY + Math.sin(pitch) * distance,
      target.position.z + Math.cos(yaw) * horizontal
    );
    lookTarget.set(target.position.x, target.position.y + 1.15, target.position.z);
    camera.lookAt(lookTarget);
  }

  function attach(element) {
    element.addEventListener("pointerdown", (event) => {
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      element.setPointerCapture?.(pointerId);
    });
    element.addEventListener("pointermove", (event) => {
      if (pointerId !== event.pointerId) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      yaw -= dx * 0.006;
      pitch = Math.max(-0.12, Math.min(0.72, pitch + dy * 0.004));
    });
    const end = (event) => { if (pointerId === event.pointerId) pointerId = null; };
    element.addEventListener("pointerup", end);
    element.addEventListener("pointercancel", end);
  }

  positionCamera();
  return {
    attach,
    update() { positionCamera(); },
    setDistance(value) { distance = Math.max(4, Math.min(12, value)); },
    get yaw() { return yaw; }
  };
}
