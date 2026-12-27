import {
  BoxGeometry, BufferGeometry, CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry,
  DoubleSide, EdgesGeometry, ExtrudeGeometry, Float32BufferAttribute, IcosahedronGeometry,
  InstancedMesh, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, Object3D,
  Shape, SphereGeometry, TorusGeometry, TorusKnotGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';

const tau = 2 * Math.PI;

function surface(color, roughness = 0.35, metalness = 0.22) {
  return new MeshStandardMaterial({ color, roughness, metalness, side: DoubleSide });
}

function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const object = new Mesh(geometry, material);
  parent.add(object);
  object.position.set(x, y, z);
  return object;
}

function extrude(points, depth, bevel = 0.045) {
  const shape = new Shape(points.map(([x, y]) => new Vector2(x, y)));
  shape.closePath();
  const geometry = new ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, steps: 1,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function track(points, thickness, samples = 90) {
  const curve = new CatmullRomCurve3(points.map(([x, y, z]) => new Vector3(x, y, z)));
  return new TubeGeometry(curve, samples, thickness, 12, false);
}

function wire(parent, geometry, color, position = [0, 0, 0]) {
  const edges = new LineSegments(new EdgesGeometry(geometry), new LineBasicMaterial({ color }));
  edges.position.set(...position);
  parent.add(edges);
  return edges;
}

function overdrive(group) {
  const metal = surface('#b9c8ec', .19, .57);
  const hot = surface('#ff461f', .28, .33);
  const graphite = surface('#303440', .32, .48);
  mesh(group, new TorusKnotGeometry(1.34, .28, 190, 18, 2, 5), metal);
  mesh(group, new TorusKnotGeometry(1.10, .075, 168, 12, 2, 5), hot, 0, 0, .18);
  const plates = new BoxGeometry(.58, .38, .18);
  for (let i = 0; i < 8; i += 1) {
    const phase = i * tau / 8;
    const guard = mesh(group, plates, i % 2 === 0 ? hot : graphite, 1.77 * Math.cos(phase), 1.77 * Math.sin(phase), -.24);
    guard.rotation.z = phase + Math.PI / 2;
  }
  mesh(group, new TorusGeometry(1.82, .045, 12, 110), graphite, 0, 0, -.22);
}

function partsBin(group) {
  const frame = new BoxGeometry(3.25, 2.55, 1.48);
  wire(group, frame, '#726329');
  frame.dispose();
  const rails = surface('#f5b614', .31);
  for (const x of [-1.62, 1.62]) {
    for (const z of [-.74, .74]) mesh(group, new BoxGeometry(.11, 2.65, .11), rails, x, 0, z);
  }
  for (const y of [-1.28, 1.28]) {
    for (const z of [-.74, .74]) mesh(group, new BoxGeometry(3.34, .105, .115), rails, 0, y, z);
    for (const x of [-1.62, 1.62]) mesh(group, new BoxGeometry(.11, .10, 1.48), rails, x, y, 0);
  }
  mesh(group, new CapsuleGeometry(.24, .66, 7, 18), surface('#f53d2a'), -.79, .39, .10).rotation.z = .78;
  mesh(group, new SphereGeometry(.43, 34, 24), surface('#6d7cff'), .62, .45, .22);
  mesh(group, new BoxGeometry(.74, .68, .53), surface('#fff5d8'), -.59, -.62, .33).rotation.set(.15, -.32, -.18);
  mesh(group, new TorusGeometry(.42, .12, 18, 90), surface('#203bbe'), .65, -.50, .33).rotation.set(.18, .35, .13);
  mesh(group, new IcosahedronGeometry(.22), surface('#ed4426'), .05, -.12, .64);
}

function afterimage(group) {
  const colors = ['#6241f4', '#8e53ff', '#c47bff', '#ff6cd2', '#ff7844', '#ffc842', '#f9ec62'];
  for (let row = 0; row < colors.length; row += 1) {
    const points = Array.from({ length: 37 }, (_, step) => {
      const t = step / 36;
      const spin = t * tau * 1.34 + row * .25;
      return [-2.1 + 4.2 * t, Math.sin(spin) * (.58 + .16 * t) + (row - 3) * .19, Math.cos(spin) * .60 + (row - 3) * .12];
    });
    mesh(group, track(points, .085, 104), surface(colors[row], .28));
  }
  const pale = surface('#fffbc0', .24);
  mesh(group, new SphereGeometry(.17, 24, 14), pale, 1.54, .83, .26);
  mesh(group, new SphereGeometry(.12, 24, 14), pale, -.85, 1.05, .59);
}

function peeledRibbon(parent, material, h, origin, direction = 1) {
  const positions = [], indices = [];
  for (let i = 0; i <= 26; i += 1) {
    const t = i / 26;
    const x = 2.24 * t - 1.12;
    const y = direction * (.70 * t * t + .10 * Math.sin(t * tau));
    const z = 1.24 * Math.sin(t * Math.PI) - .32 * t;
    positions.push(x, y - h / 2, z, x, y + h / 2, z + .16 * t);
    if (i < 26) {
      const a = 2 * i;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return mesh(parent, geometry, material, ...origin);
}

function peel(group) {
  const cream = surface('#fff5d8', .69);
  const orange = surface('#ff5c1c', .43);
  const black = surface('#242221', .62);
  const backing = mesh(group, new BoxGeometry(3.3, 2.4, .19), orange, -.25, -.09, -.35);
  backing.rotation.z = -.08;
  const envelope = mesh(group, extrude([[-1.6,-1.05],[1.6,-1.05],[1.6,.76],[.64,1.03],[-.65,.81],[-1.6,1.03]], .12), cream, -.2, -.11, -.15);
  envelope.rotation.z = -.08;
  peeledRibbon(group, orange, 1.43, [.48, .04, .42]).rotation.z = -.43;
  peeledRibbon(group, cream, .96, [.96,.41,.55]).rotation.z = .12;
  for (let i = 0; i < 5; i += 1) {
    mesh(group, new BoxGeometry(.43 + i * .09, .06, .024), black, -1.05 + i * .033, .35 - i * .15, -.036).rotation.z = -.08;
  }
}

function terminal(group) {
  const positions = [
    [[-1.40, .96,0],[-2.12,0,0],[-1.40,-.96,0]],
    [[-.58,-.94,.12],[.29,.94,.12]],
    [[1.04,-.96,0],[1.76,0,0],[1.04,.96,0]],
  ];
  const voxels = new InstancedMesh(new BoxGeometry(.12, .12, .12), surface('#ffffff', .40), 3 * 30);
  const cell = new Object3D();
  const lime = new Color('#b7f75c'), green = new Color('#1b8e5e');
  for (let glyph = 0; glyph < positions.length; glyph += 1) {
    const curve = new CatmullRomCurve3(positions[glyph].map(p => new Vector3(...p)), false, 'catmullrom', 0);
    for (let i = 0; i < 30; i += 1) {
      const t = i / 29;
      cell.position.copy(curve.getPoint(t));
      cell.position.z = Math.sin(i * 1.9) * .18;
      cell.scale.setScalar(.7 + .45 * (1 + Math.sin(i * .8)) / 2);
      cell.updateMatrix();
      voxels.setMatrixAt(glyph * 30 + i, cell.matrix);
      voxels.setColorAt(glyph * 30 + i, green.clone().lerp(lime, .4 + .60 * (1 + Math.sin(i * .24)) / 2));
    }
  }
  group.add(voxels);
  const frame = new BoxGeometry(4.45, 2.68, .70);
  wire(group, frame, '#538d3b');
  frame.dispose();
}

function redline(group) {
  const panelPoints = [[-2.34,-.22],[-1.0,-.76],[.75,-.66],[2.24,-.18],[2.03,.18],[.82,-.15],[-.82,-.22],[-2.45,.08]];
  const colors = ['#fc502b', '#e8ddd1', '#c82824', '#ff6d45'];
  for (let lane = 0; lane < colors.length; lane += 1) {
    const piece = mesh(group, extrude(panelPoints, .16, .038), surface(colors[lane], .29, .32), 0, (lane - 1.5) * .34, lane * .19 - .25);
    piece.rotation.z = .065 * (lane - 1.5);
    piece.rotation.y = -.10 * (lane + 1);
  }
  const detail = surface('#ffb99e');
  for (let i = 0; i < 3; i += 1) {
    mesh(group, new BoxGeometry(.65 + i * .27, .04, .05), detail, .85 + i * .20, -.88 - i * .15, .32);
  }
}

function xRay(group) {
  const panel = new BoxGeometry(2.53, .17, 2.1);
  for (let level = 0; level < 4; level += 1) {
    const y = (level - 1.5) * .71;
    wire(group, panel, level % 2 === 0 ? '#8ffff3' : '#4d8cff', [0, y, 0]).rotation.y = -.12 * (level - 1.5);
  }
  panel.dispose();
  const chip = surface('#648ceb', .33, .35);
  mesh(group, new BoxGeometry(1.08, .56, 1.04), chip, 0, .04, 0).rotation.y = .24;
  const pin = new CylinderGeometry(.041, .041, .43, 12);
  const cyan = surface('#a7fff0', .28, .29);
  for (const x of [-1.02, 1.02]) {
    for (const z of [-.84, -.28, .28, .84]) {
      for (const y of [-.70, 0, .70]) mesh(group, pin, cyan, x, y, z);
    }
  }
}

function collage(group) {
  const rays = Array.from({ length: 24 }, (_, i) => {
    const angle = i * tau / 24;
    const radius = i % 2 ? .92 : 1.75;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
  mesh(group, extrude(rays, .32), surface('#ff77ba', .54), .06, 0, .08).rotation.z = .08;
  mesh(group, extrude([[-.8,-.35],[.48,-.46],[.81,-.06],[.56,.52],[-.56,.38]], .24), surface('#faff55', .47), -.14, .05, .32).rotation.z = -.14;
  mesh(group, new TorusGeometry(.53, .13, 22, 65, Math.PI * 1.6), surface('#433bfc', .32), 1.37, .79, .23).rotation.z = .71;
  mesh(group, new IcosahedronGeometry(.35), surface('#7ef0ff', .38), -1.66, .55, .47);
  mesh(group, new SphereGeometry(.23, 25, 15), surface('#fe5c36', .31), -1.10, -1.14, .44);
  const shiny = surface('#4c3081', .33);
  mesh(group, new CapsuleGeometry(.11, .68, 6, 16), shiny, 1.27, -.83, .31).rotation.z = -.62;
}

function noInstructions(group) {
  const graphite = surface('#17171b', .34, .37);
  const silver = surface('#bec0c8', .27, .36);
  mesh(group, new TorusKnotGeometry(1.32, .35, 198, 22, 3, 2), graphite);
  mesh(group, new TorusKnotGeometry(1.30, .07, 182, 14, 3, 2), silver, 0, 0, .34);
  mesh(group, new SphereGeometry(.31, 34, 25), silver, .13, .31, .75);
  mesh(group, new TorusGeometry(1.98, .025, 8, 140), graphite, 0, 0, -.35).rotation.y = -.28;
}

function switchboard(group) {
  const aluminum = surface('#b5c2c7', .43, .51);
  const dark = surface('#1b2629', .36, .35);
  const corrosion = surface('#e88f50', .43);
  mesh(group, extrude([[-1.83,-1.04],[1.83,-1.04],[1.83,.96],[1.56,1.2],[-1.57,1.2],[-1.83,.96]], .40), aluminum);
  const collar = new TorusGeometry(.27, .07, 14, 48);
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const x = -1.29 + .84 * col;
      const y = -.54 + 1.12 * row;
      mesh(group, collar, dark, x, y, .25);
      mesh(group, new CylinderGeometry(.115, .115, .112, 20), col === row ? corrosion : dark, x, y, .28).rotation.x = Math.PI / 2;
    }
  }
  mesh(group, track([[-1.29,.58,.38],[-1.27,1.15,.8],[-.27,1.84,1.04],[.64,1.48,.74],[1.23,.59,.38]], .092), corrosion);
  mesh(group, track([[-.45,-.55,.38],[-.43,-1.14,.71],[.13,-1.43,1.1],[.90,-1.02,.67],[1.23,-.55,.38]], .068), dark);
}

export const scenes = {
  overdrive: { build: overdrive, rotation: [.50,-.32,-.22], frame: 4.9, width: 4.7 },
  'parts-bin': { build: partsBin, rotation: [.31,-.43,-.18], frame: 4.24, width: 4.5 },
  afterimage: { build: afterimage, rotation: [.23,-.14,-.17], frame: 3.20, width: 4.9 },
  peel: { build: peel, rotation: [.30,-.27,-.08], frame: 3.9, width: 4.65 },
  terminal: { build: terminal, rotation: [.16,-.30,.02], frame: 3.6, width: 5.25 },
  redline: { build: redline, rotation: [.25,-.27,.15], frame: 3.22, width: 5.6 },
  'x-ray': { build: xRay, rotation: [.54,-.67,-.13], frame: 4.25, width: 4.05 },
  collage: { build: collage, rotation: [.25,-.24,-.12], frame: 4.24, width: 4.55 },
  'no-instructions': { build: noInstructions, rotation: [.38,-.40,-.12], frame: 4.75, width: 4.8 },
  switchboard: { build: switchboard, rotation: [.44,-.36,.07], frame: 4.1, width: 4.55 },
};
