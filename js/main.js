import { createEngine } from "./core/engine.js";
import { createScene } from "./core/scene.js";
import { createCameraRig } from "./core/camera.js";
import { createPrototypeCharacter } from "./characters/prototype-character.js";
import { createInputController } from "./systems/input.js";
import { NetworkAdapter } from "./systems/network-adapter.js";
import { setLoadingProgress } from "./ui/loading.js";

const status = document.querySelector("#engine-status");
const enterButton = document.querySelector("#enter-button");
const introPanel = document.querySelector("#intro-panel");
const errorPanel = document.querySelector("#error-panel");
const errorMessage = document.querySelector("#error-message");

async function boot() {
  try {
    setLoadingProgress(8, "LOADING GRAPHICS ENGINE");
    const engine = await createEngine(document.querySelector("#game-canvas"));
    setLoadingProgress(38, "BUILDING WORLD");
    const world = createScene(engine.THREE, engine.scene);
    setLoadingProgress(62, "CREATING PLAYER PREVIEW");
    const character = createPrototypeCharacter(engine.THREE);
    engine.scene.add(character.root);
    const cameraRig = createCameraRig(engine.THREE, engine.camera, character.root);
    const input = createInputController(engine.renderer.domElement, cameraRig);
    const network = new NetworkAdapter();

    setLoadingProgress(85, "PREPARING MOBILE DISPLAY");
    engine.setSceneReady();
    setLoadingProgress(100, "READY");
    status.textContent = "ENGINE ONLINE · LOCAL PREVIEW";
    enterButton.disabled = false;
    window.EMMZY = { engine, world, character, cameraRig, input, network };

    let previous = performance.now();
    function frame(now) {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      cameraRig.update(delta);
      character.update(delta);
      engine.render();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    enterButton.addEventListener("click", () => {
      introPanel.classList.add("hidden");
      document.querySelector("#mobile-hint").textContent = "DRAG ANYWHERE TO ROTATE CAMERA";
    }, { once: true });

    setTimeout(() => document.querySelector("#loading-screen").classList.add("done"), 450);
  } catch (error) {
    console.error("EMMZY REBORN startup failed:", error);
    errorPanel.hidden = false;
    errorMessage.textContent = error.message || "Unable to initialize the 3D engine.";
    status.textContent = "ENGINE ERROR";
    setLoadingProgress(100, "STARTUP ERROR");
  }
}

boot();
