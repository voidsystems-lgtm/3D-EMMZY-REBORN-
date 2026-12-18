export function createPrototypeCharacter(THREE) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const dark = new THREE.MeshStandardMaterial({ color: 0x25243b, roughness: 0.68, metalness: 0.12 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x9d4bff, emissive: 0x4c1680, emissiveIntensity: 0.8 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xc58c78, roughness: 0.8 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.72, 5, 10), dark);
  torso.position.y = 1.42;
  torso.castShadow = true;
  body.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 16, 12), skin);
  head.position.y = 2.25;
  head.castShadow = true;
  body.add(head);

  const chestMark = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.08), accent);
  chestMark.position.set(0, 1.65, 0.39);
  body.add(chestMark);

  const limbs = [];
  function limb(x, y, length, radius, material) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 4, 8), material);
    mesh.position.y = -length * 0.28;
    mesh.castShadow = true;
    pivot.add(mesh);
    body.add(pivot);
    limbs.push(pivot);
    return pivot;
  }
  const leftArm = limb(-0.52, 1.78, 0.66, 0.13, dark);
  const rightArm = limb(0.52, 1.78, 0.66, 0.13, dark);
  const leftLeg = limb(-0.2, 0.92, 0.78, 0.16, dark);
  const rightLeg = limb(0.2, 0.92, 0.78, 0.16, dark);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.68, 24),
    new THREE.MeshBasicMaterial({ color: 0x05050b, transparent: true, opacity: 0.35 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  root.add(shadow);

  return {
    root,
    update(time) {
      body.position.y = Math.sin(performance.now() * 0.0018) * 0.025;
      leftArm.rotation.x = Math.sin(time * 1.7) * 0.025;
      rightArm.rotation.x = -Math.sin(time * 1.7) * 0.025;
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;
    }
  };
}
