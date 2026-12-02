/* =========================================================
   True 3D Crystal Language Spheres (Three.js WebGL),
   Showcase Switcher & Interactive Capabilities Explorer
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================
  // 1. TRUE 3D CRYSTAL SPHERES WITH 3D LANGUAGE EMBLEMS INSIDE
  // =========================================================
  const stageContainer = document.getElementById('orb-stage-container');
  const tooltipEl = document.getElementById('orb-tooltip');
  const tooltipTextEl = document.getElementById('orb-tooltip-text');
  const tooltipDotEl = tooltipEl ? tooltipEl.querySelector('.orb-tooltip-dot') : null;

  function init3DLanguageOrbs() {
    if (!stageContainer || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040406, 0.022);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    stageContainer.appendChild(renderer.domElement);

    // Procedural Studio Environment Map for Realistic Glass Reflections & Refraction
    function createStudioEnvMap() {
      const envCanvas = document.createElement('canvas');
      envCanvas.width = 512;
      envCanvas.height = 256;
      const ectx = envCanvas.getContext('2d');

      const bgGrad = ectx.createLinearGradient(0, 0, 0, 256);
      bgGrad.addColorStop(0, '#1e293b');
      bgGrad.addColorStop(0.5, '#090b10');
      bgGrad.addColorStop(1, '#020204');
      ectx.fillStyle = bgGrad;
      ectx.fillRect(0, 0, 512, 256);

      // Soft studio softbox highlights for crisp glass reflections
      const softboxes = [
        { x: 110, y: 55, r: 65, c: 'rgba(255, 255, 255, 0.95)' },
        { x: 390, y: 70, r: 55, c: 'rgba(186, 230, 253, 0.85)' },
        { x: 260, y: 35, r: 40, c: 'rgba(233, 213, 255, 0.7)' },
        { x: 90, y: 200, r: 50, c: 'rgba(56, 189, 248, 0.45)' },
        { x: 420, y: 195, r: 60, c: 'rgba(251, 191, 36, 0.4)' }
      ];
      softboxes.forEach((sb) => {
        const g = ectx.createRadialGradient(sb.x, sb.y, 2, sb.x, sb.y, sb.r);
        g.addColorStop(0, sb.c);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ectx.fillStyle = g;
        ectx.fillRect(sb.x - sb.r, sb.y - sb.r, sb.r * 2, sb.r * 2);
      });

      const tex = new THREE.CanvasTexture(envCanvas);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const envMap = createStudioEnvMap();
    scene.environment = envMap;

    // Scene Studio Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(-8, 12, 14);
    scene.add(keyLight);

    const rimBlue = new THREE.PointLight(0x38bdf8, 18, 45);
    rimBlue.position.set(-10, 5, 6);
    scene.add(rimBlue);

    const rimPurple = new THREE.PointLight(0xc084fc, 16, 45);
    rimPurple.position.set(10, -4, 6);
    scene.add(rimPurple);

    const rimWarm = new THREE.PointLight(0xfbbf24, 14, 45);
    rimWarm.position.set(8, 8, 5);
    scene.add(rimWarm);

    // ===== Helper Builders for True 3D Extruded Language Geometry =====
    const extrudeSettings = {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.045,
      curveSegments: 24
    };

    function buildCGeometry(radius = 0.54, thickness = 0.17) {
      const shape = new THREE.Shape();
      const startA = Math.PI * 0.24;
      const endA = Math.PI * 1.76;
      shape.absarc(0, 0, radius, startA, endA, false);
      shape.absarc(0, 0, radius - thickness, endA, startA, true);
      shape.closePath();
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.center();
      return geom;
    }

    function buildPlusGeometry(size = 0.34, bar = 0.11) {
      const h = size / 2;
      const b = bar / 2;
      const s = new THREE.Shape();
      s.moveTo(-b, h);
      s.lineTo(b, h);
      s.lineTo(b, b);
      s.lineTo(h, b);
      s.lineTo(h, -b);
      s.lineTo(b, -b);
      s.lineTo(b, -h);
      s.lineTo(-b, -h);
      s.lineTo(-b, -b);
      s.lineTo(-h, -b);
      s.lineTo(-h, b);
      s.lineTo(-b, b);
      s.closePath();
      const geom = new THREE.ExtrudeGeometry(s, {
        ...extrudeSettings,
        depth: 0.18
      });
      geom.center();
      return geom;
    }

    function buildJGeometry() {
      const s = new THREE.Shape();
      s.moveTo(0.06, 0.46);
      s.lineTo(0.24, 0.46);
      s.lineTo(0.24, -0.14);
      s.absarc(0.0, -0.14, 0.24, 0, Math.PI, true);
      s.lineTo(-0.07, -0.14);
      s.absarc(0.0, -0.14, 0.07, Math.PI, 0, false);
      s.lineTo(0.06, 0.46);
      s.closePath();
      const geom = new THREE.ExtrudeGeometry(s, { ...extrudeSettings, depth: 0.18 });
      geom.center();
      return geom;
    }

    function buildSGeometry() {
      const s = new THREE.Shape();
      s.moveTo(0.22, 0.34);
      s.lineTo(0.08, 0.44);
      s.lineTo(-0.14, 0.44);
      s.lineTo(-0.24, 0.28);
      s.lineTo(-0.24, 0.1);
      s.lineTo(0.08, -0.04);
      s.lineTo(0.08, -0.26);
      s.lineTo(-0.12, -0.26);
      s.lineTo(-0.24, -0.16);
      s.lineTo(-0.26, -0.34);
      s.lineTo(-0.08, -0.44);
      s.lineTo(0.14, -0.44);
      s.lineTo(0.25, -0.28);
      s.lineTo(0.25, -0.06);
      s.lineTo(-0.07, 0.08);
      s.lineTo(-0.07, 0.26);
      s.lineTo(0.12, 0.26);
      s.closePath();
      const geom = new THREE.ExtrudeGeometry(s, { ...extrudeSettings, depth: 0.18 });
      geom.center();
      return geom;
    }

    function buildBracketGeometry() {
      const s = new THREE.Shape();
      s.moveTo(0.18, 0.44);
      s.lineTo(-0.22, 0.0);
      s.lineTo(0.18, -0.44);
      s.lineTo(0.29, -0.33);
      s.lineTo(-0.01, 0.0);
      s.lineTo(0.29, 0.33);
      s.closePath();
      const geom = new THREE.ExtrudeGeometry(s, { ...extrudeSettings, depth: 0.16 });
      geom.center();
      return geom;
    }

    // Create a miniature sculpted terrain island / horizon hemisphere for inside the orb
    function createMiniatureTerrain(topColor, bottomColor, glowColor) {
      const group = new THREE.Group();
      const domeGeo = new THREE.SphereGeometry(0.92, 32, 24, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44);
      // Displace vertices slightly for organic hills
      const pos = domeGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const hill = Math.sin(vx * 5.0) * Math.cos(vz * 5.0) * 0.06;
        pos.setY(i, vy + hill);
      }
      domeGeo.computeVertexNormals();

      const domeMat = new THREE.MeshStandardMaterial({
        color: topColor,
        emissive: bottomColor,
        emissiveIntensity: 0.45,
        roughness: 0.55,
        metalness: 0.15,
        side: THREE.DoubleSide
      });
      const domeMesh = new THREE.Mesh(domeGeo, domeMat);
      group.add(domeMesh);

      // Subtle glowing horizon ring inside the orb
      const ringGeo = new THREE.RingGeometry(0.68, 0.88, 36);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: glowColor,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = -0.22;
      group.add(ring);

      return group;
    }

    // Build a complete 3D Crystal Orb with its 3D Language/Tech Sculpture Inside
    function createCrystalLanguageOrb(cfg) {
      const rootGroup = new THREE.Group();
      rootGroup.position.set(cfg.x, cfg.y, cfg.z);
      rootGroup.userData = {
        label: cfg.label,
        capKey: cfg.capKey,
        dotColor: cfg.dotColor,
        baseX: cfg.x,
        baseY: cfg.y,
        baseZ: cfg.z,
        phase: cfg.phase,
        speed: cfg.speed,
        radius: cfg.radius
      };

      // 1. Inner Core Group (rotates smoothly inside the glass sphere)
      const innerGroup = new THREE.Group();
      rootGroup.add(innerGroup);

      // Inner colored atmospheric glow sphere
      const atmoGeo = new THREE.SphereGeometry(cfg.radius * 0.91, 32, 32);
      const atmoMat = new THREE.MeshBasicMaterial({
        color: cfg.innerBg,
        transparent: true,
        opacity: 0.38,
        side: THREE.BackSide
      });
      innerGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

      // Miniature world/terrain inside the lower half of the crystal orb
      const terrain = createMiniatureTerrain(cfg.terrainTop, cfg.terrainBottom, cfg.accentHex);
      terrain.scale.setScalar(cfg.radius * 0.95);
      innerGroup.add(terrain);

      // Dedicated internal point light to illuminate the 3D emblem inside
      const innerLight = new THREE.PointLight(cfg.accentHex, 4.5, cfg.radius * 4);
      innerLight.position.set(0.3, 0.5, 0.6);
      innerGroup.add(innerLight);

      // 2. Build the Specific 3D Language Emblem inside the orb
      const emblemGroup = new THREE.Group();
      emblemGroup.position.y = 0.08 * cfg.radius;
      const metalMat = new THREE.MeshStandardMaterial({
        color: cfg.emblemColor,
        emissive: cfg.emblemEmissive,
        emissiveIntensity: 0.38,
        metalness: 0.72,
        roughness: 0.18
      });

      if (cfg.type === 'c') {
        const cMesh = new THREE.Mesh(buildCGeometry(0.52, 0.17), metalMat);
        emblemGroup.add(cMesh);

        // Orbiting electron ring
        const orbitRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.68, 0.018, 12, 48),
          new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.6 })
        );
        orbitRing.rotation.set(1.1, 0.4, 0);
        emblemGroup.add(orbitRing);
      } else if (cfg.type === 'cpp') {
        const cMesh = new THREE.Mesh(buildCGeometry(0.42, 0.14), metalMat);
        cMesh.position.x = -0.26;
        emblemGroup.add(cMesh);

        const plusMat = new THREE.MeshStandardMaterial({
          color: 0xe0e7ff,
          emissive: 0x818cf8,
          emissiveIntensity: 0.55,
          metalness: 0.8,
          roughness: 0.15
        });
        const p1 = new THREE.Mesh(buildPlusGeometry(0.28, 0.09), plusMat);
        p1.position.set(0.22, 0.04, 0.04);
        const p2 = new THREE.Mesh(buildPlusGeometry(0.28, 0.09), plusMat);
        p2.position.set(0.54, 0.04, 0.04);
        emblemGroup.add(p1, p2);
      } else if (cfg.type === 'python') {
        // Dual interlocking 3D serpentine torus-knot curves in Emerald & Gold
        const knot1 = new THREE.Mesh(
          new THREE.TorusKnotGeometry(0.32, 0.095, 72, 16, 2, 3),
          new THREE.MeshStandardMaterial({
            color: 0x34d399,
            emissive: 0x059669,
            emissiveIntensity: 0.45,
            metalness: 0.5,
            roughness: 0.2
          })
        );
        emblemGroup.add(knot1);
      } else if (cfg.type === 'java') {
        // 3D Sculpted Cup & Glowing Amber Rings
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.22, 0.42, 24),
          metalMat
        );
        cup.position.y = -0.06;
        const handle = new THREE.Mesh(
          new THREE.TorusGeometry(0.14, 0.035, 12, 24, Math.PI),
          metalMat
        );
        handle.rotation.z = -Math.PI / 2;
        handle.position.set(0.3, -0.05, 0);
        const steam = new THREE.Mesh(
          new THREE.TorusKnotGeometry(0.14, 0.025, 48, 8, 1, 2),
          new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.7 })
        );
        steam.position.y = 0.34;
        emblemGroup.add(cup, handle, steam);
      } else if (cfg.type === 'js') {
        const jMesh = new THREE.Mesh(buildJGeometry(), metalMat);
        jMesh.position.x = -0.18;
        const sMesh = new THREE.Mesh(buildSGeometry(), metalMat);
        sMesh.position.x = 0.22;
        emblemGroup.add(jMesh, sMesh);
      } else if (cfg.type === 'cloud') {
        // 3D Sculpted Volumetric Cloud
        const cloudMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.3,
          roughness: 0.25,
          metalness: 0.1
        });
        const puffs = [
          [0, 0.05, 0, 0.28],
          [-0.24, -0.04, 0.04, 0.21],
          [0.25, -0.03, -0.02, 0.22],
          [0.1, 0.16, 0.05, 0.2]
        ];
        puffs.forEach(([px, py, pz, pr]) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(pr, 20, 20), cloudMat);
          m.position.set(px, py, pz);
          emblemGroup.add(m);
        });
      } else if (cfg.type === 'iot') {
        // 3D Microcontroller Chip + Gold Pins + Signal Ring
        const board = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 0.08, 0.48),
          new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.3, metalness: 0.4 })
        );
        board.rotation.x = 0.48;
        const chip = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.1, 0.28),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2, metalness: 0.85 })
        );
        chip.position.set(0, 0.06, 0);
        chip.rotation.x = 0.48;
        const wave = new THREE.Mesh(
          new THREE.TorusGeometry(0.46, 0.018, 10, 36),
          new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x14b8a6, emissiveIntensity: 0.8 })
        );
        wave.position.y = 0.22;
        wave.rotation.x = Math.PI / 2.4;
        emblemGroup.add(board, chip, wave);
      } else if (cfg.type === 'web') {
        // 3D Code Brackets < >
        const leftB = new THREE.Mesh(buildBracketGeometry(), metalMat);
        leftB.position.x = -0.24;
        const rightB = new THREE.Mesh(buildBracketGeometry(), metalMat);
        rightB.rotation.y = Math.PI;
        rightB.position.x = 0.24;
        emblemGroup.add(leftB, rightB);
      }

      emblemGroup.scale.setScalar(cfg.radius * 0.92);
      innerGroup.add(emblemGroup);
      rootGroup.userData.emblemGroup = emblemGroup;

      // 3. Outer Optical Crystal Glass Sphere (Physical Transmission + Clearcoat)
      const glassGeo = new THREE.SphereGeometry(cfg.radius, 48, 48);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 0.93,
        opacity: 1,
        transparent: true,
        roughness: cfg.bokeh ? 0.38 : 0.05,
        metalness: 0.0,
        ior: 1.46,
        thickness: cfg.radius * 1.9,
        specularIntensity: 1.0,
        specularColor: 0xffffff,
        clearcoat: 1.0,
        clearcoatRoughness: cfg.bokeh ? 0.35 : 0.04,
        envMapIntensity: 1.9,
        attenuationColor: new THREE.Color(cfg.accentHex),
        attenuationDistance: cfg.radius * 2.4
      });

      const glassSphere = new THREE.Mesh(glassGeo, glassMat);
      glassSphere.userData.parentOrb = rootGroup;
      rootGroup.add(glassSphere);

      return { rootGroup, glassSphere };
    }

    // Placement around the hero text so center typography stays 100% clear & readable
    const isMobile = window.innerWidth < 768;
    const spreadX = isMobile ? 0.56 : 1.0;
    const spreadY = isMobile ? 0.88 : 1.0;

    const orbSpecs = [
      {
        type: 'c',
        label: 'C · Low-Level Systems & Memory',
        capKey: 'systems',
        dotColor: '#38bdf8',
        x: -5.3 * spreadX,
        y: 2.85 * spreadY,
        z: 0.8,
        radius: isMobile ? 0.92 : 1.32,
        phase: 0.2,
        speed: 0.9,
        innerBg: 0x0284c7,
        terrainTop: 0x0369a1,
        terrainBottom: 0x0c4a6e,
        accentHex: 0x38bdf8,
        emblemColor: 0xe0f2fe,
        emblemEmissive: 0x0284c7,
        bokeh: false
      },
      {
        type: 'cpp',
        label: 'C++ · Performance & Embedded',
        capKey: 'systems',
        dotColor: '#a78bfa',
        x: -5.7 * spreadX,
        y: -2.65 * spreadY,
        z: 1.4,
        radius: isMobile ? 1.02 : 1.48,
        phase: 1.7,
        speed: 0.78,
        innerBg: 0x6d28d9,
        terrainTop: 0x4c1d95,
        terrainBottom: 0x2e1065,
        accentHex: 0xc084fc,
        emblemColor: 0xf3e8ff,
        emblemEmissive: 0x7c3aed,
        bokeh: false
      },
      {
        type: 'java',
        label: 'Java · Object-Oriented Architecture',
        capKey: 'systems',
        dotColor: '#fbbf24',
        x: 5.2 * spreadX,
        y: 2.95 * spreadY,
        z: 0.9,
        radius: isMobile ? 0.88 : 1.24,
        phase: 2.8,
        speed: 0.85,
        innerBg: 0xd97706,
        terrainTop: 0xb45309,
        terrainBottom: 0x78350f,
        accentHex: 0xfbbf24,
        emblemColor: 0xfef3c7,
        emblemEmissive: 0xd97706,
        bokeh: false
      },
      {
        type: 'python',
        label: 'Python · AI, Scripting & Data',
        capKey: 'systems',
        dotColor: '#34d399',
        x: -8.1 * spreadX,
        y: 0.15 * spreadY,
        z: -1.4,
        radius: isMobile ? 0.78 : 1.12,
        phase: 4.1,
        speed: 0.72,
        innerBg: 0x059669,
        terrainTop: 0x10b981,
        terrainBottom: 0x064e3b,
        accentHex: 0x34d399,
        emblemColor: 0xd1fae5,
        emblemEmissive: 0x059669,
        bokeh: false
      },
      {
        type: 'cloud',
        label: 'Cloud · AWS, GCP & Linux',
        capKey: 'cloud',
        dotColor: '#7dd3fc',
        x: 7.9 * spreadX,
        y: 0.35 * spreadY,
        z: -0.9,
        radius: isMobile ? 0.85 : 1.26,
        phase: 3.4,
        speed: 0.8,
        innerBg: 0x0ea5e9,
        terrainTop: 0x38bdf8,
        terrainBottom: 0x1e3a8a,
        accentHex: 0x7dd3fc,
        emblemColor: 0xffffff,
        emblemEmissive: 0x0284c7,
        bokeh: false
      },
      {
        type: 'iot',
        label: 'Arduino & IoT · Connected Hardware',
        capKey: 'iot',
        dotColor: '#2dd4bf',
        x: 5.9 * spreadX,
        y: -2.55 * spreadY,
        z: 1.1,
        radius: isMobile ? 0.94 : 1.36,
        phase: 5.1,
        speed: 0.82,
        innerBg: 0x0d9488,
        terrainTop: 0x14b8a6,
        terrainBottom: 0x115e59,
        accentHex: 0x5eead4,
        emblemColor: 0xccfbf1,
        emblemEmissive: 0x0f766e,
        bokeh: false
      },
      {
        type: 'js',
        label: 'JavaScript · Interactive Web Apps',
        capKey: 'cloud',
        dotColor: '#fde047',
        x: 1.4 * spreadX,
        y: 4.15 * spreadY,
        z: -3.2,
        radius: isMobile ? 0.56 : 0.78,
        phase: 1.1,
        speed: 0.95,
        innerBg: 0xca8a04,
        terrainTop: 0xeab308,
        terrainBottom: 0x713f12,
        accentHex: 0xfde047,
        emblemColor: 0xfef9c3,
        emblemEmissive: 0xca8a04,
        bokeh: false
      },
      {
        type: 'web',
        label: 'HTML / CSS · Modern Interfaces',
        capKey: 'cloud',
        dotColor: '#f472b6',
        x: -1.8 * spreadX,
        y: -4.25 * spreadY,
        z: -2.8,
        radius: isMobile ? 0.58 : 0.82,
        phase: 2.3,
        speed: 0.88,
        innerBg: 0xdb2777,
        terrainTop: 0xec4899,
        terrainBottom: 0x831843,
        accentHex: 0xf472b6,
        emblemColor: 0xfce7f3,
        emblemEmissive: 0xdb2777,
        bokeh: false
      },
      // Foreground & distant soft-focus bokeh glass spheres (for cinematic depth-of-field)
      {
        type: 'c',
        label: 'C · Core Systems',
        capKey: 'systems',
        dotColor: '#38bdf8',
        x: -8.9 * spreadX,
        y: 3.9 * spreadY,
        z: -4.5,
        radius: 0.88,
        phase: 0.8,
        speed: 0.5,
        innerBg: 0x1d4ed8,
        terrainTop: 0x2563eb,
        terrainBottom: 0x1e3a8a,
        accentHex: 0x60a5fa,
        emblemColor: 0xdbeafe,
        emblemEmissive: 0x1d4ed8,
        bokeh: true
      },
      {
        type: 'java',
        label: 'Cloud & Systems',
        capKey: 'cloud',
        dotColor: '#fb923c',
        x: 8.8 * spreadX,
        y: 3.7 * spreadY,
        z: -4.2,
        radius: 0.96,
        phase: 3.9,
        speed: 0.55,
        innerBg: 0xea580c,
        terrainTop: 0xf97316,
        terrainBottom: 0x7c2d12,
        accentHex: 0xfb923c,
        emblemColor: 0xffedd5,
        emblemEmissive: 0xea580c,
        bokeh: true
      }
    ];

    const orbObjects = [];
    const interactiveMeshes = [];

    orbSpecs.forEach((spec) => {
      const { rootGroup, glassSphere } = createCrystalLanguageOrb(spec);
      scene.add(rootGroup);
      orbObjects.push(rootGroup);
      if (!spec.bokeh) {
        interactiveMeshes.push(glassSphere);
      }
    });

    // Pointer & Raycaster Interaction
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    let targetCamX = 0;
    let targetCamY = 0;
    let hoveredOrb = null;

    window.addEventListener(
      'mousemove',
      (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        pointerNDC.set(nx, ny);
        targetCamX = nx * 1.1;
        targetCamY = ny * 0.75;

        if (tooltipEl) {
          tooltipEl.style.left = `${e.clientX}px`;
          tooltipEl.style.top = `${e.clientY}px`;
        }
      },
      { passive: true }
    );

    window.addEventListener('click', (e) => {
      // Only trigger orb navigation if clicking empty hero space (not buttons/links)
      if (e.target.closest('a, button, input, .showcase-frame, .bento-card')) return;
      if (hoveredOrb && window.scrollY < window.innerHeight * 0.75) {
        const capKey = hoveredOrb.userData.capKey;
        const capSection = document.getElementById('capabilities');
        if (capSection) {
          capSection.scrollIntoView({ behavior: 'smooth' });
          const matchingTab = document.querySelector(`[data-cap="${capKey}"]`);
          if (matchingTab) matchingTab.click();
        }
      }
    });

    window.addEventListener(
      'resize',
      () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      },
      { passive: true }
    );

    const clock = new THREE.Clock();

    function animate3D() {
      requestAnimationFrame(animate3D);
      const t = clock.getElapsedTime();
      const scrollOffset = Math.min(window.scrollY * 0.011, 14);

      // Smooth camera parallax
      camera.position.x += (targetCamX - camera.position.x) * 0.045;
      camera.position.y += (targetCamY - scrollOffset - camera.position.y) * 0.06;
      camera.lookAt(0, -scrollOffset * 0.85, 0);

      // Raycast hover check when near hero section
      if (window.scrollY < window.innerHeight * 0.8) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        const hitOrb = hits.length > 0 ? hits[0].object.userData.parentOrb : null;

        if (hitOrb !== hoveredOrb) {
          hoveredOrb = hitOrb;
          if (hoveredOrb && tooltipEl && tooltipTextEl) {
            tooltipTextEl.textContent = hoveredOrb.userData.label;
            if (tooltipDotEl) tooltipDotEl.style.background = hoveredOrb.userData.dotColor;
            tooltipEl.classList.add('visible');
            document.body.style.cursor = 'pointer';
          } else if (tooltipEl) {
            tooltipEl.classList.remove('visible');
            document.body.style.cursor = '';
          }
        }
      } else if (hoveredOrb) {
        hoveredOrb = null;
        if (tooltipEl) tooltipEl.classList.remove('visible');
        document.body.style.cursor = '';
      }

      // Animate floating & internal 3D emblem rotation
      for (let i = 0; i < orbObjects.length; i++) {
        const orb = orbObjects[i];
        const d = orb.userData;
        const floatY = prefersReducedMotion ? 0 : Math.sin(t * d.speed + d.phase) * 0.34;
        const floatX = prefersReducedMotion ? 0 : Math.cos(t * d.speed * 0.8 + d.phase) * 0.22;

        orb.position.x = d.baseX + floatX;
        orb.position.y = d.baseY + floatY;

        const targetScale = orb === hoveredOrb ? 1.12 : 1.0;
        orb.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

        if (d.emblemGroup && !prefersReducedMotion) {
          d.emblemGroup.rotation.y = Math.sin(t * 0.85 + d.phase) * 0.55;
          d.emblemGroup.rotation.x = Math.cos(t * 0.65 + d.phase) * 0.16;
        }
      }

      renderer.render(scene, camera);
    }

    animate3D();
  }

  init3DLanguageOrbs();

  // =========================================================
  // 2. INTERACTIVE SHOWCASE STAGE SWITCHER
  // =========================================================
  const stageModes = ['terminal', 'profile', 'hirewise'];
  const stageTitles = {
    terminal: 'Interactive Portfolio Stage — Systems, Cloud & IoT',
    profile: 'Developer Profile — Rajarata University of Sri Lanka',
    hirewise: 'Featured Build — HireWise AI Recruitment Platform'
  };
  let currentStageIdx = 0;

  const stageBtns = document.querySelectorAll('[data-stage-mode]');
  const stageTitleEl = document.getElementById('stage-title');
  const stageCounterEl = document.getElementById('stage-counter');
  const stageFillEl = document.getElementById('stage-progress-fill');
  const cycleBtn = document.getElementById('stage-cycle-btn');
  const progressTrack = document.getElementById('stage-progress-track');

  function setStageMode(mode) {
    const idx = stageModes.indexOf(mode);
    if (idx === -1) return;
    currentStageIdx = idx;

    stageBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.stageMode === mode);
    });

    stageModes.forEach((m) => {
      const pane = document.getElementById(`pane-${m}`);
      if (pane) pane.classList.toggle('active', m === mode);
    });

    if (stageTitleEl) stageTitleEl.textContent = stageTitles[mode];
    if (stageCounterEl) stageCounterEl.textContent = `0${idx + 1} / 0${stageModes.length}`;
    if (stageFillEl) stageFillEl.style.width = `${((idx + 1) / stageModes.length) * 100}%`;
  }

  stageBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStageMode(btn.dataset.stageMode));
  });

  if (cycleBtn) {
    cycleBtn.addEventListener('click', () => {
      const next = stageModes[(currentStageIdx + 1) % stageModes.length];
      setStageMode(next);
    });
  }

  if (progressTrack) {
    progressTrack.addEventListener('click', (e) => {
      const rect = progressTrack.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      const idx = Math.min(stageModes.length - 1, Math.max(0, Math.floor(ratio * stageModes.length)));
      setStageMode(stageModes[idx]);
    });
  }

  // =========================================================
  // 3. SPLIT CAPABILITIES EXPLORER TABS
  // =========================================================
  const capData = {
    systems: {
      badge: 'SYSTEMS & CORE LANGUAGES',
      chips: ['C', 'C++', 'Java', 'Python', 'Linux', 'Git & GitHub'],
      prompt: 'g++ -std=c++20 -O3 ./telemetry_engine.cpp -o engine && ./engine'
    },
    cloud: {
      badge: 'CLOUD & WEB ARCHITECTURE',
      chips: ['AWS', 'GCP', 'HTML / CSS / JS', 'MongoDB', 'Linux', 'REST APIs'],
      prompt: 'deploy --provider aws,gcp --service hirewise-api --status healthy'
    },
    iot: {
      badge: 'EMBEDDED & IOT HARDWARE',
      chips: ['Arduino', 'C / C++', 'ESP32 / Sensors', 'MQTT / Serial', 'Cloud Telemetry'],
      prompt: 'iot-bridge --board arduino-uno --stream sensor_nodes -> cloud_db'
    }
  };

  const capTabs = document.querySelectorAll('[data-cap]');
  const capBadgeEl = document.getElementById('cap-badge');
  const capChipsEl = document.getElementById('cap-chips');
  const capPromptEl = document.getElementById('cap-prompt-text');

  capTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.cap;
      const item = capData[key];
      if (!item) return;

      capTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      if (capBadgeEl) capBadgeEl.textContent = item.badge;
      if (capPromptEl) capPromptEl.textContent = item.prompt;
      if (capChipsEl) {
        capChipsEl.innerHTML = item.chips
          .map((chip) => `<span class="tech-chip">${chip}</span>`)
          .join('');
      }
    });
  });

  // =========================================================
  // 4. STICKY HEADER & SCROLL SPY
  // =========================================================
  const header = document.getElementById('top-nav');
  const navLinks = document.querySelectorAll('[data-nav]');
  const navSections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateNavOnScroll() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }
    let activeIdx = 0;
    navSections.forEach((sec, idx) => {
      if (sec.getBoundingClientRect().top <= 160) {
        activeIdx = idx;
      }
    });
    navLinks.forEach((link, idx) => {
      link.classList.toggle('active', idx === activeIdx);
    });
  }

  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinksContainer = document.querySelector('.nav-links');
  if (mobileBtn && navLinksContainer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================
  // 5. INTERSECTION OBSERVER REVEAL
  // =========================================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
});
