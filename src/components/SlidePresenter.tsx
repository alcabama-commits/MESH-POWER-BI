import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Tv, 
  FileText, 
  Presentation, 
  Compass, 
  MessageSquare, 
  Layers, 
  LayoutDashboard, 
  Database,
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { PresentationSettings } from '../types';
import DIKWSimulator from './DIKWSimulator';
import BIMViewer from './BIMViewer';
import BIMDashboard from './BIMDashboard';
import DataTypology from './DataTypology';
import DataDynamics from './DataDynamics';
import DataGovernance from './DataGovernance';
import DataInteroperability from './DataInteroperability';
import DataPipeline from './DataPipeline';

interface SlidePresenterProps {
  settings: PresentationSettings;
  onUpdateSettings: (settings: PresentationSettings) => void;
  isPresenting?: boolean;
  onTogglePresenting?: (presenting: boolean) => void;
}

export default function SlidePresenter({ 
  settings, 
  onUpdateSettings,
  isPresenting: propIsPresenting,
  onTogglePresenting
}: SlidePresenterProps) {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [localIsPresenting, setLocalIsPresenting] = useState<boolean>(false);
  const [showPresenterNotes, setShowPresenterNotes] = useState<boolean>(true);

  const isPresenting = propIsPresenting !== undefined ? propIsPresenting : localIsPresenting;

  const setIsPresenting = (value: boolean) => {
    if (onTogglePresenting) {
      onTogglePresenting(value);
    } else {
      setLocalIsPresenting(value);
    }
  };

  const slides = [
    {
      id: 'slide-dikw',
      title: 'El Continuo DIKW aplicado a BIM',
      subtitle: 'La metamorfosis del dato en la ingeniería y construcción digital',
      category: 'Fundamento Teórico',
      notes: [
        'Análisis del Dato: Los hechos aislados y objetivos (ej: "39") carecen de valor o utilidad práctica si no cuentan con un marco contextualizado.',
        'Extracción de Información: Se obtiene cuando vinculamos ese dato a un sensor identificado ("S-104"), un elemento constructivo y propiedades dentro de Revit.',
        'Asimilación del Conocimiento: Conecta la información con reglas de ingeniería y normas técnicas (ej: el concreto entra en riesgo de agrietamiento a más de 38°C debido al calor de hidratación).',
        'Aplicación de la Sabiduría: Toma de decisiones estratégicas críticas fundamentadas, como reprogramar el vaciado de losas a horario nocturno para mitigar fisuras en el activo.'
      ]
    },
    {
      id: 'slide-typology',
      title: 'Tipología y Estructura de los Datos',
      subtitle: 'Clasificación analítica de la información en ingeniería y sistemas',
      category: 'Fundamento Teórico',
      notes: [
        'Estructuración del Proyecto: Los datos de un proyecto se clasifican en tres niveles organizativos para determinar la facilidad de su ingesta en Power BI.',
        'Datos Estructurados: Tablas relacionales limpias (filas y columnas bien definidas) directamente legibles mediante sentencias SQL o vistas tabulares.',
        'Datos Semiestructurados: Archivos con etiquetas de relación anidadas (como JSON, XML o el estándar IFC), que requieren mapeo o parseo pero garantizan consistencia.',
        'Datos No Estructurados: Planos PDF escaneados, grabaciones de video de obra o minutas de audio. Representan más del 80% de la información del proyecto y exigen procesamiento (OCR/IA).'
      ]
    },
    {
      id: 'slide-dynamics',
      title: 'Las Características Dinámicas (Las "V" del Dato)',
      subtitle: 'Dimensiones teóricas aplicadas a los ecosistemas de datos modernos',
      category: 'Fundamento Teórico',
      notes: [
        'Volumen: La escala o cantidad de datos generados en un activo digital (ej. nubes de puntos de millones de coordenadas espaciales).',
        'Velocidad: El ritmo al que se crean, procesan y analizan (pasando de informes manuales en PDF a flujos diarios o telemetría IoT en tiempo real).',
        'Variedad: La diversidad de formatos integrados en VDC: estructurados (bases de datos), semiestructurados (IFC, JSON) y no estructurados (videos, PDF).',
        'Veracidad: Confianza, limpieza y calidad de la información para evitar el principio GIGO ("Garbage In, Garbage Out") mediante auditorías en Power Query.',
        'Valor: La utilidad práctica y el impacto estratégico que aporta al negocio o a la investigación, mitigando sobrecostos críticos en obra física.'
      ]
    },
    {
      id: 'slide-governance',
      title: 'Arquitectura, Ciclo de Vida y Gobernanza del Dato',
      subtitle: 'El comportamiento dinámico y controlado del dato en sistemas técnicos',
      category: 'Fundamento Teórico',
      notes: [
        'Captura/Generación: Origen del dato mediante sensores en sitio, modelado 3D o integraciones automáticas.',
        'Almacenamiento y Procesamiento: Consolidación y ETL para limpiar metadatos anidados en el Entorno Común de Datos.',
        'Análisis/Consumo: Explotación y democratización mediante reportes e indicadores clave en Power BI.',
        'Preservación o Destrucción: Resguardo final bajo norma ISO 19650 para Facility Management o eliminación definitiva.'
      ]
    },
    {
      id: 'slide-interoperability',
      title: 'Interoperabilidad y Metadatos',
      subtitle: 'La clave para que diferentes plataformas intercambien información sin pérdida de significado',
      category: 'Fundamento Teórico',
      notes: [
        'Metadatos: Son los "datos sobre los datos", que describen detalladamente el origen, la propiedad, el formato y el significado semántico de la información.',
        'Estándares de Interoperabilidad: Formatos abiertos y comunes como IFC que garantizan el flujo de datos libre de barreras propietarias entre plataformas.',
        'Principio Fundamental de la Teoría: El valor latente de un dato no reside en su almacenamiento aislado, sino en su capacidad para ser conectado, interpretado y transformado en una acción precisa.'
      ]
    },
    {
      id: 'slide-viewer',
      title: 'Extracción de Parámetros de Modelos 3D',
      subtitle: 'Conexión bidireccional entre la base de datos IFC y los visuales de Power BI',
      category: 'Visualización Avanzada',
      notes: [
        'Relación Tridimensional: Power BI consume los esquemas de metadatos IFC extraídos de forma directa o indirecta desde herramientas como Revit.',
        'Filtrado Cruzado Activo: Al hacer clic en un elemento dentro del visor 3D, el modelo filtra automáticamente los gráficos de costos, plazos y huella de carbono correspondientes.',
        'El Rol del GUID: El Identificador Único Global (GUID) es la clave principal relacional que une de manera precisa la geometría del modelo con las bases de datos externas.'
      ]
    },
    {
      id: 'slide-dashboard',
      title: 'Cuadros de Mando y Control de Colisiones',
      subtitle: 'QA/QC automatizado y toma de decisiones en el comité de diseño (VDC)',
      category: 'Gestión de Proyectos',
      notes: [
        'Curvas de Avance (Curva S): Herramienta analítica visual para contrastar de manera continua el progreso programado (Línea de Base) con el avance real de montaje.',
        'Costo de Mitigación: Resolver una colisión o interferencia directamente en la etapa de diseño digital cuesta una fracción de lo que representaría solucionarla físicamente en obra.',
        'Control de Calidad Automatizado: La conexión entre Navisworks Clashes y Power BI sistematiza el seguimiento de incidencias, optimizando las sesiones de comité VDC.'
      ]
    },
    {
      id: 'slide-pipeline',
      title: 'Integración CDE y Extracción de Incidencias',
      subtitle: 'La centralización técnica de flujos mediante Autodesk Forma y BCF',
      category: 'Metodología Práctica',
      notes: [
        'CDE Centralizado (Autodesk Forma): Todo el flujo viviente del dato se centraliza y gestiona desde Autodesk Forma, actuando como el Entorno Común de Datos oficial del ecosistema.',
        'Extracción Directa (APIs): Consulta en la nube en tiempo real para recopilar datos de incidencias directamente del servidor sin archivos intermedios, agilizando el flujo hacia Power BI.',
        'Extracción con BCF: Uso del formato estándar BIM Collaboration Format para transferir incidencias, coordenadas y vistas de forma abierta e interoperable offline.'
      ]
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const activeSlideData = slides[currentSlide];

  return (
    <div className={`w-full flex flex-col ${isPresenting ? 'fixed inset-0 z-50 bg-slate-950 p-6 h-screen overflow-hidden bg-tech-dots gap-6' : 'space-y-6'}`}>
      
      {/* PRESENTATION CONTROL BAR */}
      <div className={`flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-950/90 backdrop-blur-md rounded-2xl border border-slate-900/80 shadow-2xl relative overflow-hidden shrink-0 ${
        isPresenting ? 'z-30 border-blue-500/10' : ''
      }`}>
        <div className="absolute top-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-blue-500/30 to-transparent" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2 bg-slate-900/40 rounded-xl border border-slate-800 flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/zGG36zhS/cropped-logo-mesh-estudio-2024-blanco.webp" 
              alt="Mesh Estudio" 
              className="h-6 w-auto object-contain" 
              referrerPolicy="no-referrer" 
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 tracking-[0.2em] bg-blue-500/10 px-2 py-0.5 rounded">
                Guía de Consulta
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                {settings.institution}
              </span>
            </div>
            <h1 className="text-xs font-bold text-slate-300 font-mono tracking-wide mt-0.5">
              {settings.courseName}
            </h1>
          </div>
        </div>

        {/* Presenter Utilities: Notes Toggle, Fullscreen */}
        <div className="flex items-center gap-3 relative z-10">
          {/* Speaker notes toggle */}
          <button
            id="toggle-presenter-notes"
            onClick={() => setShowPresenterNotes(!showPresenterNotes)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer border ${
              showPresenterNotes 
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                : 'bg-slate-900/30 border-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Conceptos Clave</span>
          </button>

          {/* Fullscreen Mode Toggle */}
          <button
            id="toggle-fullscreen"
            onClick={() => setIsPresenting(!isPresenting)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer border ${
              isPresenting 
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-blue-400/20 font-bold shadow-lg shadow-blue-500/15' 
                : 'bg-slate-900/30 border-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span>{isPresenting ? 'Salir' : 'Presentar'}</span>
          </button>
        </div>
      </div>

      {/* CORE PRESENTATION BODY GRID */}
      <div className={`grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch relative z-10 ${
        isPresenting ? 'flex-1 overflow-y-auto min-h-0 pr-1' : ''
      }`}>
        
        {/* LEFT/CENTER: Active Slide Canvas */}
        <div className={`flex flex-col bg-slate-950/60 border border-slate-900 rounded-3xl p-6 shadow-2xl relative min-h-[460px] ${
          showPresenterNotes ? 'xl:col-span-9' : 'xl:col-span-12'
        } transition-all duration-300`}>
          
          {/* Top subtle highlight */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
          
          {/* Slide Header Metatag */}
          <div className="flex items-center justify-between border-b border-slate-900 pb-3.5 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono uppercase bg-slate-900 text-slate-400 px-2.5 py-0.5 rounded border border-slate-800">
                MÓDULO {currentSlide + 1}
              </span>
              <span className="text-xs text-slate-400 font-medium tracking-wide">
                {activeSlideData.category}
              </span>
            </div>
            {/* Quick slide progress indicators */}
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-gradient-to-r from-blue-400 to-indigo-400 w-10' : 'bg-slate-800 hover:bg-slate-700 w-3'}`}
                />
              ))}
            </div>
          </div>

          {/* Slide Title */}
          <div className="mb-6 relative">
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 tracking-tight font-sans">
              {activeSlideData.title}
            </h2>
            <p className="text-sm text-slate-400 font-sans mt-1">
              {activeSlideData.subtitle}
            </p>
          </div>

          {/* Render Active Component based on slide index */}
          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                {currentSlide === 0 && (
                  <DIKWSimulator settings={settings} />
                )}
                {currentSlide === 1 && (
                  <DataTypology />
                )}
                {currentSlide === 2 && (
                  <DataDynamics />
                )}
                {currentSlide === 3 && (
                  <DataGovernance />
                )}
                {currentSlide === 4 && (
                  <DataInteroperability />
                )}
                {currentSlide === 5 && (
                  <BIMViewer />
                )}
                {currentSlide === 6 && (
                  <BIMDashboard />
                )}
                {currentSlide === 7 && (
                  <DataPipeline />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Presenter Navigation Toolbar */}
          <div className="mt-8 pt-4 border-t border-slate-900 flex items-center justify-between">
            <div className="text-[11px] text-slate-500 font-mono">
              MATERIA: <span className="text-slate-300 font-semibold">{settings.courseName}</span>
            </div>
            
            {/* Nav Arrows */}
            <div className="flex gap-2">
              <button
                id="prev-slide-btn"
                onClick={handlePrev}
                disabled={currentSlide === 0}
                className="p-2.5 rounded-lg border border-slate-900 bg-slate-950/60 hover:bg-slate-900/60 hover:border-slate-800 disabled:opacity-20 disabled:hover:bg-slate-950/60 text-slate-300 cursor-pointer transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="px-4 py-2 bg-slate-950 border border-slate-900 rounded-lg text-xs font-mono font-bold text-slate-400 flex items-center justify-center">
                {currentSlide + 1} / {slides.length}
              </span>

              <button
                id="next-slide-btn"
                onClick={handleNext}
                disabled={currentSlide === slides.length - 1}
                className="p-2.5 rounded-lg border border-slate-900 bg-slate-950/60 hover:bg-slate-900/60 hover:border-slate-800 disabled:opacity-20 disabled:hover:bg-slate-950/60 text-slate-300 cursor-pointer transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[10px] text-slate-600 font-mono hidden md:block tracking-wider">
              Navegar con <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px]">←</kbd> o <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px]">→</kbd>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: Study Guide Panel */}
        {showPresenterNotes && (
          <div className="xl:col-span-3 flex flex-col bg-slate-950/50 border border-slate-900 rounded-3xl p-4 shadow-2xl justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[40px] pointer-events-none" />
            <div>
              <div className="flex items-center gap-2 border-b border-slate-900 pb-2 mb-3">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                  Conceptos y Repaso
                </h3>
              </div>
              
              <div className="space-y-3.5 relative z-10">
                <div className="p-2.5 bg-blue-500/5 rounded-lg border border-blue-500/10 text-[10px] text-blue-400 leading-normal font-sans">
                  💡 <strong>Insumo Académico:</strong> Puntos clave y análisis conceptuales recomendados para el autoaprendizaje y repaso autónomo.
                </div>

                <div className="space-y-3">
                  {activeSlideData.notes.map((note, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-xs text-slate-400 leading-relaxed font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5" />
                      <p>{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-900 mt-4 space-y-2 relative z-10">
              <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Pregunta de Reflexión</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal font-sans">
                Análisis: ¿Cómo impacta la calidad de los metadatos de un modelo en la precisión de un tablero en Power BI? Recuerde que el principio GIGO (Garbage In, Garbage Out) aplica con especial rigor en la analítica de datos de construcción.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
