import React, { useState, useMemo } from 'react';
import { Trophy, AlertTriangle, CheckCircle, RotateCcw, Shield, Sword, Wand2, Target, Heart } from 'lucide-react';

// 이미지 데이터를 기반으로 한 티어 점수 테이블
const TIER_DATA = [
  { tier: "마/그/챌", top: 31, jng: 30, mid: 33, ad: 31, sup: 28 },
  { tier: "다이아1", top: 30, jng: 28, mid: 31, ad: 29, sup: 27 },
  { tier: "다이아2", top: 29, jng: 27, mid: 30, ad: 27, sup: 26 },
  { tier: "다이아3", top: 27, jng: 26, mid: 29, ad: 25, sup: 25 },
  { tier: "다이아4", top: 25, jng: 25, mid: 28, ad: 23, sup: 24 },
  { tier: "에메랄드1", top: 24, jng: 24, mid: 26, ad: 21, sup: 23 },
  { tier: "에메랄드2", top: 22, jng: 22, mid: 25, ad: 19, sup: 22 },
  { tier: "에메랄드3", top: 22, jng: 20, mid: 23, ad: 18, sup: 21 },
  { tier: "에메랄드4", top: 21, jng: 18, mid: 22, ad: 17, sup: 20 },
  { tier: "플래티넘1", top: 20, jng: 17, mid: 20, ad: 15, sup: 19 },
  { tier: "플래티넘2", top: 20, jng: 16, mid: 18, ad: 14, sup: 18 },
  { tier: "플래티넘3", top: 19, jng: 14, mid: 16, ad: 13, sup: 17 },
  { tier: "플래티넘4", top: 16, jng: 13, mid: 15, ad: 12, sup: 16 },
  { tier: "골드1", top: 14, jng: 12, mid: 14, ad: 11, sup: 15 },
  { tier: "골드2", top: 13, jng: 10, mid: 12, ad: 10, sup: 14 },
  { tier: "골드3", top: 11, jng: 9, mid: 11, ad: 9, sup: 13 },
  { tier: "골드4", top: 10, jng: 8, mid: 10, ad: 8, sup: 12 },
  { tier: "실버1", top: 8, jng: 7, mid: 9, ad: 7, sup: 11 },
  { tier: "실버2", top: 7, jng: 6, mid: 8, ad: 6, sup: 10 },
  { tier: "실버3", top: 6, jng: 5, mid: 7, ad: 5, sup: 9 },
  { tier: "실버4", top: 5, jng: 4, mid: 6, ad: 4, sup: 7 },
  { tier: "브론즈1 이하", top: 4, jng: 3, mid: 5, ad: 3, sup: 6 },
];

const POSITIONS = [
  { id: 'top', name: 'TOP', icon: <Sword size={20} className="text-red-400" />, label: '탑' },
  { id: 'jng', name: 'JUG', icon: <Target size={20} className="text-emerald-400" />, label: '정글' },
  { id: 'mid', name: 'MID', icon: <Wand2 size={20} className="text-blue-400" />, label: '미드' },
  { id: 'ad', name: 'ADC', icon: <Shield size={20} className="text-amber-400" />, label: '원딜' },
  { id: 'sup', name: 'SUP', icon: <Heart size={20} className="text-pink-400" />, label: '서폿' }
];

const MAX_POINTS = 74;

export default function App() {
  const [selections, setSelections] = useState({
    top: TIER_DATA[TIER_DATA.length - 1],
    jng: TIER_DATA[TIER_DATA.length - 1],
    mid: TIER_DATA[TIER_DATA.length - 1],
    ad: TIER_DATA[TIER_DATA.length - 1],
    sup: TIER_DATA[TIER_DATA.length - 1]
  });

  const totalPoints = useMemo(() => {
    return POSITIONS.reduce((acc, pos) => acc + selections[pos.id][pos.id], 0);
  }, [selections]);

  const isExceeded = totalPoints > MAX_POINTS;

  const handleSelect = (posId, tierName) => {
    const tierObject = TIER_DATA.find(t => t.tier === tierName);
    setSelections(prev => ({ ...prev, [posId]: tierObject }));
  };

  const resetAll = () => {
    const minTier = TIER_DATA[TIER_DATA.length - 1];
    setSelections({
      top: minTier, jng: minTier, mid: minTier, ad: minTier, sup: minTier
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 font-sans sm:p-8">
      {/* 대회 브랜딩 헤더 */}
      <header className="max-w-2xl mx-auto mb-8 text-center">
        <div className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest text-cyan-400 border border-cyan-400/30 rounded-full bg-cyan-950/20 uppercase">
          E-Sports Championship
        </div>
        <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
          BEGA <span className="text-cyan-500">멸망전</span>
        </h1>
        <p className="mt-2 text-slate-400 text-sm font-medium">TEAM COMPOSITION CALCULATOR</p>
      </header>

      <main className="max-w-xl mx-auto space-y-6">
        {/* 스코어보드 섹션 */}
        <section className={`relative overflow-hidden rounded-3xl border transition-all duration-500 p-8 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] ${isExceeded ? 'bg-red-950/30 border-red-500/50' : 'bg-slate-900/50 border-white/10'}`}>
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase">Team Total Score</span>
            <button 
              onClick={resetAll}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
            >
              <RotateCcw size={14} /> RESET
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className={`text-7xl font-black italic tracking-tighter transition-colors duration-500 ${isExceeded ? 'text-red-500' : 'text-cyan-400'}`}>
                {totalPoints.toString().padStart(2, '0')}
              </span>
              <span className="text-2xl font-bold text-slate-600">/ {MAX_POINTS}</span>
            </div>
            
            <div className={`flex flex-col items-end animate-pulse`}>
              {isExceeded ? (
                <div className="flex items-center gap-2 text-red-500 font-black italic">
                  <AlertTriangle size={24} />
                  <span>OVER LIMIT</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-cyan-500 font-black italic">
                  <CheckCircle size={24} />
                  <span>AVAILABLE</span>
                </div>
              )}
            </div>
          </div>

          {/* 프로그레스 바 */}
          <div className="mt-8 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-700 ease-in-out ${isExceeded ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]'}`}
              style={{ width: `${Math.min((totalPoints / MAX_POINTS) * 100, 100)}%` }}
            ></div>
          </div>
        </section>

        {/* 선수 선택 리스트 */}
        <div className="grid gap-4">
          {POSITIONS.map((pos) => (
            <div key={pos.id} className="group relative flex flex-col p-4 bg-slate-900/40 border border-white/5 rounded-2xl transition-all hover:bg-slate-900/60 hover:border-cyan-500/30">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 rounded-xl border border-white/5 group-hover:border-cyan-500/30 transition-colors">
                    {pos.icon}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-500 tracking-widest">{pos.name}</h3>
                    <p className="text-sm font-bold text-slate-200">{pos.label}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-medium block mb-0.5">Points</span>
                  <span className="text-xl font-black italic text-cyan-400">
                    {selections[pos.id][pos.id]}
                  </span>
                </div>
              </div>
              
              <div className="relative">
                <select
                  value={selections[pos.id].tier}
                  onChange={(e) => handleSelect(pos.id, e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 text-slate-200 rounded-xl px-4 py-3 text-sm font-bold appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all hover:border-white/20"
                >
                  {TIER_DATA.map((t) => (
                    <option key={t.tier} value={t.tier} className="bg-slate-950 text-white">
                      {t.tier} — {t[pos.id]}P
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1l5 5 5-5"/></svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 푸터 정보 */}
        <footer className="pt-8 pb-12 text-center">
          <div className="flex items-center justify-center gap-4 mb-4 grayscale opacity-30">
            <Trophy size={20} />
            <div className="h-4 w-px bg-slate-700"></div>
            <span className="text-xs font-bold tracking-widest">BEGA OFFICIAL APP</span>
          </div>
          <p className="text-slate-600 text-[10px] uppercase tracking-tighter">
            © 2026 BEGA ENTERTAINMENT. ALL RIGHTS RESERVED.
          </p>
        </footer>
      </main>

      {/* 모바일 하단 플로팅 바 (선택사항) */}
      <div className={`fixed bottom-0 left-0 right-0 p-4 transition-transform duration-500 transform translate-y-0 sm:hidden z-20 ${isExceeded ? 'translate-y-0' : 'translate-y-full'}`}>
         <div className="bg-red-600 text-white py-3 px-6 rounded-2xl shadow-2xl flex items-center justify-between font-black italic italic italic">
            <span>MAX POINTS EXCEEDED!</span>
            <span>{totalPoints} / {MAX_POINTS}</span>
         </div>
      </div>
    </div>
  );
}