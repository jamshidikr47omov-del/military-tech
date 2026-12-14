'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useLocale, useTranslations } from 'next-intl';
import { Locale } from '@/lib/constants';
import {
  RotateCcw,
  Maximize2,
  Minimize2,
  Sun,
  Eye,
  Layers,
  Compass,
  Info
} from 'lucide-react';

interface ComponentAnnotation {
  id: string;
  name: { uz: string; en: string; ru: string };
  description: { uz: string; en: string; ru: string };
  position: [number, number, number];
}

interface ModelViewer3DProps {
  modelType?: 'firearm' | 'fighter' | 'tank' | 'drone' | 'radar';
  modelTitle?: string;
  annotations?: ComponentAnnotation[];
}

export function ModelViewer3D({
  modelType = 'firearm',
  modelTitle = 'AK-74M 3D Model',
  annotations = [],
}: ModelViewer3DProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('lab3d');
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedAnnotation, setSelectedAnnotation] = useState<ComponentAnnotation | null>(null);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [lightIntensity, setLightIntensity] = useState(1.5);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);

  // Default annotations if none provided
  const activeAnnotations = annotations.length > 0 ? annotations : [
    {
      id: 'barrel',
      name: { uz: 'Stvol va kompensator', en: 'Muzzle Brake & Barrel', ru: 'Ствол и ДТК' },
      description: {
        uz: 'O\'qning stvoldan chiqish barqarorligini ta\'minlaydi va o\'t ochish paytida stvolning sakrashini kamaytiradi.',
        en: 'Channels propellant gases to stabilize projectile spin and suppress muzzle climb during rapid burst fire.',
        ru: 'Обеспечивает баллистический разгон пули и снижает вертикальный подброс оружия.'
      },
      position: [2.8, 0.2, 0] as [number, number, number]
    },
    {
      id: 'receiver',
      name: { uz: 'Stvol qutisi (Resiver)', en: 'Main Receiver Frame', ru: 'Ствольная коробка' },
      description: {
        uz: 'Zatvor, qaytaruvchi prujina va o\'t ochish mexanizmini mustahkam birlashtiruvchi asosiy korpus.',
        en: 'Forged/stamped housing holding the bolt group, locking lugs, and fire control assembly.',
        ru: 'Основной несущий элемент конструкции, внутри которого размещаются затворная группа и УСМ.'
      },
      position: [0, 0, 0] as [number, number, number]
    },
    {
      id: 'magazine',
      name: { uz: 'O\'qdon o\'rni', en: 'Magazine Well & Feed System', ru: 'Приемник магазина' },
      description: {
        uz: 'Patronlarni zatvorga uzluksiz uzatuvchi polimer/metall o\'qdon mahkamlanish nuqtasi.',
        en: 'Feeds intermediate rifle cartridges smoothly into the chamber via spring-tension follower.',
        ru: 'Фиксатор магазина, обеспечивающий подачу боеприпасов на линию досылания.'
      },
      position: [0.3, -1.2, 0] as [number, number, number]
    },
    {
      id: 'stock',
      name: { uz: 'Yig\'iluvchi polimer qo\'ndoq', en: 'Polymer Buttstock', ru: 'Полиамидный приклад' },
      description: {
        uz: 'Otuvchining yelkasiga tiralib, zarbani qabul qiladi va nishonga olish barqarorligini oshiradi.',
        en: 'Ergonomic side-folding buttstock engineered to absorb felt recoil into the shooter\'s shoulder.',
        ru: 'Складной приклад, поглощающий энергию отдачи и обеспечивающий надежную прикладку.'
      },
      position: [-2.2, -0.4, 0] as [number, number, number]
    }
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0b1220); // midnight background

    // 2. Camera setup
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4, 2.5, 6);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 4. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xc6a66b, 2.0); // Gold military key light
    dirLight1.position.set(5, 8, 5);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 1.2); // Blue fill light
    dirLight2.position.set(-5, 4, -4);
    scene.add(dirLight2);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(12, 24, 0xc6a66b, 0x1e3a5f);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // 5. Procedural Detailed Military Model Creation
    const modelGroup = new THREE.Group();
    modelGroupRef.current = modelGroup;

    // Materials
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x1a2332,
      metalness: 0.85,
      roughness: 0.35,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc6a66b,
      metalness: 0.9,
      roughness: 0.2,
    });

    const polymerMat = new THREE.MeshStandardMaterial({
      color: 0x171923,
      roughness: 0.8,
    });

    if (modelType === 'fighter') {
      // Procedural Fighter Jet Model
      // Fuselage
      const fuselageGeo = new THREE.ConeGeometry(0.8, 6, 8);
      const fuselage = new THREE.Mesh(fuselageGeo, metalMat);
      fuselage.rotation.z = -Math.PI / 2;
      modelGroup.add(fuselage);

      // Cockpit canopy
      const canopyGeo = new THREE.SphereGeometry(0.45, 16, 16);
      const canopy = new THREE.Mesh(canopyGeo, goldMat);
      canopy.scale.set(1.6, 0.7, 0.8);
      canopy.position.set(0.6, 0.45, 0);
      modelGroup.add(canopy);

      // Delta Wings
      const wingGeo = new THREE.BoxGeometry(2.5, 0.08, 5.5);
      const wings = new THREE.Mesh(wingGeo, metalMat);
      wings.position.set(-0.6, 0, 0);
      modelGroup.add(wings);

      // Twin Tail Fins
      const finGeo = new THREE.BoxGeometry(0.8, 1.2, 0.06);
      const fin1 = new THREE.Mesh(finGeo, metalMat);
      fin1.position.set(-2.2, 0.7, 0.6);
      fin1.rotation.z = -0.2;
      fin1.rotation.x = 0.25;
      modelGroup.add(fin1);

      const fin2 = new THREE.Mesh(finGeo, metalMat);
      fin2.position.set(-2.2, 0.7, -0.6);
      fin2.rotation.z = -0.2;
      fin2.rotation.x = -0.25;
      modelGroup.add(fin2);
    } else {
      // Procedural Precision Rifle Model
      // Receiver
      const recGeo = new THREE.BoxGeometry(2.2, 0.7, 0.35);
      const receiver = new THREE.Mesh(recGeo, metalMat);
      modelGroup.add(receiver);

      // Barrel
      const barrelGeo = new THREE.CylinderGeometry(0.08, 0.08, 3.2, 16);
      const barrel = new THREE.Mesh(barrelGeo, metalMat);
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(2.5, 0.15, 0);
      modelGroup.add(barrel);

      // Muzzle brake
      const muzzleGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.5, 12);
      const muzzle = new THREE.Mesh(muzzleGeo, goldMat);
      muzzle.rotation.z = Math.PI / 2;
      muzzle.position.set(4.1, 0.15, 0);
      modelGroup.add(muzzle);

      // Handguard
      const guardGeo = new THREE.BoxGeometry(1.8, 0.5, 0.45);
      const guard = new THREE.Mesh(guardGeo, polymerMat);
      guard.position.set(1.8, 0.15, 0);
      modelGroup.add(guard);

      // Magazine (Curved)
      const magGeo = new THREE.BoxGeometry(0.6, 1.4, 0.3);
      const mag = new THREE.Mesh(magGeo, polymerMat);
      mag.position.set(0.3, -0.9, 0);
      mag.rotation.z = 0.25;
      modelGroup.add(mag);

      // Pistol grip
      const gripGeo = new THREE.BoxGeometry(0.35, 1.0, 0.3);
      const grip = new THREE.Mesh(gripGeo, polymerMat);
      grip.position.set(-0.8, -0.7, 0);
      grip.rotation.z = -0.4;
      modelGroup.add(grip);

      // Stock
      const stockGeo = new THREE.BoxGeometry(1.8, 0.7, 0.25);
      const stock = new THREE.Mesh(stockGeo, polymerMat);
      stock.position.set(-2.0, -0.1, 0);
      modelGroup.add(stock);

      // Scope rail & Sight
      const scopeBase = new THREE.BoxGeometry(1.2, 0.1, 0.2);
      const rail = new THREE.Mesh(scopeBase, goldMat);
      rail.position.set(0, 0.4, 0);
      modelGroup.add(rail);

      const opticGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.4, 16);
      const optic = new THREE.Mesh(opticGeo, metalMat);
      optic.rotation.z = Math.PI / 2;
      optic.position.set(0, 0.65, 0);
      modelGroup.add(optic);
    }

    scene.add(modelGroup);

    // 6. Interactive Mouse Orbit Controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let rotX = 0.2;
    let rotY = 0.5;
    let zoomDistance = 7;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      rotY += deltaX * 0.008;
      rotX += deltaY * 0.008;
      rotX = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, rotX));
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomDistance += e.deltaY * 0.005;
      zoomDistance = Math.max(3.5, Math.min(14, zoomDistance));
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('wheel', onWheel, { passive: false });

    // Touch controls
    let touchStartDist = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        touchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDragging) {
        const deltaX = e.touches[0].clientX - prevMouseX;
        const deltaY = e.touches[0].clientY - prevMouseY;
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
        rotY += deltaX * 0.01;
        rotX += deltaY * 0.01;
      } else if (e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const diff = touchStartDist - dist;
        zoomDistance += diff * 0.01;
        zoomDistance = Math.max(3.5, Math.min(14, zoomDistance));
        touchStartDist = dist;
      }
    };

    container.addEventListener('touchstart', onTouchStart);
    container.addEventListener('touchmove', onTouchMove);
    container.addEventListener('touchend', onMouseUp);

    // 7. Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate && !isDragging) {
        rotY += 0.003;
      }

      // Update camera spherical position
      camera.position.x = zoomDistance * Math.cos(rotX) * Math.sin(rotY);
      camera.position.y = zoomDistance * Math.sin(rotX);
      camera.position.z = zoomDistance * Math.cos(rotX) * Math.cos(rotY);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onMouseUp);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [modelType, autoRotate]);

  // Wireframe toggle effect
  useEffect(() => {
    if (!modelGroupRef.current) return;
    modelGroupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material.wireframe = wireframeMode;
      }
    });
  }, [wireframeMode]);

  const resetCamera = () => {
    if (!cameraRef.current) return;
    cameraRef.current.position.set(4, 2.5, 6);
    cameraRef.current.lookAt(0, 0, 0);
  };

  const setCameraView = (angle: 'front' | 'side' | 'top' | 'iso') => {
    if (!cameraRef.current) return;
    if (angle === 'front') cameraRef.current.position.set(0, 0, 7);
    if (angle === 'side') cameraRef.current.position.set(7, 0, 0);
    if (angle === 'top') cameraRef.current.position.set(0, 7, 0.01);
    if (angle === 'iso') cameraRef.current.position.set(5, 4, 5);
    cameraRef.current.lookAt(0, 0, 0);
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-midnight shadow-2xl">
      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-[520px] sm:h-[620px] cursor-grab active:cursor-grabbing relative"
      />

      {/* Top Overlay Bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 bg-midnight/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            {modelTitle}
          </span>
          <span className="text-[11px] text-gold font-mono border-l border-white/10 pl-2">
            3D WebGL Engine
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 bg-midnight/80 backdrop-blur-md p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              autoRotate ? 'bg-gold text-midnight font-bold' : 'text-gray-300 hover:text-white'
            }`}
            title="Avto-aylantirish"
          >
            Auto
          </button>
          <button
            onClick={() => setWireframeMode(!wireframeMode)}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              wireframeMode ? 'bg-gold text-midnight font-bold' : 'text-gray-300 hover:text-white'
            }`}
            title="To'r ko'rinishi (Wireframe)"
          >
            <Layers className="w-3.5 h-3.5 inline mr-1" />
            Grid
          </button>
          <button
            onClick={resetCamera}
            className="p-1.5 rounded-lg text-gray-300 hover:text-white"
            title="Kamerani tiklash"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Preset Camera View Angle Pills */}
      <div className="absolute top-16 left-4 flex gap-1.5 pointer-events-auto">
        {(['iso', 'front', 'side', 'top'] as const).map((angle) => (
          <button
            key={angle}
            onClick={() => setCameraView(angle)}
            className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase bg-midnight/80 backdrop-blur-md border border-white/10 text-gray-300 hover:text-gold hover:border-gold/40 transition-colors"
          >
            {angle}
          </button>
        ))}
      </div>

      {/* Bottom Component Annotations Selector */}
      <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
        <div className="pointer-events-auto bg-midnight/90 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl space-y-2">
          <div className="text-[11px] uppercase font-bold tracking-wider text-gray-400 flex items-center justify-between">
            <span>{t('selectComponent')}</span>
            <span className="text-[10px] text-gray-500">{t('controlsHint')}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeAnnotations.map((anno) => {
              const isSelected = selectedAnnotation?.id === anno.id;
              const name = anno.name[locale] || anno.name.uz;
              return (
                <button
                  key={anno.id}
                  onClick={() => setSelectedAnnotation(isSelected ? null : anno)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-gold text-midnight font-bold shadow-md shadow-gold/20'
                      : 'bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10'
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {/* Active Component Details Panel */}
          {selectedAnnotation && (
            <div className="mt-2 pt-2 border-t border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-150">
              <div className="text-xs font-bold text-gold">
                {selectedAnnotation.name[locale] || selectedAnnotation.name.uz}
              </div>
              <p className="text-xs text-gray-300 leading-relaxed mt-0.5">
                {selectedAnnotation.description[locale] || selectedAnnotation.description.uz}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
