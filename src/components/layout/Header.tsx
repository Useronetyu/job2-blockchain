import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Volume2, VolumeX, Coins, Diamond, TrendingUp } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { Achievements } from '@/components/game/Achievements';

export const Header = () => {
  const { coins, diamonds, soundEnabled, toggleSound, tradingBots } = useGameStore();
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress] = useState('0x1234...5678');

  const passiveIncome = tradingBots.reduce((t, b) => t + b.baseRate * b.owned, 0);

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-xl border-b border-border/50 safe-bottom">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-premium">
              <Coins className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display text-lg font-bold text-foreground">WealthVerse</h1>
            </div>
          </div>

          {/* Stats - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-2">
              <Coins className="h-4 w-4 text-gold" />
              <span className="font-semibold text-foreground">{Math.floor(coins).toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-2">
              <Diamond className="h-4 w-4 text-bronze" />
              <span className="font-semibold text-foreground">{diamonds}</span>
            </div>
            {passiveIncome > 0 && (
              <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="font-semibold text-green-600">+{passiveIncome}/s</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Achievements Button */}
            <Achievements />
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleSound}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground"
            >
              {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setWalletConnected(!walletConnected)}
              className={`hidden sm:flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-medium transition-all ${
                walletConnected
                  ? 'bg-secondary text-foreground'
                  : 'gradient-premium text-primary-foreground shadow-card'
              }`}
            >
              <Wallet className="h-4 w-4" />
              <span>{walletConnected ? walletAddress : 'Connect Wallet'}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
};
