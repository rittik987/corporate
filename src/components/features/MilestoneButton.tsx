import React from 'react';
import { Category } from '@/types';

interface MilestoneButtonProps {
  category: Category;
  isActive: boolean;
  onClick: () => void;
}

const MilestoneButton: React.FC<MilestoneButtonProps> = ({ category, isActive, onClick }) => {
  return (
    <button
      className={`milestone-block flex flex-col items-center justify-center p-6 rounded-xl shadow-lg transition-all duration-300 cursor-pointer w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(16.66%-1.5rem)] min-h-[140px] ${
        isActive
          ? 'bg-[--color-primary] text-white border border-[--color-primary]/20 active'
          : 'bg-white text-[--color-dark-charcoal] border border-gray-200 hover:border-[--color-primary] hover:text-[--color-primary]'
      }`}
      onClick={onClick}
    >
      <span className="material-symbols-outlined text-4xl mb-2">{category.icon}</span>
      <span className="text-lg font-bold font-heading text-center">{category.name}</span>
    </button>
  );
};

export default MilestoneButton;