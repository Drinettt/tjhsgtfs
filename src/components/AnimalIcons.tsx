import type { Family } from '../lib/supabase';

interface AnimalIconsProps {
  families: Family[];
  selectedFamilies: Set<string>;
  onToggle: (id: string) => void;
  onFamilyClick: (familyId: string) => void;
}

export function AnimalSvg({ animal, color, size = 28 }: { animal: string; color: string; size?: number }) {
  switch (animal) {
    case 'sea_turtle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="32" cy="32" rx="14" ry="11" fill={color} />
          <ellipse cx="32" cy="32" rx="10" ry="7.5" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
          <path d="M26 30 L32 24 L38 30 L36 38 L28 38 Z" fill="rgba(0,0,0,0.12)" />
          <line x1="32" y1="24" x2="32" y2="38" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
          <line x1="24" y1="31" x2="40" y2="31" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
          <ellipse cx="16" cy="26" rx="7" ry="4" fill={color} transform="rotate(-35 16 26)" />
          <ellipse cx="48" cy="26" rx="7" ry="4" fill={color} transform="rotate(35 48 26)" />
          <ellipse cx="17" cy="40" rx="6" ry="3.5" fill={color} transform="rotate(35 17 40)" />
          <ellipse cx="47" cy="40" rx="6" ry="3.5" fill={color} transform="rotate(-35 47 40)" />
          <ellipse cx="32" cy="20" rx="5" ry="6" fill={color} />
          <circle cx="30" cy="19" r="1.5" fill="rgba(0,0,0,0.7)" />
          <circle cx="34" cy="19" r="1.5" fill="rgba(0,0,0,0.7)" />
          <circle cx="30.5" cy="18.5" r="0.5" fill="rgba(255,255,255,0.9)" />
          <circle cx="34.5" cy="18.5" r="0.5" fill="rgba(255,255,255,0.9)" />
          <path d="M29 22 Q32 24 35 22" stroke="rgba(0,0,0,0.3)" strokeWidth="1" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="47" rx="3" ry="5" fill={color} />
          <ellipse cx="16" cy="26" rx="4" ry="2" fill="rgba(255,255,255,0.18)" transform="rotate(-35 16 26)" />
          <ellipse cx="48" cy="26" rx="4" ry="2" fill="rgba(255,255,255,0.18)" transform="rotate(35 48 26)" />
        </svg>
      );

    case 'elephant':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="34" cy="38" rx="18" ry="14" fill={color} />
          <circle cx="26" cy="26" r="14" fill={color} />
          <path d="M20 39 Q13 46 14 54 Q15 58 19 56 Q21 54 20 49 L22 43" fill={color} />
          <path d="M30 40 Q27 48 28 54 Q29 58 33 56 Q35 54 33 49 L31 43" fill={color} />
          <path d="M38 40 Q41 48 40 54 Q39 58 43 56 Q45 54 43 49 L41 43" fill={color} />
          <path d="M47 40 Q51 46 50 53 Q49 57 52 56 Q55 54 53 48 L50 42" fill={color} />
          <ellipse cx="18" cy="24" rx="6" ry="4.5" fill={color} />
          <path d="M17 22 Q13 11 16 9 Q19 8 19 15" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
          <path d="M22 21 Q21 10 24 8 Q27 7 26 14" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
          <ellipse cx="18" cy="24" rx="4" ry="3" fill="rgba(255,180,150,0.35)" />
          <circle cx="23" cy="23" r="2.5" fill="rgba(0,0,0,0.7)" />
          <circle cx="23.8" cy="22.2" r="0.8" fill="rgba(255,255,255,0.9)" />
          <path d="M20 30 Q17 40 15 44 Q13 48 15 53" stroke={color} strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M15 53 Q13 57 17 58" stroke={color} strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="26" cy="31" rx="5" ry="3" fill="rgba(255,180,150,0.25)" />
          <path d="M23 35 Q26 37 29 35" stroke="rgba(0,0,0,0.25)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <ellipse cx="34" cy="38" rx="10" ry="7" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        </svg>
      );

    case 'raccoon':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="32" cy="36" rx="18" ry="14" fill={color} />
          <ellipse cx="32" cy="28" rx="16" ry="14" fill={color} />
          <path d="M18 19 Q14 7 20 9 Q24 10 22 20" fill={color} />
          <path d="M19 19 Q16 8 20 9 Q23 11 22 19" fill="rgba(0,0,0,0.22)" />
          <path d="M46 19 Q50 7 44 9 Q40 10 42 20" fill={color} />
          <path d="M45 19 Q48 8 44 9 Q41 11 42 19" fill="rgba(0,0,0,0.22)" />
          <ellipse cx="22" cy="27" rx="8" ry="6.5" fill="rgba(25,15,8,0.55)" />
          <ellipse cx="42" cy="27" rx="8" ry="6.5" fill="rgba(25,15,8,0.55)" />
          <ellipse cx="32" cy="21" rx="9" ry="5" fill="rgba(255,255,255,0.22)" />
          <circle cx="22" cy="27" r="4" fill="rgba(12,8,4,0.9)" />
          <circle cx="42" cy="27" r="4" fill="rgba(12,8,4,0.9)" />
          <circle cx="23.3" cy="25.7" r="1.3" fill="rgba(255,255,255,0.95)" />
          <circle cx="43.3" cy="25.7" r="1.3" fill="rgba(255,255,255,0.95)" />
          <ellipse cx="32" cy="36" rx="5.5" ry="4" fill="rgba(200,180,155,0.45)" />
          <circle cx="32" cy="35" r="3" fill="rgba(25,15,8,0.45)" />
          <circle cx="30.8" cy="34" r="1.1" fill="rgba(255,255,255,0.28)" />
          <path d="M27 39 Q32 42 37 39" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M10 29 Q6 27 7 31 Q8 35 11 33" fill="rgba(210,195,170,0.45)" />
          <path d="M54 29 Q58 27 57 31 Q56 35 53 33" fill="rgba(210,195,170,0.45)" />
          <path d="M19 40 Q12 45 14 51 Q16 56 21 52 Q21 47 23 42" stroke={color} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M45 40 Q52 45 50 51 Q48 56 43 52 Q43 47 41 42" stroke={color} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M32 49 Q29 54 27 57" stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M32 49 Q35 54 37 57" stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'dog':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="32" cy="39" rx="17" ry="13" fill={color} />
          <circle cx="32" cy="24" r="15" fill={color} />
          <path d="M18 17 Q12 5 17 7 Q21 8 20 18" fill={color} />
          <path d="M18 17 Q13 6 17 7 Q20 9 20 17" fill="rgba(255,200,170,0.38)" />
          <path d="M46 17 Q52 5 47 7 Q43 8 44 18" fill={color} />
          <path d="M46 17 Q51 6 47 7 Q44 9 44 17" fill="rgba(255,200,170,0.38)" />
          <ellipse cx="32" cy="31" rx="8" ry="5.5" fill="rgba(255,200,170,0.42)" />
          <circle cx="26" cy="22" r="3.2" fill="rgba(12,8,4,0.85)" />
          <circle cx="38" cy="22" r="3.2" fill="rgba(12,8,4,0.85)" />
          <circle cx="27.3" cy="20.7" r="1.1" fill="rgba(255,255,255,0.95)" />
          <circle cx="39.3" cy="20.7" r="1.1" fill="rgba(255,255,255,0.95)" />
          <ellipse cx="32" cy="29" rx="5" ry="3.8" fill="rgba(200,120,100,0.55)" />
          <circle cx="32" cy="28.5" r="2.5" fill="rgba(25,8,8,0.5)" />
          <circle cx="30.8" cy="27.5" r="0.9" fill="rgba(255,255,255,0.25)" />
          <path d="M28 33 Q32 36 36 33" stroke="rgba(0,0,0,0.35)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M19 41 Q11 45 12 53 Q13 58 18 56 Q20 51 21 45" stroke={color} strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M28 43 Q26 51 27 56 Q28 59 32 58 Q34 56 32 51 L30 45" fill={color} />
          <path d="M36 43 Q38 51 37 56 Q36 59 40 58 Q42 56 40 51 L38 45" fill={color} />
          <path d="M45 41 Q53 45 52 53 Q51 58 46 56 Q44 51 43 45" stroke={color} strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M47 37 Q55 35 57 29 Q55 24 50 29" stroke={color} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <ellipse cx="32" cy="24" rx="8" ry="6" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        </svg>
      );

    default:
      return <div style={{ width: size, height: size, background: color, borderRadius: '50%' }} />;
  }
}

export const ANIMAL_NAMES: Record<string, string> = {
  sea_turtle: 'Jūros vėžlys',
  elephant: 'Dramblys',
  raccoon: 'Meškėnas',
  dog: 'Šuo',
};

export default function AnimalIcons({ families, selectedFamilies, onToggle, onFamilyClick }: AnimalIconsProps) {
  const totalUnique = new Set(families.flatMap((f) => f.visited_countries)).size;
  const totalCountries = 195;

  return (
    <div className="flex flex-col gap-2">
      {families.map((family) => {
        const isSelected = selectedFamilies.has(family.id);
        const count = family.visited_countries.length;
        return (
          <div key={family.id} className="flex items-stretch gap-1.5">
            <button
              onClick={() => onToggle(family.id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group pointer-events-auto flex-1"
              style={{
                background: isSelected ? `${family.color}1a` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isSelected ? family.color + '44' : 'rgba(255,255,255,0.07)'}`,
              }}
              title={family.members.join(', ')}
            >
              <div
                className="flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ filter: isSelected ? 'none' : 'grayscale(0.7) opacity(0.4)' }}
              >
                <AnimalSvg animal={family.animal} color={family.color} size={30} />
              </div>
              <div className="flex flex-col items-start min-w-0 flex-1">
                <span
                  className="text-xs font-medium leading-tight"
                  style={{ color: isSelected ? family.color : 'rgba(255,255,255,0.35)' }}
                >
                  {ANIMAL_NAMES[family.animal] ?? family.name}
                </span>
                <span className="text-white/25 text-[10px] leading-tight truncate max-w-[100px]">
                  {family.members.join(', ')}
                </span>
              </div>
              <span
                className="text-xs font-semibold tabular-nums flex-shrink-0"
                style={{ color: isSelected ? family.color + 'cc' : 'rgba(255,255,255,0.2)' }}
              >
                {count}
              </span>
            </button>
            <button
              onClick={() => onFamilyClick(family.id)}
              className="px-2.5 rounded-xl transition-all duration-200 pointer-events-auto flex items-center justify-center"
              style={{
                background: isSelected ? `${family.color}15` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isSelected ? family.color + '33' : 'rgba(255,255,255,0.07)'}`,
              }}
              title="Prideti šalį"
            >
              <svg
                width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                style={{ color: isSelected ? family.color : 'rgba(255,255,255,0.25)' }}
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
        );
      })}

      <div
        className="mt-1 px-3 py-2.5 rounded-xl"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <p className="text-white/25 text-[10px] tracking-widest uppercase mb-1">Visa šeimyna</p>
        <p className="text-white/70 text-sm font-light">
          <span className="text-white font-semibold">{totalUnique}</span>
          <span className="text-white/30"> / {totalCountries} šalių</span>
        </p>
      </div>
    </div>
  );
}
