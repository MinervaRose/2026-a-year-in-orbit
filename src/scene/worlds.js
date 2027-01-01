import * as THREE from 'three';

function random(seed) {
  let state = seed >>> 0;
  return () => ((state = (1664525 * state + 1013904223) >>> 0) / 4294967296);
}

function surfaceTexture(world, index) {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 128;
  const context = canvas.getContext('2d');
  const next = random(2026 + index * 7919);
  context.fillStyle = world.baseColor;
  context.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 430; i++) {
    const x = next() * 256, y = next() * 128;
    const w = 3 + next() * 34, h = 1 + next() * 11;
    context.globalAlpha = .025 + next() * .15;
    context.fillStyle = next() > .36 ? world.accentColor : '#050915';
    context.beginPath(); context.ellipse(x, y, w, h, (next() - .5) * .5, 0, Math.PI * 2); context.fill();
  }
  context.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 2;
  return texture;
}

export function createWorlds(scene, config) {
  const geometry = new THREE.SphereGeometry(1, 48, 32);
  const meshes = [];
  const resources = [geometry];
  config.worlds.forEach((world, index) => {
    if (world.kind !== 'planet') return;
    const map = surfaceTexture(world, index);
    const material = new THREE.MeshStandardMaterial({ map, roughness: .96, metalness: 0, transparent: true });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.fromArray(world.center);
    mesh.scale.setScalar(world.radius * .78);
    scene.add(mesh);
    meshes.push({ mesh, world });
    resources.push(map, material);
    if (world.atmosphere?.strength) {
      const shell = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.BackSide,
        uniforms: { glow: { value: new THREE.Color(world.atmosphere.color) }, strength: { value: world.atmosphere.strength } },
        vertexShader: 'varying vec3 vNormal; varying vec3 vView; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); vNormal = normalize(normalMatrix * normal); vView = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
        fragmentShader: 'uniform vec3 glow; uniform float strength; varying vec3 vNormal; varying vec3 vView; void main(){ float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 3.0); gl_FragColor = vec4(glow, rim * strength * 0.52); }'
      }));
      shell.position.copy(mesh.position);
      shell.scale.setScalar(world.radius * .78 * 1.075);
      shell.userData.baseStrength = world.atmosphere.strength;
      scene.add(shell);
      meshes[meshes.length - 1].shell = shell;
      resources.push(shell.material);
    }
  });
  const oort = config.worlds.find(world => world.kind === 'outer-region');
  const icyGeometry = new THREE.IcosahedronGeometry(1, 1);
  const icyPositions = icyGeometry.attributes.position;
  for (let vertex = 0; vertex < icyPositions.count; vertex++) {
    const x = icyPositions.getX(vertex), y = icyPositions.getY(vertex), z = icyPositions.getZ(vertex);
    const uneven = 1 + .13 * Math.sin(x * 13 + y * 7) + .09 * Math.cos(z * 17 - y * 11);
    icyPositions.setXYZ(vertex, x * uneven, y * uneven, z * uneven);
  }
  icyGeometry.computeVertexNormals();
  resources.push(icyGeometry);
  for (const body of oort.objects) {
    const material = new THREE.MeshStandardMaterial({ color: body.color, roughness: oort.objectMaterial.roughness, flatShading: true, transparent: true });
    const mesh = new THREE.Mesh(icyGeometry, material);
    mesh.position.fromArray(oort.center.map((value, index) => value + body.offset[index]));
    mesh.scale.set(body.radius, body.radius * (.78 + (body.seed % 7) * .04), body.radius * (.84 + (body.seed % 5) * .05));
    mesh.rotation.set(body.seed * .017, body.seed * .031, body.seed * .011);
    scene.add(mesh);
    meshes.push({ mesh, world: oort });
    resources.push(material);
  }
  return {
    update(delta) { for (const { mesh, world } of meshes) mesh.rotation.y += delta * (world.rotationRadiansPerSecond || 0); },
    setFade(alpha, targetId, focus = 0, passage = false) {
      for (const { mesh, shell, world } of meshes) {
        const selected = world.id === targetId || (passage && world.twinGroup === 'writing' && targetId.startsWith('writing-'));
        const visibility = alpha * (selected ? 1 : (1 - focus) * .12);
        mesh.visible = visibility > .015;
        mesh.material.opacity = visibility;
        if (shell) { shell.visible = visibility > .015; shell.material.uniforms.strength.value = shell.userData.baseStrength * visibility; }
      }
    },
    dispose() { for (const { mesh, shell } of meshes) { scene.remove(mesh); if (shell) scene.remove(shell); } for (const item of resources) item.dispose(); }
  };
}

export function createStarfield(scene, seed) {
  const next = random(seed);
  const resources = [];
  for (const [count, minRadius, spread, size, opacity] of [[1500, 95, 190, .34, .77], [560, 12, 100, .16, .5]]) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const z = next() * 2 - 1, phi = next() * Math.PI * 2;
      const r = minRadius + next() * spread, h = Math.sqrt(1 - z * z);
      const p = [r * h * Math.cos(phi) - 16, r * z + 4, r * h * Math.sin(phi) + 10];
      positions.set(p, i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: minRadius === 12 ? '#E3E6F4' : '#B5BDD8', size, sizeAttenuation: true, transparent: true, opacity, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    scene.add(points); resources.push([points, geometry, material]);
  }
  return {
    dispose() { for (const [object, shape, surface] of resources) { scene.remove(object); shape.dispose(); surface.dispose(); } }
  };
}
