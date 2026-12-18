export function createScene(THREE, scene) {
  const hemi = new THREE.HemisphereLight(0xb9c8ff, 0x30213d, 2.0);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffe2c2, 3.2);
  key.position.set(-7, 12, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -18;
  key.shadow.camera.right = 18;
  key.shadow.camera.top = 18;
  key.shadow.camera.bottom = -18;
  scene.add(key);

  const rim = new THREE.PointLight(0x9c45ff, 26, 24);
  rim.position.set(5, 4, -5);
  scene.add(rim);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(220, 220),
    new THREE.MeshStandardMaterial({ color: 0x242332, roughness: 0.96 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.035;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(120, 60, 0x7541a0, 0x393047);
  grid.position.y = 0.006;
  grid.material.transparent = true;
  grid.material.opacity = 0.22;
  scene.add(grid);

  // Decorative low-poly test structures; these are placeholders for the real map.
  const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0x29243b, roughness: 0.82 });
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const radius = 15 + (i % 3) * 2.5;
    const height = 2.5 + (i % 4) * 1.2;
    const building = new THREE.Mesh(new THREE.BoxGeometry(2.8, height, 2.8), buildingMaterial);
    building.position.set(Math.cos(angle) * radius, height / 2, Math.sin(angle) * radius);
    building.castShadow = true;
    building.receiveShadow = true;
    scene.add(building);
  }

  return { lights: { hemi, key, rim }, floor };
}
