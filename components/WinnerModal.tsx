
import React from 'react';
import { motion } from 'framer-motion';
import { Prize } from '../types';

interface WinnerModalProps {
  winner: Prize;
  onClose: () => void;
}

const WinnerModal: React.FC<WinnerModalProps> = ({ winner, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
      <motion.div
        initial={{ scale: 0, rotateY: 180, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0, rotateY: -180, opacity: 0 }}
        transition={{ type: "spring", damping: 12, stiffness: 100 }}
        className="relative group perspective-1000"
      >
        {/* Shine background effect */}
        <div className="absolute inset-0 bg-[#FFD700] rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
        
        <div className="relative bg-[#1a1a1a] border-8 border-[#FFD700] rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="casino-font text-4xl text-[#FFD700] mb-2 drop-shadow-lg"
          >
            CONGRATULATIONS!
          </motion.div>
          
          <h3 className="text-white text-2xl mb-8 opacity-80 uppercase tracking-widest">당첨을 축하합니다!</h3>
          
          <motion.div 
            className="text-6xl md:text-8xl casino-font mb-10 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-[0_4px_10px_rgba(255,255,255,0.3)]"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
          >
            {winner.name}
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "#D40000", color: "#FFF" }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="px-12 py-4 bg-[#FFD700] text-black rounded-full text-2xl casino-font shadow-xl"
          >
            닫기 (CLOSE)
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default WinnerModal;
