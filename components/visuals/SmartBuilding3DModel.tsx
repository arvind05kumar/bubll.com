"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Layers,
  Play,
  Pause,
  Box,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type BuildingSystemKey =
  | "hvac"
  | "lighting"
  | "environment"
  | "security"
  | "energy"
  | "leaks"
  | "iot";

export interface System3DMeta {
  id: BuildingSystemKey;
  label: string;
  shortLabel: string;
  color: string;
  emissiveHex: number;
  anchor: [number, number, number];
  labelOffset: [number, number];
  cameraYaw: number;
  cameraPitch: number;
}

export const BUILDING_3D_SYSTEMS: System3DMeta[] = [
  {
    id: "hvac",
    label: "HVAC Systems",
    shortLabel: "HVAC",
    color: "#38BDF8",
    emissiveHex: 0x38bdf8,
    anchor: [-0.35, 5.55, -0.1],
    labelOffset: [0, -10],
    cameraYaw: 0.72,
    cameraPitch: 0.56,
  },
  {
    id: "lighting",
    label: "Lighting Systems",
    shortLabel: "Lighting",
    color: "#FBBF24",
    emissiveHex: 0xfbbf24,
    anchor: [1.55, 3.65, 1.15],
    labelOffset: [16, 0],
    cameraYaw: 0.68,
    cameraPitch: 0.34,
  },
  {
    id: "environment",
    label: "Environmental Sensors",
    shortLabel: "Env. Sensors",
    color: "#2DD4BF",
    emissiveHex: 0x2dd4bf,
    anchor: [-1.45, 3.05, 1.2],
    labelOffset: [-16, 0],
    cameraYaw: -0.58,
    cameraPitch: 0.32,
  },
  {
    id: "security",
    label: "Security Systems",
    shortLabel: "Security",
    color: "#60A5FA",
    emissiveHex: 0x60a5fa,
    anchor: [0.0, 0.95, 2.25],
    labelOffset: [0, 12],
    cameraYaw: 0.16,
    cameraPitch: 0.28,
  },
  {
    id: "energy",
    label: "Energy Meters",
    shortLabel: "Energy Meters",
    color: "#0066FF",
    emissiveHex: 0x0066ff,
    anchor: [-2.85, 1.45, -0.15],
    labelOffset: [-18, -6],
    cameraYaw: -0.85,
    cameraPitch: 0.36,
  },
  {
    id: "leaks",
    label: "Water Monitoring",
    shortLabel: "Water",
    color: "#06B6D4",
    emissiveHex: 0x06b6d4,
    anchor: [1.95, 2.1, -0.9],
    labelOffset: [16, 0],
    cameraYaw: 1.05,
    cameraPitch: 0.35,
  },
  {
    id: "iot",
    label: "Connected IoT Devices",
    shortLabel: "IoT Devices",
    color: "#22D3EE",
    emissiveHex: 0x22d3ee,
    anchor: [1.15, 6.25, -0.55],
    labelOffset: [14, -10],
    cameraYaw: 0.54,
    cameraPitch: 0.5,
  },
];

// Map extended 11-discipline IDs onto our 7 core 3D modules
export function mapDisciplineTo3DSystem(disciplineId: string): BuildingSystemKey {
  switch (disciplineId) {
    case "hvac":
      return "hvac";
    case "lighting":
      return "lighting";
    case "environment":
    case "iaq":
    case "weather":
      return "environment";
    case "security":
    case "fire":
      return "security";
    case "energy":
      return "energy";
    case "leaks":
      return "leaks";
    case "iot":
    case "cafm":
    default:
      return "iot";
  }
}

interface SmartBuilding3DModelProps {
  activeSystem: BuildingSystemKey;
  onSelectSystem: (system: BuildingSystemKey) => void;
  className?: string;
}

export function SmartBuilding3DModel({
  activeSystem,
  onSelectSystem,
  className,
}: SmartBuilding3DModelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hubLabelRef = useRef<HTMLDivElement | null>(null);

  const [hoveredSystem, setHoveredSystem] = useState<BuildingSystemKey | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [xrayMode, setXrayMode] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Refs read inside the rAF loop so we never tear down the WebGL scene on state changes
  const activeRef = useRef<BuildingSystemKey>(activeSystem);
  const hoveredRef = useRef<BuildingSystemKey | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const xrayRef = useRef(xrayMode);
  const onSelectRef = useRef(onSelectSystem);

  const cameraStateRef = useRef({
    yaw: 0.62,
    pitch: 0.42,
    distance: 13.8,
    targetYaw: 0.62,
    targetPitch: 0.42,
    targetDistance: 13.8,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
  });

  useEffect(() => {
    activeRef.current = activeSystem;
    const meta = BUILDING_3D_SYSTEMS.find((s) => s.id === activeSystem);
    if (meta && !cameraStateRef.current.isDragging) {
      cameraStateRef.current.targetYaw = meta.cameraYaw;
      cameraStateRef.current.targetPitch = meta.cameraPitch;
    }
  }, [activeSystem]);

  useEffect(() => {
    hoveredRef.current = hoveredSystem;
  }, [hoveredSystem]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    xrayRef.current = xrayMode;
  }, [xrayMode]);

  useEffect(() => {
    onSelectRef.current = onSelectSystem;
  }, [onSelectSystem]);

  const handleZoom = useCallback((delta: number) => {
    const s = cameraStateRef.current;
    s.targetDistance = THREE.MathUtils.clamp(s.targetDistance + delta, 9.2, 18.5);
  }, []);

  const handleResetView = useCallback(() => {
    const s = cameraStateRef.current;
    s.targetYaw = 0.62;
    s.targetPitch = 0.42;
    s.targetDistance = 13.8;
    setAutoRotate(true);
  }, []);

  useEffect(() => {
    const host = canvasHostRef.current;
    const container = containerRef.current;
    if (!host || !container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setAutoRotate(false);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 640, host.clientHeight || 480);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const width = host.clientWidth || 640;
    const height = host.clientHeight || 480;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    const lookTarget = new THREE.Vector3(-0.1, 2.35, 0.2);

    // Lighting — crisp enterprise architectural studio setup
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x071527, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(10, 16, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.1);
    rimLight.position.set(-10, 8, -8);
    scene.add(rimLight);

    const hubPointLight = new THREE.PointLight(0x0066ff, 2.2, 12);
    hubPointLight.position.set(0, 1.0, 4.1);
    scene.add(hubPointLight);

    const root = new THREE.Group();
    scene.add(root);

    // Base architectural platform plinth
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.95, 0.24, 48),
      new THREE.MeshStandardMaterial({
        color: 0x0a1c36,
        metalness: 0.45,
        roughness: 0.55,
      })
    );
    plinth.position.y = -0.14;
    root.add(plinth);

    const plinthRing = new THREE.Mesh(
      new THREE.RingGeometry(5.15, 5.22, 64),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      })
    );
    plinthRing.rotation.x = -Math.PI / 2;
    plinthRing.position.y = -0.01;
    root.add(plinthRing);

    const grid = new THREE.GridHelper(9.6, 16, 0x1e4d8c, 0x0f2a4f);
    grid.position.y = -0.01;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.42;
    root.add(grid);

    // Floor foundation pad
    const foundation = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.16, 3.2),
      new THREE.MeshStandardMaterial({
        color: 0x132c52,
        metalness: 0.3,
        roughness: 0.65,
      })
    );
    foundation.position.set(0, 0.08, 0);
    root.add(foundation);

    // Central BSM Platform Hub pedestal (foreground)
    const hubPos = new THREE.Vector3(0, 0.42, 4.15);
    const hubGroup = new THREE.Group();
    hubGroup.position.copy(hubPos);
    root.add(hubGroup);

    const hubBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.78, 0.36, 32),
      new THREE.MeshStandardMaterial({
        color: 0x081a33,
        metalness: 0.6,
        roughness: 0.35,
        emissive: 0x0044cc,
        emissiveIntensity: 0.35,
      })
    );
    hubBase.position.y = -0.22;
    hubGroup.add(hubBase);

    const hubCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 1),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x0066ff,
        emissiveIntensity: 1.5,
        roughness: 0.18,
        metalness: 0.4,
      })
    );
    hubCore.position.y = 0.25;
    hubGroup.add(hubCore);

    const hubHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.028, 12, 48),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.75,
      })
    );
    hubHalo.rotation.x = Math.PI / 2;
    hubHalo.position.y = 0.02;
    hubGroup.add(hubHalo);

    // Main Building Shell (5 structural levels + glass curtain wall)
    const buildingW = 3.6;
    const buildingD = 2.4;
    const floorCount = 5;
    const floorH = 0.92;
    const buildingH = floorCount * floorH + 0.3;

    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.14,
      roughness: 0.15,
      metalness: 0.6,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const glassShell = new THREE.Mesh(
      new THREE.BoxGeometry(buildingW, buildingH, buildingD),
      glassMaterial
    );
    glassShell.position.set(0, 0.16 + buildingH / 2, 0);
    root.add(glassShell);

    // Architectural crisp wireframe edges on tower
    const towerEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(buildingW + 0.02, buildingH + 0.02, buildingD + 0.02)),
      new THREE.LineBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.48,
      })
    );
    towerEdges.position.copy(glassShell.position);
    root.add(towerEdges);

    // Floor slabs + subtle interior core column
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x16345f,
      metalness: 0.35,
      roughness: 0.55,
      transparent: true,
      opacity: 0.92,
    });

    for (let i = 0; i <= floorCount; i++) {
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(buildingW - 0.08, 0.08, buildingD - 0.08),
        slabMat
      );
      slab.position.set(0, 0.2 + i * floorH, 0);
      root.add(slab);
    }

    // Corner structural steel columns
    const colGeo = new THREE.BoxGeometry(0.11, buildingH, 0.11);
    const colMat = new THREE.MeshStandardMaterial({
      color: 0x335d99,
      metalness: 0.65,
      roughness: 0.35,
    });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const col = new THREE.Mesh(colGeo, colMat);
        col.position.set(
          sx * (buildingW / 2 - 0.05),
          0.16 + buildingH / 2,
          sz * (buildingD / 2 - 0.05)
        );
        root.add(col);
      }
    }

    // Side structural plant annex (for Energy Meters)
    const annexGeo = new THREE.BoxGeometry(1.5, 1.95, 1.8);
    const annexShell = new THREE.Mesh(
      annexGeo,
      new THREE.MeshStandardMaterial({
        color: 0x14335c,
        transparent: true,
        opacity: 0.32,
        roughness: 0.35,
        metalness: 0.5,
        depthWrite: false,
      })
    );
    annexShell.position.set(-2.65, 1.12, -0.15);
    root.add(annexShell);

    const annexEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(annexGeo),
      new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.48 })
    );
    annexEdges.position.copy(annexShell.position);
    root.add(annexEdges);

    // Helper: register interactive meshes & materials per subsystem
    const systemMaterials: Record<BuildingSystemKey, THREE.MeshStandardMaterial[]> = {
      hvac: [],
      lighting: [],
      environment: [],
      security: [],
      energy: [],
      leaks: [],
      iot: [],
    };
    const pickableMeshes: THREE.Mesh[] = [];
    const spinningFans: THREE.Mesh[] = [];
    const pulsingPods: { mesh: THREE.Mesh; phase: number }[] = [];

    function tagMesh(mesh: THREE.Mesh, key: BuildingSystemKey, mat: THREE.MeshStandardMaterial) {
      mesh.userData.systemId = key;
      pickableMeshes.push(mesh);
      systemMaterials[key].push(mat);
      return mesh;
    }

    // 1. HVAC SYSTEMS — Rooftop AHUs, chillers, spinning fans & duct riser
    const hvacUnit1Mat = new THREE.MeshStandardMaterial({
      color: 0x265b8c,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.25,
      metalness: 0.55,
      roughness: 0.35,
    });
    const hvacUnit1 = tagMesh(
      new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.58, 0.9), hvacUnit1Mat),
      "hvac",
      hvacUnit1Mat
    );
    hvacUnit1.position.set(-0.75, 5.26, -0.15);
    root.add(hvacUnit1);

    const hvacUnit2Mat = hvacUnit1Mat.clone();
    const hvacUnit2 = tagMesh(
      new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.5, 0.8), hvacUnit2Mat),
      "hvac",
      hvacUnit2Mat
    );
    hvacUnit2.position.set(0.32, 5.22, 0.35);
    root.add(hvacUnit2);

    // Rooftop spinning chiller fans
    for (const [fx, fz] of [
      [-1.0, -0.15],
      [-0.5, -0.15],
      [0.32, 0.35],
    ]) {
      const fanMat = new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.6,
        metalness: 0.4,
        roughness: 0.2,
      });
      const fan = tagMesh(
        new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.09), fanMat),
        "hvac",
        fanMat
      );
      fan.position.set(fx, 5.58, fz);
      spinningFans.push(fan);
      root.add(fan);
    }

    // Vertical HVAC duct riser running down interior
    const ductMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      metalness: 0.5,
      roughness: 0.3,
    });
    const ductRiser = tagMesh(
      new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.6, 0.24), ductMat),
      "hvac",
      ductMat
    );
    ductRiser.position.set(-0.55, 2.55, -0.65);
    root.add(ductRiser);

    // 2. LIGHTING SYSTEMS — Architectural linear LED floor strips
    for (let floor = 1; floor <= floorCount; floor++) {
      const y = 0.2 + floor * floorH - 0.14;
      for (const zOff of [-0.72, 0.72]) {
        const lightMat = new THREE.MeshStandardMaterial({
          color: 0xfde68a,
          emissive: 0xfbbf24,
          emissiveIntensity: 0.85,
          roughness: 0.2,
          metalness: 0.1,
        });
        const strip = tagMesh(
          new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.055, 0.1), lightMat),
          "lighting",
          lightMat
        );
        strip.position.set(0.2, y, zOff);
        root.add(strip);
      }
    }

    // 3. ENVIRONMENTAL SENSORS — Glowing IAQ/Temp/CO2 nodes across floors
    const sensorCoords: [number, number, number][] = [
      [-1.35, 1.48, 0.85],
      [0.85, 2.4, 0.88],
      [-1.4, 3.3, 0.85],
      [-0.25, 4.25, 0.85],
      [-1.25, 2.38, -0.75],
    ];
    sensorCoords.forEach(([x, y, z], idx) => {
      const podMat = new THREE.MeshStandardMaterial({
        color: 0x5eead4,
        emissive: 0x2dd4bf,
        emissiveIntensity: 0.9,
        roughness: 0.2,
        metalness: 0.2,
      });
      const pod = tagMesh(
        new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), podMat),
        "environment",
        podMat
      );
      pod.position.set(x, y, z);
      pulsingPods.push({ mesh: pod, phase: idx * 1.1 });
      root.add(pod);
    });

    // 4. SECURITY SYSTEMS — Entrance canopy, access bollards & perimeter cameras
    const secMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x2563eb,
      emissiveIntensity: 0.65,
      metalness: 0.5,
      roughness: 0.25,
    });
    const entranceCanopy = tagMesh(
      new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.85), secMat),
      "security",
      secMat
    );
    entranceCanopy.position.set(0, 1.0, 1.6);
    root.add(entranceCanopy);

    for (const bx of [-0.55, 0, 0.55]) {
      const bMat = new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.9,
        metalness: 0.4,
        roughness: 0.2,
      });
      const bollard = tagMesh(
        new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.55, 12), bMat),
        "security",
        bMat
      );
      bollard.position.set(bx, 0.35, 2.25);
      root.add(bollard);
    }

    // Corner security domes
    for (const [cx, cz] of [
      [-1.78, 1.18],
      [1.78, 1.18],
    ]) {
      const camMat = new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        emissive: 0x2563eb,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      });
      const cam = tagMesh(
        new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), camMat),
        "security",
        camMat
      );
      cam.position.set(cx, 1.05, cz);
      root.add(cam);
    }

    // 5. ENERGY METERS — Plant annex switchgear cabinets & power busbar
    for (let i = 0; i < 3; i++) {
      const meterMat = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        emissive: 0x0066ff,
        emissiveIntensity: 0.65,
        metalness: 0.5,
        roughness: 0.3,
      });
      const cabinet = tagMesh(
        new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.55), meterMat),
        "energy",
        meterMat
      );
      cabinet.position.set(-2.95 + i * 0.42, 0.72, -0.15);
      root.add(cabinet);
    }
    const busbarMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x0066ff,
      emissiveIntensity: 0.85,
      metalness: 0.5,
      roughness: 0.2,
    });
    const busbar = tagMesh(
      new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.14), busbarMat),
      "energy",
      busbarMat
    );
    busbar.position.set(-2.15, 1.38, -0.15);
    root.add(busbar);

    // 6. WATER MONITORING — Vertical hydro riser + leak sensor collars
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.65,
      metalness: 0.45,
      roughness: 0.25,
    });
    const waterPipe = tagMesh(
      new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.35, 16), waterMat),
      "leaks",
      waterMat
    );
    waterPipe.position.set(1.52, 2.38, -0.78);
    root.add(waterPipe);

    for (let floor = 1; floor <= 4; floor++) {
      const collarMat = new THREE.MeshStandardMaterial({
        color: 0x67e8f9,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      });
      const collar = tagMesh(
        new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 10, 20), collarMat),
        "leaks",
        collarMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(1.52, 0.2 + floor * floorH - 0.35, -0.78);
      root.add(collar);
    }

    // 7. CONNECTED IoT DEVICES — Rooftop gateway mast, antenna & wireless ring
    const mastMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.75,
      metalness: 0.6,
      roughness: 0.25,
    });
    const mast = tagMesh(
      new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 1.35, 12), mastMat),
      "iot",
      mastMat
    );
    mast.position.set(1.15, 5.56, -0.55);
    root.add(mast);

    const gatewayBeaconMat = mastMat.clone();
    const gatewayBeacon = tagMesh(
      new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), gatewayBeaconMat),
      "iot",
      gatewayBeaconMat
    );
    gatewayBeacon.position.set(1.15, 6.26, -0.55);
    pulsingPods.push({ mesh: gatewayBeacon, phase: 0.4 });
    root.add(gatewayBeacon);

    const rfRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const rfRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.35, 32), rfRingMat);
    rfRing.rotation.x = -Math.PI / 2;
    rfRing.position.set(1.15, 6.26, -0.55);
    root.add(rfRing);

    // Animated conduit tubes & data packets from each system -> Central BSM Hub
    interface ConduitTrack {
      id: BuildingSystemKey;
      curve: THREE.CatmullRomCurve3;
      material: THREE.MeshBasicMaterial;
      packets: { mesh: THREE.Mesh; offset: number }[];
    }
    const conduits: ConduitTrack[] = [];

    BUILDING_3D_SYSTEMS.forEach((sys) => {
      const start = new THREE.Vector3(...sys.anchor);
      const mid1 = new THREE.Vector3(
        start.x * 1.15,
        Math.max(start.y * 0.55, 1.1),
        Math.max(start.z + 1.35, 2.0)
      );
      const mid2 = new THREE.Vector3(hubPos.x * 0.5 + start.x * 0.25, 0.72, 3.25);
      const end = new THREE.Vector3(hubPos.x, hubPos.y + 0.16, hubPos.z);

      const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: sys.emissiveHex,
        transparent: true,
        opacity: 0.22,
      });
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.022, 6, false), tubeMat);
      root.add(tube);

      const packets: { mesh: THREE.Mesh; offset: number }[] = [];
      for (let p = 0; p < 2; p++) {
        const pkt = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 12, 12),
          new THREE.MeshBasicMaterial({
            color: sys.emissiveHex,
            transparent: true,
            opacity: 0.85,
          })
        );
        root.add(pkt);
        packets.push({ mesh: pkt, offset: p * 0.5 });
      }
      conduits.push({ id: sys.id, curve, material: tubeMat, packets });
    });

    // Raycaster for direct 3D hover & click
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const getHitSystem = (clientX: number, clientY: number): BuildingSystemKey | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      if (hits.length > 0) {
        return hits[0].object.userData.systemId as BuildingSystemKey;
      }
      return null;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const s = cameraStateRef.current;
      s.isDragging = true;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.dragDistance = 0;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const s = cameraStateRef.current;
      if (s.isDragging) {
        const dx = e.clientX - s.lastX;
        const dy = e.clientY - s.lastY;
        s.lastX = e.clientX;
        s.lastY = e.clientY;
        s.dragDistance += Math.abs(dx) + Math.abs(dy);
        s.targetYaw -= dx * 0.0068;
        s.targetPitch = THREE.MathUtils.clamp(s.targetPitch + dy * 0.0052, 0.16, 1.05);
        setAutoRotate(false);
        return;
      }
      const hit = getHitSystem(e.clientX, e.clientY);
      setHoveredSystem(hit);
      renderer.domElement.style.cursor = hit ? "pointer" : "grab";
    };

    const handlePointerUp = (e: PointerEvent) => {
      const s = cameraStateRef.current;
      if (s.isDragging && s.dragDistance < 6) {
        const hit = getHitSystem(e.clientX, e.clientY);
        if (hit) onSelectRef.current(hit);
      }
      s.isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    };

    const handlePointerLeave = () => {
      cameraStateRef.current.isDragging = false;
      setHoveredSystem(null);
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

    // ResizeObserver for responsive container
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200);
        const h = Math.max(entry.contentRect.height, 260);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(host);

    // Reusable vector for 3D->2D label projection
    const tempVec = new THREE.Vector3();
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const focusId = hoveredRef.current ?? activeRef.current;

      // Smooth orbit damping
      const cs = cameraStateRef.current;
      if (autoRotateRef.current && !cs.isDragging) {
        cs.targetYaw += 0.0018;
      }
      cs.yaw = THREE.MathUtils.lerp(cs.yaw, cs.targetYaw, 0.06);
      cs.pitch = THREE.MathUtils.lerp(cs.pitch, cs.targetPitch, 0.06);
      cs.distance = THREE.MathUtils.lerp(cs.distance, cs.targetDistance, 0.08);

      const horiz = cs.distance * Math.cos(cs.pitch);
      camera.position.set(
        lookTarget.x + Math.sin(cs.yaw) * horiz,
        lookTarget.y + Math.sin(cs.pitch) * cs.distance,
        lookTarget.z + Math.cos(cs.yaw) * horiz
      );
      camera.lookAt(lookTarget);

      // X-Ray glass toggle interpolation
      glassMaterial.opacity = THREE.MathUtils.lerp(
        glassMaterial.opacity,
        xrayRef.current ? 0.04 : 0.14,
        0.1
      );
      slabMat.opacity = THREE.MathUtils.lerp(
        slabMat.opacity,
        xrayRef.current ? 0.35 : 0.9,
        0.1
      );

      // Animate central hub crystal & rooftop fans & RF halo
      hubCore.rotation.y = elapsed * 0.9;
      hubCore.position.y = 0.28 + Math.sin(elapsed * 2.2) * 0.05;
      hubHalo.scale.setScalar(1 + Math.sin(elapsed * 2.8) * 0.08);
      hubPointLight.intensity = 2.0 + Math.sin(elapsed * 3.0) * 0.45;

      const rfCycle = (elapsed * 0.55) % 1;
      rfRing.scale.setScalar(1 + rfCycle * 3.6);
      rfRingMat.opacity = (1 - rfCycle) * (focusId === "iot" ? 0.8 : 0.42);

      spinningFans.forEach((fan, idx) => {
        fan.rotation.y += (focusId === "hvac" ? 0.22 : 0.09) + idx * 0.01;
      });

      pulsingPods.forEach((p) => {
        const s = 1 + Math.sin(elapsed * 3.2 + p.phase) * 0.12;
        p.mesh.scale.setScalar(s);
      });

      // Highlight active / hovered system emissive intensity
      (Object.keys(systemMaterials) as BuildingSystemKey[]).forEach((key) => {
        const isFocused = key === focusId;
        const targetIntensity = isFocused ? 1.85 : 0.28;
        systemMaterials[key].forEach((mat) => {
          mat.emissiveIntensity = THREE.MathUtils.lerp(
            mat.emissiveIntensity,
            targetIntensity,
            0.1
          );
        });
      });

      // Update animated conduit glow & moving data packets
      conduits.forEach((track) => {
        const isFocused = track.id === focusId;
        track.material.opacity = THREE.MathUtils.lerp(
          track.material.opacity,
          isFocused ? 0.92 : 0.16,
          0.12
        );
        const speed = isFocused ? 0.42 : 0.14;
        track.packets.forEach((pkt) => {
          const t = (elapsed * speed + pkt.offset) % 1;
          track.curve.getPointAt(1 - t, pkt.mesh.position);
          pkt.mesh.scale.setScalar(isFocused ? 1.45 : 0.85);
          (pkt.mesh.material as THREE.MeshBasicMaterial).opacity = isFocused ? 1 : 0.42;
        });
      });

      renderer.render(scene, camera);

      // Project 3D anchor points -> crisp DOM label positions (zero React re-renders)
      const w = host.clientWidth || 640;
      const h = host.clientHeight || 480;

      BUILDING_3D_SYSTEMS.forEach((sys) => {
        const el = labelRefs.current[sys.id];
        if (!el) return;
        tempVec.set(...sys.anchor);
        tempVec.project(camera);
        if (tempVec.z > 1) {
          el.style.opacity = "0";
          return;
        }
        const sx = (tempVec.x * 0.5 + 0.5) * w + sys.labelOffset[0];
        const sy = (-tempVec.y * 0.5 + 0.5) * h + sys.labelOffset[1];
        const clampedX = THREE.MathUtils.clamp(sx, 54, w - 54);
        const clampedY = THREE.MathUtils.clamp(sy, 56, h - 54);
        el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) translate(-50%, -50%)`;
        el.style.opacity = "1";
      });

      if (hubLabelRef.current) {
        tempVec.set(hubPos.x, hubPos.y - 0.35, hubPos.z + 0.35);
        tempVec.project(camera);
        const hx = THREE.MathUtils.clamp((tempVec.x * 0.5 + 0.5) * w, 70, w - 70);
        const hy = THREE.MathUtils.clamp((-tempVec.y * 0.5 + 0.5) * h, 70, h - 24);
        hubLabelRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%)`;
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className={cn(
          "relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-navy-950 p-8 text-center text-white",
          className
        )}
      >
        <Box className="h-10 w-10 text-cyan-soft mb-3" />
        <p className="font-display text-lg font-semibold">Interactive System View</p>
        <p className="mt-1 max-w-md text-[13px] text-slate-300">
          3D hardware acceleration is unavailable in this browser. Select any
          building subsystem from the controls to inspect its capabilities and
          protocols.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-navy-800 bg-navy-950 shadow-[0_32px_90px_rgba(7,21,39,0.22)] select-none",
        className
      )}
    >
      {/* Blueprint grid + subtle volumetric lighting */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-cyan-accent/20 blur-3xl" />

      {/* Top HUD Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-navy-950/75 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2 w-2 rounded-full bg-cyan-soft shadow-[0_0_10px_#22d3ee]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200">
            Interactive 3D Smart Building Model
          </span>
          <span className="hidden sm:inline rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300">
            Drag to orbit · Click components
          </span>
        </div>

        {/* Viewer Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setXrayMode((v) => !v)}
            title="Toggle X-Ray Facade"
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
              xrayMode
                ? "border-cyan-soft bg-cyan-soft/15 text-cyan-soft"
                : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
            )}
          >
            <Layers className="h-3 w-3" />
            <span className="hidden sm:inline">X-Ray</span>
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            title={autoRotate ? "Pause Rotation" : "Auto-Rotate"}
            aria-label={autoRotate ? "Pause auto rotation" : "Enable auto rotation"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={() => handleZoom(-1.6)}
            title="Zoom In"
            aria-label="Zoom in"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.6)}
            title="Zoom Out"
            aria-label="Zoom out"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title="Reset Camera"
            aria-label="Reset camera view"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Three.js Canvas Host + Crisp Projected Labels */}
      <div className="relative h-[430px] w-full sm:h-[490px] lg:h-[520px]">
        <div
          ref={canvasHostRef}
          className="h-full w-full touch-pan-y"
          role="img"
          aria-label="Interactive 3D smart building digital twin showing HVAC, lighting, environmental sensors, security, energy meters, water monitoring, and IoT gateways connected to the central Bubll platform"
        />

        {/* Projected Crisp System Pins */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {BUILDING_3D_SYSTEMS.map((sys) => {
            const isSelected = sys.id === activeSystem;
            const isHovered = sys.id === hoveredSystem;
            const highlighted = isSelected || isHovered;
            return (
              <button
                key={sys.id}
                ref={(el) => {
                  labelRefs.current[sys.id] = el;
                }}
                type="button"
                onMouseEnter={() => setHoveredSystem(sys.id)}
                onMouseLeave={() => setHoveredSystem(null)}
                onClick={() => onSelectSystem(sys.id)}
                style={{ left: 0, top: 0 }}
                className={cn(
                  "pointer-events-auto absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-semibold backdrop-blur-md transition-colors duration-200 cursor-pointer shadow-lg",
                  highlighted
                    ? "border-cyan-soft bg-electric text-white shadow-[0_0_20px_rgba(0,102,255,0.55)] z-20"
                    : "border-white/20 bg-navy-950/75 text-slate-100 hover:border-cyan-soft/70 hover:text-white z-10"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: highlighted ? "#FFFFFF" : sys.color,
                    boxShadow: `0 0 8px ${sys.color}`,
                  }}
                />
                {sys.shortLabel}
              </button>
            );
          })}

          {/* Central BSM Platform Hub Label */}
          <div
            ref={hubLabelRef}
            style={{ left: 0, top: 0 }}
            className="absolute whitespace-nowrap rounded-md border border-cyan-soft/50 bg-navy-950/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-cyan-soft shadow-[0_0_18px_rgba(34,211,238,0.28)]"
          >
            BUBLL CORE HUB
          </div>
        </div>
      </div>

      {/* Bottom Legend Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-navy-950/80 px-4 py-2.5 text-[11px] text-slate-400">
        <span>7 Core 3D Subsystems · Animated Hub Telemetry</span>
        <span className="font-mono text-[10.5px] text-cyan-soft">
          Illustrative Architecture Visualisation
        </span>
      </div>
    </div>
  );
}
