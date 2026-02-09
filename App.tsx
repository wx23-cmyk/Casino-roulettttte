
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import RouletteWheel from './components/RouletteWheel';
import SettingsModal from './components/SettingsModal';
import WinnerModal from './components/WinnerModal';
import { Prize, PrizeList } from './types';

const INITIAL_PRIZES: PrizeList = [
  { id: 1, name: "1st: Jackpot!", color: "#D40000" }, // Deep Red
  { id: 2, name: "2nd: Gold Bar", color: "#FFD700" }, // Gold
  { id: 3, name: "3rd: Luxury Bag", color: "#D40000" },
  { id: 4, name: "4th: Coffee Coupon", color: "#FFD700" },
  { id: 5, name: "5th: Better Luck", color: "#D40000" },
  { id: 6, name: "6th: Small Candy", color: "#FFD700" },
];

const App: React.FC = () => {
  const [prizes, setPrizes] = useState<PrizeList>(INITIAL_PRIZES);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<Prize | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const spin = useCallback(() => {
    if (isSpinning) return;

    setWinner(null);
    setIsSpinning(true);

    // Calculate random spin
    // 6 slots, each is 60 degrees.
    const randomDegree = Math.floor(Math.random() * 360);
    const extraSpins = 5 + Math.floor(Math.random() * 5); // 5 to 10 full circles
    const totalRotation = rotation + (extraSpins * 360) + randomDegree;
    
    setRotation(totalRotation);

    // Animation takes 5 seconds (matched in RouletteWheel component)
    setTimeout(() => {
      setIsSpinning(false);
      
      // Calculate which slice landed on top (roughly 270 degrees in SVG)
      // The actual landing index depends on current rotation % 360
      const actualRotation = totalRotation % 360;
      // We want to find which segment is at the 'pointer' position (usually 0 or 270 degrees)
      // Our wheel is drawn starting from 0. 
      // If we rotate clockwise, the item at 0 degree moves to the right.
      // The winner is determined by (360 - actualRotation) / 60
      const sliceSize = 360 / 6;
      const winnerIndex = Math.floor(((360 - (actualRotation % 360)) % 360) / sliceSize);
      const selectedWinner = prizes[winnerIndex];
      
      setWinner(selectedWinner);
      triggerConfetti();
    }, 5000);
  }, [isSpinning, rotation, prizes]);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#FFD700 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <motion.h1 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="casino-font text-5xl md:text-7xl text-[#FFD700] mb-8 text-center drop-shadow-[0_5px_15px_rgba(255,215,0,0.5)] uppercase italic tracking-widest"
      >
        Jackpot Roulette
      </motion.h1>

      <div className="relative z-10 flex flex-col items-center">
        <RouletteWheel 
          prizes={prizes} 
          rotation={rotation} 
          isSpinning={isSpinning} 
        />

        <div className="mt-12 flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={spin}
            disabled={isSpinning}
            className={`casino-font px-12 py-4 rounded-full text-3xl font-bold shadow-[0_10px_0_#800000] border-4 border-[#FFD700] transition-all
              ${isSpinning ? 'bg-gray-600 border-gray-400 cursor-not-allowed text-gray-400 opacity-50' : 'bg-[#D40000] text-white hover:bg-[#FF0000]'}`}
          >
            {isSpinning ? '회전 중...' : 'GO!'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSettingsOpen(true)}
            disabled={isSpinning}
            className="p-4 bg-[#FFD700] text-[#1a1a1a] rounded-full shadow-[0_5px_0_#b8860b] border-2 border-white hover:bg-[#ffea00] transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal 
            prizes={prizes} 
            setPrizes={setPrizes} 
            onClose={() => setIsSettingsOpen(false)} 
          />
        )}
        {winner && !isSpinning && (
          <WinnerModal 
            winner={winner} 
            onClose={() => setWinner(null)} 
          />
        )}
      </AnimatePresence>

      <footer className="absolute bottom-4 text-gray-500 text-sm italic">
        * 공정한 Math.random() 기반으로 당첨자가 선정됩니다.
      </footer>
    </div>
  );
};

export default App;
