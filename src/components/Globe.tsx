import { useEffect, useRef, useState } from 'react';
import { GlobeEngine } from '../lib/engine';
import { getFamilies, type Family } from '../lib/supabase';
import AnimalIcons from './AnimalIcons';

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GlobeEngine | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [families, setFamilies] = useState<Family[]>([]);
  const [selectedFamilies, setSelectedFamilies] = useState<Set<string>>(new Set());

  useEffect(() => {
    getFamilies().then((data) => {
      setFamilies(data);
      setSelectedFamilies(new Set(data.map((f) => f.id)));
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new GlobeEngine(canvas, {
      onCountryHover: setHoveredCountry,
      onLoadStart: () => setIsLoading(true),
      onLoadEnd: () => setIsLoading(false),
    });
    engineRef.current = engine;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        engine.setSize(width, height);
      }
    });
    observer.observe(canvas.parentElement!);

    return () => {
      observer.disconnect();
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || families.length === 0) return;
    const visible = families.filter((f) => selectedFamilies.has(f.id));
    engine.setFamilies(visible);
  }, [families, selectedFamilies]);

  function handleToggle(id: string) {
    setSelectedFamilies((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ cursor: 'grab' }}
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-blue-400/30 border-t-blue-400 animate-spin" />
            <p className="text-blue-300/70 text-sm font-light tracking-widest uppercase">
              Kraunama...
            </p>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-8 pointer-events-none">
        <div
          className="transition-all duration-300 ease-out"
          style={{
            opacity: hoveredCountry ? 1 : 0,
            transform: hoveredCountry ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          <div className="px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl flex items-center gap-2">
            {hoveredCountry === 'Lietuva' && (
              <span className="text-xl">🇱🇹</span>
            )}
            <p className="text-white/90 text-sm font-light tracking-wider">
              {hoveredCountry}
            </p>
          </div>
        </div>
      </div>

      {families.length > 0 && (
        <div className="absolute top-20 left-6 flex flex-col gap-1">
          <p className="text-white/20 text-[10px] font-light tracking-widest uppercase mb-1 pl-1">
            Šeimos
          </p>
          <AnimalIcons
            families={families}
            selectedFamilies={selectedFamilies}
            onToggle={handleToggle}
          />
        </div>
      )}

      <div className="absolute bottom-6 right-6 flex flex-col gap-1.5 pointer-events-none">
        <p className="text-white/25 text-xs font-light tracking-widest text-right">LAIKYKITE IR SUKITE</p>
        <p className="text-white/25 text-xs font-light tracking-widest text-right">SLINKITE PRIARTINTI</p>
      </div>
    </div>
  );
}
