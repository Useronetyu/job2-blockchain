import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';

export const usePassiveIncome = () => {
  const { tradingBots, addCoins, diamonds } = useGameStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const calculateIncome = () => {
      const baseIncome = tradingBots.reduce((total, bot) => {
        return total + (bot.baseRate * bot.owned);
      }, 0);
      // Diamonds provide permanent 10% bonus per diamond
      const diamondBonus = 1 + (diamonds * 0.1);
      return Math.floor(baseIncome * diamondBonus);
    };

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    const income = calculateIncome();
    if (income > 0) {
      intervalRef.current = setInterval(() => {
        addCoins(income);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [tradingBots, diamonds, addCoins]);
};
