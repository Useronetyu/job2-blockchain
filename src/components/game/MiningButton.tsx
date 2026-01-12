import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Coins, Zap } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  value: number;
}

export const MiningButton = () => {
  const { click, clickPower, clickMultiplier, coins, diamonds } = useGameStore();
  const { playClick } = useSoundEffects();
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isPressed, setIsPressed] = useState(false);

  const power = clickPower * clickMultiplier;
  const diamondBonus = 1 + (diamonds * 0.1);
  const totalPower = Math.floor(power * diamondBonus);

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    click();
    playClick();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x,
      y,
      value: totalPower,
    };

    setParticles(prev => [...prev, newParticle]);

    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== newParticle.id));
    }, 1000);
  }, [click, playClick, totalPower]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Stats Display */}
      <div className="mb-6 text-center">
        <motion.div
          key={coins}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="flex items-center justify-center gap-2 text-3xl font-bold text-foreground md:text-4xl"
        >
          <Coins className="h-8 w-8 text-gold md:h-10 md:w-10" />
          <span>{Math.floor(coins).toLocaleString()}</span>
        </motion.div>
        <p className="mt-1 text-sm text-muted-foreground">
          +{totalPower} per click
        </p>
      </div>

      {/* Mining Button */}
      <motion.button
        onClick={handleClick}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
        whileTap={{ scale: 0.95 }}
        className="mining-button mining-button-glow relative h-40 w-40 cursor-pointer md:h-52 md:w-52"
      >
        <motion.div
          animate={{ scale: isPressed ? 0.95 : 1 }}
          transition={{ duration: 0.1 }}
          className="absolute inset-0 flex items-center justify-center rounded-full gradient-premium"
        >
          <div className="flex flex-col items-center text-primary-foreground">
            <Zap className="mb-1 h-12 w-12 md:h-16 md:w-16" />
            <span className="text-lg font-bold md:text-xl">MINE</span>
          </div>
        </motion.div>

        {/* Floating Particles */}
        <AnimatePresence>
          {particles.map(particle => (
            <motion.div
              key={particle.id}
              initial={{ 
                x: particle.x - 20, 
                y: particle.y - 10, 
                opacity: 1, 
                scale: 1 
              }}
              animate={{ 
                y: particle.y - 120, 
                opacity: 0, 
                scale: 0.5 
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="pointer-events-none absolute text-lg font-bold text-gold md:text-xl"
            >
              +{particle.value}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.button>

      {/* Power Indicator */}
      {diamonds > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2"
        >
          <span className="text-lg">💎</span>
          <span className="text-sm font-medium text-accent-foreground">
            {diamonds} Diamonds = +{Math.floor(diamonds * 10)}% Bonus
          </span>
        </motion.div>
      )}
    </div>
  );
};
