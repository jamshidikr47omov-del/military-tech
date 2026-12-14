'use client';

import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useLocale, useTranslations } from 'next-intl';
import { Locale } from '@/lib/constants';
import {
  ShieldAlert,
  RotateCcw,
  CheckCircle,
  XCircle,
  Award,
  Clock,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Play
} from 'lucide-react';

interface AssemblyStep {
  id: string;
  name: { uz: string; en: string; ru: string };
  description: { uz: string; en: string; ru: string };
  meshType: 'box' | 'cylinder' | 'ring' | 'sphere' | 'cone';
  color: number;
  targetPos: [number, number, number];
  targetScale: [number, number, number];
}

const FICTIONAL_PARTS: AssemblyStep[] = [
  {
    id: 'part-1-chassis',
    name: {
      uz: '1. Asosiy muhandislik staninasi',
      en: '1. Foundation Base Chassis',
      ru: '1. Базовая инженерная станина'
    },
    description: {
      uz: 'Mexanizmning barcha qismlarini mustahkam ushlab turuvchi tayanch korpusi.',
      en: 'Structural foundation plate anchoring all subsequent mechanical modular elements.',
      ru: 'Опорная плита механизма, обеспечивающая жесткую фиксацию всей конструкции.'
    },
    meshType: 'box',
    color: 0x334155, // slate
    targetPos: [0, -1.2, 0],
    targetScale: [4, 0.4, 2.5]
  },
  {
    id: 'part-2-cylinder',
    name: {
      uz: '2. Gidravlik amortizator silindri',
      en: '2. Hydraulic Damper Cylinder',
      ru: '2. Гидравлический цилиндр демпфера'
    },
    description: {
      uz: 'Harakatlanish paytidagi dinamik tebranishlarni so\'ndiruvchi pnevmo-gidravlik modul.',
      en: 'Pneumatic shock absorbing cylinder dampening dynamic oscillations.',
      ru: 'Пневмогидравлический амортизационный цилиндр для гашения вибраций.'
    },
    meshType: 'cylinder',
    color: 0x0284c7, // sky
    targetPos: [-1.2, -0.2, 0],
    targetScale: [0.4, 1.6, 0.4]
  },
  {
    id: 'part-3-rotary',
    name: {
      uz: '3. Aylanuvchi rotor o\'qi',
      en: '3. Precision Rotary Core Axis',
      ru: '3. Роторный сердечник оси'
    },
    description: {
      uz: 'Aylanma harakatni uzatuvchi podshipnikli asosiy markaziy val.',
      en: 'Central rotating transmission shaft with low-friction sealed bearings.',
      ru: 'Центральный передаточный вал с подшипниковым узлом вращения.'
    },
    meshType: 'cylinder',
    color: 0xc6a66b, // gold
    targetPos: [0, 0, 0],
    targetScale: [0.6, 1.8, 0.6]
  },
  {
    id: 'part-4-gear',
    name: {
      uz: '4. Tishli reduktor gardishi',
      en: '4. Planetary Reduction Gear Ring',
      ru: '4. Планетарное зубчатое кольцо'
    },
    description: {
      uz: 'Aylanishlar sonini o\'zgartiruvchi va quvvatni taqsimlovchi reduktor chambaragi.',
      en: 'High-torque reduction ring translating angular velocity.',
      ru: 'Редукторный зубчатый обод распределения крутящего момента.'
    },
    meshType: 'ring',
    color: 0x475569, // dark metal
    targetPos: [0, 0.3, 0],
    targetScale: [1.2, 0.3, 1.2]
  },
  {
    id: 'part-5-sensor',
    name: {
      uz: '5. Lazerli kalibrlash datchigi',
      en: '5. Optical Calibration Sensor Hub',
      ru: '5. Оптический датчик калибровки'
    },
    description: {
      uz: 'Mexanizm holatini nazorat qiluvchi va tebranishlarni o\'lchovchi optoelektron modul.',
      en: 'Optoelectronic sensor package continually monitoring structural alignment.',
      ru: 'Оптоэлектронный модуль мониторинга соосности и вибраций.'
    },
    meshType: 'cone',
    color: 0x22c55e, // green
    targetPos: [1.3, -0.4, 0],
    targetScale: [0.4, 0.8, 0.4]
  },
  {
    id: 'part-6-cowl',
    name: {
      uz: '6. Yuqori himoya qopqog\'i',
      en: '6. Top Hermetic Protection Cowling',
      ru: '6. Верхний герметичный кожух'
    },
    description: {
      uz: 'Ichki detallarni tashqi chang, namlik va shikastlanishdan asrovchi kompozit qoplama.',
      en: 'Reinforced aerodynamic composite cover shielding internal components.',
      ru: 'Защитный композитный кожух, предохраняющий внутренние узлы от внешних воздействий.'
    },
    meshType: 'box',
    color: 0x1e3a5f, // navy
    targetPos: [0, 1.1, 0],
    targetScale: [3.8, 0.4, 2.2]
  }
];

export function SafeAssemblyChallenge() {
  const locale = useLocale() as Locale;
  const t = useTranslations('lab3d');

  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const placedMeshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const ghostMeshRef = useRef<THREE.Mesh | null>(null);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [placedParts, setPlacedParts] = useState<string[]>([]);
  const [feedbackStatus, setFeedbackStatus] = useState<'neutral' | 'correct' | 'wrong'>('neutral');
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [score, setScore] = useState(100);
  const [mistakes, setMistakes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Timer
  useEffect(() => {
    if (!hasStarted || isCompleted) return;
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [hasStarted, isCompleted]);

  // 3D Scene Initialization
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0b1220);

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4, 3, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xc6a66b, 2.0);
    dirLight.position.set(5, 10, 5);
    scene.add(dirLight);

    const blueLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    blueLight.position.set(-5, -2, -5);
    scene.add(blueLight);

    // Assembly target platform base
    const baseGrid = new THREE.GridHelper(8, 16, 0xc6a66b, 0x1e3a5f);
    baseGrid.position.y = -1.8;
    scene.add(baseGrid);

    // Target ghost highlight wireframe box
    const ghostGeo = new THREE.BoxGeometry(1, 1, 1);
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0xc6a66b,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const ghost = new THREE.Mesh(ghostGeo, ghostMat);
    ghost.visible = false;
    scene.add(ghost);
    ghostMeshRef.current = ghost;

    // Mouse drag rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotX = 0.3;
    let rotY = 0.6;
    let dist = 6.5;

    const onDown = (e: MouseEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rotY += dx * 0.008;
      rotX += dy * 0.008;
      rotX = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, rotX));
    };

    const onUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      if (!isDragging) {
        rotY += 0.002;
      }
      camera.position.x = dist * Math.cos(rotX) * Math.sin(rotY);
      camera.position.y = dist * Math.sin(rotX);
      camera.position.z = dist * Math.cos(rotX) * Math.cos(rotY);
      camera.lookAt(0, 0, 0);

      // Pulse ghost mesh
      if (ghost.visible) {
        ghost.rotation.y += 0.01;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      container.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update ghost target position when current step changes
  useEffect(() => {
    if (!ghostMeshRef.current) return;
    if (isCompleted || currentStepIndex >= FICTIONAL_PARTS.length) {
      ghostMeshRef.current.visible = false;
      return;
    }
    const currentStep = FICTIONAL_PARTS[currentStepIndex];
    ghostMeshRef.current.visible = true;
    ghostMeshRef.current.position.set(...currentStep.targetPos);
    ghostMeshRef.current.scale.set(
      currentStep.targetScale[0] * 1.15,
      currentStep.targetScale[1] * 1.15,
      currentStep.targetScale[2] * 1.15
    );
  }, [currentStepIndex, isCompleted]);

  // Handle Placing a Part
  const handleSelectPart = (partId: string) => {
    if (!hasStarted) setHasStarted(true);
    if (isCompleted) return;

    const expectedPart = FICTIONAL_PARTS[currentStepIndex];

    if (partId === expectedPart.id) {
      // CORRECT PLACEMENT!
      setFeedbackStatus('correct');
      setPlacedParts((prev) => [...prev, partId]);

      // Add actual 3D Mesh to Scene
      if (sceneRef.current) {
        let geo: THREE.BufferGeometry;
        if (expectedPart.meshType === 'box') {
          geo = new THREE.BoxGeometry(...expectedPart.targetScale);
        } else if (expectedPart.meshType === 'cylinder') {
          geo = new THREE.CylinderGeometry(
            expectedPart.targetScale[0],
            expectedPart.targetScale[0],
            expectedPart.targetScale[1],
            24
          );
        } else if (expectedPart.meshType === 'ring') {
          geo = new THREE.TorusGeometry(expectedPart.targetScale[0], 0.15, 16, 32);
        } else {
          geo = new THREE.ConeGeometry(expectedPart.targetScale[0], expectedPart.targetScale[1], 16);
        }

        const mat = new THREE.MeshStandardMaterial({
          color: expectedPart.color,
          metalness: 0.7,
          roughness: 0.3
        });

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(...expectedPart.targetPos);
        if (expectedPart.meshType === 'ring') {
          mesh.rotation.x = Math.PI / 2;
        }

        sceneRef.current.add(mesh);
        placedMeshesRef.current.set(partId, mesh);

        // Flash green animation on mesh
        mat.color.setHex(0x22c55e);
        setTimeout(() => {
          mat.color.setHex(expectedPart.color);
        }, 400);
      }

      const nextIndex = currentStepIndex + 1;
      if (nextIndex >= FICTIONAL_PARTS.length) {
        setIsCompleted(true);
      } else {
        setCurrentStepIndex(nextIndex);
      }

      setTimeout(() => setFeedbackStatus('neutral'), 1000);
    } else {
      // INCORRECT PLACEMENT!
      setFeedbackStatus('wrong');
      setMistakes((m) => m + 1);
      setScore((s) => Math.max(10, s - 15));
      setTimeout(() => setFeedbackStatus('neutral'), 1200);
    }
  };

  const handleReset = () => {
    if (sceneRef.current) {
      placedMeshesRef.current.forEach((mesh) => {
        sceneRef.current?.remove(mesh);
      });
      placedMeshesRef.current.clear();
    }
    setCurrentStepIndex(0);
    setPlacedParts([]);
    setFeedbackStatus('neutral');
    setMistakes(0);
    setScore(100);
    setSeconds(0);
    setIsCompleted(false);
    setHasStarted(false);
  };

  const currentStep = FICTIONAL_PARTS[currentStepIndex];
  const progressPercent = Math.round((placedParts.length / FICTIONAL_PARTS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Educational Safety Disclaimer Banner */}
      <div className="p-4 rounded-2xl border border-gold/30 bg-gold/5 flex items-start gap-3 text-xs leading-relaxed">
        <ShieldAlert className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-gold uppercase tracking-wider">
            CHQBT Ta'limiy Xavfsizlik Kafolati
          </span>
          <p className="text-gray-300">
            {t('assemblyDisclaimer')}
          </p>
        </div>
      </div>

      {/* Main Challenge Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 3D Workspace */}
        <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-white/10 bg-midnight shadow-2xl">
          <div
            ref={containerRef}
            className="w-full h-[450px] sm:h-[520px] cursor-grab active:cursor-grabbing"
          />

          {/* Feedback Overlay Indicator (Green for correct, Red for wrong) */}
          {feedbackStatus === 'correct' && (
            <div className="absolute inset-0 bg-emerald-500/15 backdrop-blur-[2px] flex items-center justify-center pointer-events-none animate-in fade-in duration-200">
              <div className="bg-midnight/90 border border-emerald-400 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-2xl text-emerald-400 font-bold text-sm">
                <CheckCircle className="w-6 h-6" />
                <span>To'g'ri o'rnatildi! / Correct placement!</span>
              </div>
            </div>
          )}

          {feedbackStatus === 'wrong' && (
            <div className="absolute inset-0 bg-rose-500/20 backdrop-blur-[2px] flex items-center justify-center pointer-events-none animate-in fade-in duration-200">
              <div className="bg-midnight/90 border border-rose-500 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-2xl text-rose-400 font-bold text-sm">
                <XCircle className="w-6 h-6" />
                <span>Noto'g'ri qism yoki ketma-ketlik buzildi! (-15 ball)</span>
              </div>
            </div>
          )}

          {/* Top Progress & Stats Bar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-3 bg-midnight/85 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-xs">
              <div className="flex items-center gap-1.5 text-gold font-bold">
                <Award className="w-4 h-4" />
                <span>{score} ball</span>
              </div>
              <div className="w-px h-3.5 bg-white/10" />
              <div className="flex items-center gap-1.5 text-gray-300 font-mono">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>{Math.floor(seconds / 60)}:{('0' + (seconds % 60)).slice(-2)}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="pointer-events-auto p-2 rounded-xl bg-midnight/85 backdrop-blur-md border border-white/10 text-gray-300 hover:text-white hover:border-gold/40 transition-colors"
              title="Qaytadan boshlash"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Progress Bar */}
          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
            <div className="pointer-events-auto bg-midnight/85 backdrop-blur-md p-3 rounded-xl border border-white/10 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-300">Yig'ish jarayoni: {progressPercent}%</span>
                <span className="text-gold font-mono">{placedParts.length} / {FICTIONAL_PARTS.length} qism</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold via-gold-light to-emerald-400 transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Step Guidance & Part Selection Tray */}
        <div className="lg:col-span-4 space-y-4">
          {/* Target Step Description Card */}
          {!isCompleted ? (
            <div className="p-5 rounded-2xl border border-gold/30 bg-deep-blue/80 space-y-3">
              <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Hozirgi vazifa (Qadam {currentStepIndex + 1}):</span>
              </div>

              <h3 className="font-heading text-base font-bold text-white">
                {currentStep.name[locale] || currentStep.name.uz}
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed">
                {currentStep.description[locale] || currentStep.description.uz}
              </p>

              <div className="p-2.5 rounded-xl bg-midnight/60 border border-white/5 text-[11px] text-gray-400">
                {t('dragInstruction')}
              </div>
            </div>
          ) : (
            /* Completed Results Card */
            <div className="p-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 space-y-4 text-center animate-in zoom-in-95 duration-300">
              <Sparkles className="w-12 h-12 text-gold mx-auto" />
              <div className="space-y-1">
                <h3 className="font-heading text-xl font-bold text-white">
                  {t('assemblyComplete')}
                </h3>
                <p className="text-xs text-gray-300">
                  Siz mexanik modelni to'liq va xatosiz yig'ib chiqdingiz!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 py-2 text-xs">
                <div className="p-3 rounded-xl bg-midnight/80 border border-white/5">
                  <div className="text-gray-400 mb-0.5">To'plangan ball</div>
                  <div className="font-heading text-lg font-bold text-gold">{score} / 100</div>
                </div>
                <div className="p-3 rounded-xl bg-midnight/80 border border-white/5">
                  <div className="text-gray-400 mb-0.5">Ketgan vaqt</div>
                  <div className="font-heading text-lg font-bold text-sky-400">
                    {Math.floor(seconds / 60)}m {seconds % 60}s
                  </div>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-sm uppercase tracking-wider transition-all"
              >
                {t('resetAssembly')}
              </button>
            </div>
          )}

          {/* Parts Tray (Clickable) */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
              Ehtiyot qismlar paneli (Tanlash uchun bosing):
            </div>

            <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {FICTIONAL_PARTS.map((part) => {
                const isPlaced = placedParts.includes(part.id);
                const isCurrent = !isPlaced && FICTIONAL_PARTS[currentStepIndex]?.id === part.id;
                const name = part.name[locale] || part.name.uz;

                return (
                  <button
                    key={part.id}
                    disabled={isPlaced || isCompleted}
                    onClick={() => handleSelectPart(part.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                      isPlaced
                        ? 'opacity-40 border-white/5 bg-white/[0.02] line-through text-gray-500 cursor-not-allowed'
                        : isCurrent
                        ? 'border-gold/40 bg-gold/10 text-white hover:bg-gold/20 shadow-md'
                        : 'border-white/10 bg-deep-blue/60 text-gray-200 hover:bg-deep-blue hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: `#${part.color.toString(16).padStart(6, '0')}` }}
                      />
                      <span className="truncate">{name}</span>
                    </div>

                    {isPlaced ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
