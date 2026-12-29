"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroBuilding3DCanvasProps {
  /** Ref containing normalized scroll progress [0..1] */
  progressRef: React.MutableRefObject<number>;
  className?: string;
}

/**
 * Pure scroll-driven Three.js 3D/4D architectural building that starts assembled
 * behind the hero photograph and smoothly orbits, slides open its glass curtain wall,
 * separates floors vertically (exploded architectural reveal), and activates
 * building subsystems + data conduits as the user scrolls.
 */
export function HeroBuilding3DCanvas({
  progressRef,
  className,
}: HeroBuilding3DCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 1280, host.clientHeight || 720);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      (host.clientWidth || 1280) / (host.clientHeight || 720),
      0.1,
      120
    );

    // Architectural Studio Lighting
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x050e1d, 1.4));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(12, 18, 14);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x22d3ee, 1.35);
    rimCyan.position.set(-12, 10, -10);
    scene.add(rimCyan);

    const warmAccent = new THREE.PointLight(0x38bdf8, 2.4, 24);
    warmAccent.position.set(0, 4.5, 5.5);
    scene.add(warmAccent);

    const root = new THREE.Group();
    scene.add(root);

    // Architectural circular radar ground plane + crisp blueprint grid
    const grid = new THREE.GridHelper(18, 24, 0x1e4d8c, 0x0d2240);
    grid.position.y = -0.05;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.45;
    root.add(grid);

    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(4.65, 4.72, 96),
      outerRingMat
    );
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = -0.02;
    root.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(2.9, 2.95, 72),
      new THREE.MeshBasicMaterial({
        color: 0x0066ff,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
      })
    );
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.0;
    root.add(innerRing);

    // Building dimensional constants
    const W = 3.8;
    const D = 2.6;
    const floors = 5;
    const baseFloorStep = 0.88;

    // Store exploded floor groups so scroll cleanly lifts & separates each level
    const floorGroups: { group: THREE.Group; baseY: number; levelIndex: number }[] = [];
    const lightingMats: THREE.MeshStandardMaterial[] = [];
    const sensorMeshes: THREE.Mesh[] = [];
    const fans: THREE.Mesh[] = [];

    for (let i = 0; i < floors; i++) {
      const fg = new THREE.Group();
      const baseY = 0.25 + i * baseFloorStep;
      fg.position.y = baseY;
      root.add(fg);

      // Structural floor slab
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(W, 0.1, D),
        new THREE.MeshStandardMaterial({
          color: 0x0f274a,
          metalness: 0.45,
          roughness: 0.5,
          transparent: true,
          opacity: 0.94,
        })
      );
      fg.add(slab);

      // Razor-sharp cyan floor edge frame
      const slabEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.02, 0.11, D + 0.02)),
        new THREE.LineBasicMaterial({
          color: i === floors - 1 ? 0x22d3ee : 0x3b82f6,
          transparent: true,
          opacity: 0.58,
        })
      );
      fg.add(slabEdge);

      // Interior architectural core block (subtle frosted block per floor)
      const coreBlock = new THREE.Mesh(
        new THREE.BoxGeometry(W * 0.42, 0.52, D * 0.46),
        new THREE.MeshStandardMaterial({
          color: 0x163561,
          metalness: 0.3,
          roughness: 0.6,
          transparent: true,
          opacity: 0.58,
        })
      );
      coreBlock.position.set(0, 0.32, -0.1);
      fg.add(coreBlock);

      // Architectural linear LED lighting strips inside every floor
      for (const zOff of [-0.78, 0.78]) {
        const lMat = new THREE.MeshStandardMaterial({
          color: 0xfef3c7,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.35,
          roughness: 0.2,
        });
        lightingMats.push(lMat);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.045, 0.09), lMat);
        strip.position.set(0, 0.56, zOff);
        fg.add(strip);
      }

      // Environmental IoT sensor pods per floor (glowing cyan/emerald nodes)
      const sensorCoords: [number, number][] = [
        [-1.35, 0.85],
        [1.35, -0.82],
      ];
      sensorCoords.forEach(([sx, sz]) => {
        const sMat = new THREE.MeshStandardMaterial({
          color: 0x5eead4,
          emissive: 0x2dd4bf,
          emissiveIntensity: 0.9,
          roughness: 0.2,
        });
        const pod = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 14), sMat);
        pod.position.set(sx, 0.26, sz);
        sensorMeshes.push(pod);
        fg.add(pod);
      });

      // Security entrance canopy on ground floor
      if (i === 0) {
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(1.7, 0.08, 0.95),
          new THREE.MeshStandardMaterial({
            color: 0x1d4ed8,
            emissive: 0x0066ff,
            emissiveIntensity: 0.55,
            metalness: 0.5,
            roughness: 0.3,
          })
        );
        canopy.position.set(0, 0.5, 1.72);
        fg.add(canopy);
      }

      floorGroups.push({ group: fg, baseY, levelIndex: i });
    }

    // Rooftop Mechanical & IoT Crown Group (lifts highest during exploded view)
    const roofGroup = new THREE.Group();
    const roofBaseY = 0.25 + floors * baseFloorStep;
    roofGroup.position.y = roofBaseY;
    root.add(roofGroup);

    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(W + 0.04, 0.14, D + 0.04),
      new THREE.MeshStandardMaterial({
        color: 0x0c2142,
        metalness: 0.5,
        roughness: 0.45,
      })
    );
    roofGroup.add(roofDeck);

    // Rooftop HVAC chiller units + spinning blades
    for (const [ux, uz] of [
      [-0.85, -0.1],
      [0.25, 0.35],
    ]) {
      const unit = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.52, 0.85),
        new THREE.MeshStandardMaterial({
          color: 0x1d4c7a,
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.4,
          metalness: 0.55,
          roughness: 0.3,
        })
      );
      unit.position.set(ux, 0.33, uz);
      roofGroup.add(unit);

      const fan = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.04, 0.09),
        new THREE.MeshStandardMaterial({
          color: 0xbae6fd,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.9,
        })
      );
      fan.position.set(ux, 0.62, uz);
      fans.push(fan);
      roofGroup.add(fan);
    }

    // Rooftop IoT Gateway Antenna Mast + Expanding RF Wave
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.08, 1.45, 12),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.9,
      })
    );
    mast.position.set(1.25, 0.8, -0.55);
    roofGroup.add(mast);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
    );
    beacon.position.set(1.25, 1.54, -0.55);
    roofGroup.add(beacon);

    const rfRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    const rfRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.32, 32), rfRingMat);
    rfRing.rotation.x = -Math.PI / 2;
    rfRing.position.set(1.25, 1.54, -0.55);
    roofGroup.add(rfRing);

    // 4 Sliding Glass Curtain-Wall Facade Panels (open outward in 3D/4D!)
    const totalH = floors * baseFloorStep + 0.1;
    const facadeMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.16,
      roughness: 0.12,
      metalness: 0.65,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const facadeEdgeMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.55,
    });

    interface FacadePanel {
      group: THREE.Group;
      normal: THREE.Vector3;
    }
    const facadePanels: FacadePanel[] = [];

    const panelSpecs: { w: number; h: number; pos: [number, number, number]; rotY: number; normal: [number, number, number] }[] = [
      { w: W, h: totalH, pos: [0, 0.25 + totalH / 2, D / 2], rotY: 0, normal: [0, 0, 1] },
      { w: W, h: totalH, pos: [0, 0.25 + totalH / 2, -D / 2], rotY: Math.PI, normal: [0, 0, -1] },
      { w: D, h: totalH, pos: [W / 2, 0.25 + totalH / 2, 0], rotY: Math.PI / 2, normal: [1, 0, 0] },
      { w: D, h: totalH, pos: [-W / 2, 0.25 + totalH / 2, 0], rotY: -Math.PI / 2, normal: [-1, 0, 0] },
    ];

    panelSpecs.forEach((spec) => {
      const pg = new THREE.Group();
      pg.position.set(...spec.pos);
      pg.rotation.y = spec.rotY;

      const pane = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.h), facadeMat);
      pg.add(pane);

      const border = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.PlaneGeometry(spec.w, spec.h)),
        facadeEdgeMat
      );
      pg.add(border);

      root.add(pg);
      facadePanels.push({ group: pg, normal: new THREE.Vector3(...spec.normal) });
    });

    // Vertical Exposed Energy & Water Core Risers (glow brighter when exploded!)
    const energyRiserMat = new THREE.MeshStandardMaterial({
      color: 0x0066ff,
      emissive: 0x0066ff,
      emissiveIntensity: 0.7,
      roughness: 0.25,
    });
    const energyRiser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, totalH, 16),
      energyRiserMat
    );
    energyRiser.position.set(-1.35, 0.25 + totalH / 2, -0.75);
    root.add(energyRiser);

    const waterRiserMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.7,
      roughness: 0.25,
    });
    const waterRiser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, totalH, 16),
      waterRiserMat
    );
    waterRiser.position.set(1.35, 0.25 + totalH / 2, -0.75);
    root.add(waterRiser);

    // Animated Data Streams converging downward to the Bubll Platform Hub Ring
    const streamCurves: { curve: THREE.CatmullRomCurve3; packet: THREE.Mesh; offset: number }[] = [];
    const anchors: [number, number, number, number][] = [
      [-1.5, 1.8, 1.2, 0x2dd4bf],
      [1.5, 2.7, 1.1, 0x38bdf8],
      [-1.4, 3.6, -0.8, 0x0066ff],
      [1.3, 4.8, -0.5, 0x22d3ee],
    ];
    anchors.forEach(([ax, ay, az, hex], idx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ax, ay, az),
        new THREE.Vector3(ax * 1.55, ay * 0.52, az * 1.55 + 0.4),
        new THREE.Vector3(0, 0.12, 3.2),
      ]);
      const lineGeo = new THREE.TubeGeometry(curve, 28, 0.018, 6, false);
      const lineMat = new THREE.MeshBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.42,
      });
      root.add(new THREE.Mesh(lineGeo, lineMat));

      const pkt = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 12, 12),
        new THREE.MeshBasicMaterial({ color: hex })
      );
      root.add(pkt);
      streamCurves.push({ curve, packet: pkt, offset: idx * 0.25 });
    });

    // Subtle mouse parallax offset
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 300);
        const h = Math.max(entry.contentRect.height, 300);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(host);

    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3(0, 2.7, 0);
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let rafId = 0;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const p = clamp01(progressRef.current);

      // Explode smoothly from scroll 0.16 -> 0.72
      const explodeRaw = clamp01((p - 0.16) / 0.56);
      const explode = easeOutCubic(explodeRaw);

      // Mouse parallax smoothed
      smoothPointerX = THREE.MathUtils.lerp(smoothPointerX, pointerX, 0.05);
      smoothPointerY = THREE.MathUtils.lerp(smoothPointerY, pointerY, 0.05);

      // Cinematic camera sweep: low wide elevation -> dramatic 3/4 exploded orbit
      const yaw =
        0.12 +
        explode * 0.58 +
        Math.sin(elapsed * 0.22) * 0.1 * explode +
        smoothPointerX * 0.14;
      const pitch = 0.16 + explode * 0.26 - smoothPointerY * 0.06;
      const distance = 15.8 - explode * 2.5;

      const horiz = distance * Math.cos(pitch);
      camera.position.set(
        Math.sin(yaw) * horiz,
        lookTarget.y + Math.sin(pitch) * distance,
        Math.cos(yaw) * horiz
      );
      lookTarget.y = 2.4 + explode * 0.85;
      camera.lookAt(lookTarget);

      // Separate floor slabs vertically (4D exploded architectural reveal)
      const spreadPerFloor = 0.58 * explode;
      floorGroups.forEach(({ group, baseY, levelIndex }) => {
        group.position.y =
          baseY + levelIndex * spreadPerFloor + Math.sin(elapsed * 1.1 + levelIndex * 0.6) * 0.025 * explode;
      });
      roofGroup.position.y =
        roofBaseY + floors * spreadPerFloor + 0.35 * explode;

      // Slide outer glass curtain-wall panels outward & soften opacity
      facadePanels.forEach(({ group, normal }, i) => {
        const spec = panelSpecs[i];
        const pushOut = explode * 1.45;
        group.position.set(
          spec.pos[0] + normal.x * pushOut,
          spec.pos[1] + explode * 1.05,
          spec.pos[2] + normal.z * pushOut
        );
      });
      facadeMat.opacity = 0.18 - explode * 0.1;
      facadeEdgeMat.opacity = 0.45 + explode * 0.35;

      // Stretch central utility risers to bridge exploded height
      const riserScale = 1 + (floors * spreadPerFloor) / totalH;
      energyRiser.scale.y = riserScale;
      energyRiser.position.y = 0.25 + (totalH * riserScale) / 2;
      waterRiser.scale.y = riserScale;
      waterRiser.position.y = 0.25 + (totalH * riserScale) / 2;
      energyRiserMat.emissiveIntensity = 0.45 + explode * 1.4;
      waterRiserMat.emissiveIntensity = 0.45 + explode * 1.4;

      // Energise floor lighting & sensor pods as building opens
      lightingMats.forEach((mat, idx) => {
        mat.emissiveIntensity =
          0.35 + explode * 1.25 + Math.sin(elapsed * 2.1 + idx * 0.4) * 0.18 * explode;
      });
      sensorMeshes.forEach((pod, idx) => {
        pod.scale.setScalar(0.85 + explode * 0.4 + Math.sin(elapsed * 3.0 + idx) * 0.1);
      });

      // Spin HVAC fans & pulse IoT gateway RF ring
      fans.forEach((fan) => {
        fan.rotation.y += 0.08 + explode * 0.14;
      });
      const rfPhase = (elapsed * 0.55) % 1;
      rfRing.scale.setScalar(1 + rfPhase * 4.2);
      rfRingMat.opacity = (1 - rfPhase) * (0.28 + explode * 0.55);

      // Pulse outer ring & stream data packets
      outerRingMat.opacity = 0.18 + explode * 0.26;
      streamCurves.forEach((s) => {
        const t = (elapsed * (0.24 + explode * 0.28) + s.offset) % 1;
        s.curve.getPointAt(t, s.packet.position);
        s.packet.scale.setScalar(0.75 + explode * 0.6);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    };
  }, [progressRef]);

  return (
    <div
      ref={hostRef}
      className={className}
      role="img"
      aria-label="Scroll-driven 3D exploded architectural building visualisation revealing floor slabs, HVAC, lighting, environmental sensors, energy and water risers, and connected IoT gateways"
    />
  );
}
