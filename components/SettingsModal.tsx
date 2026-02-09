
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Prize, PrizeList } from '../types';

interface SettingsModalProps {
  prizes: PrizeList;
  setPrizes: (prizes: PrizeList) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ prizes, setPrizes, onClose }) => {
  const [localPrizes, setLocalPrizes] = useState<PrizeList>([...prizes] as PrizeList);

  const handleChange = (index: number, name: string) => {
    const updated = [...localPrizes] as PrizeList;
    updated[index].name = name;
    setLocalPrizes(updated);
  };

  const handleSave = () => {
    setPrizes(localPrizes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-[#2d2d2d] border-4 border-[#FFD700] rounded-2xl w-full max-w-md overflow-hidden shadow-[0_0_30px_rgba(255,215,0,0.4)]"
      >
        <div className="bg-[#D40000] p-4 text-center">
          <h2 className="casino-font text-3xl text-white">상품 설정 (PRIZE CONFIG)</h2>
        </div>
        
        <div className="p-6 space-y-4">
          {localPrizes.map((prize, idx) => (
            <div key={prize.id} className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shadow-inner"
                style={{ backgroundColor: prize.color }}
              >
                {idx + 1}
              </div>
              <input
                type="text"
                value={prize.name}
                onChange={(e) => handleChange(idx, e.target.value)}
                className="flex-1 bg-[#1a1a1a] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#FFD700] transition-colors"
                placeholder={`${idx + 1}등 상품명을 입력하세요`}
              />
            </div>
          ))}
        </div>

        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-700 text-white rounded-xl font-bold hover:bg-gray-600 transition-colors"
          >
            취소 (Close)
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-[#FFD700] text-[#1a1a1a] rounded-xl font-bold hover:bg-[#ffea00] transition-colors"
          >
            저장 (Save)
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsModal;
