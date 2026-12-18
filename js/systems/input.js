export function createInputController(canvas, cameraRig) {
  cameraRig.attach(canvas);
  return {
    destroy() { /* Input listeners are scoped to the game canvas. */ }
  };
}
