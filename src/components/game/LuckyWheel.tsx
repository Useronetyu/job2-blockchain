import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';

const WHEEL_SEGMENTS = [
  { label: '100', value: 100, color: 'hsl(28, 73%, 31%)' },
  { label: '500', value: 500, color: 'hsl(43, 74%, 49%)' },
  { label: '50', value: 50, color: 'hsl(28, 60%, 45%)' },
  { label: '1K', value: 1000, color: 'hsl(45, 93%, 58%)' },
  { label: '💎', value: -1, color: 'hsl(28, 73%, 31%)' },
  { label: '250', value: 250, color: 'hsl(43, 74%, 49%)' },
  { label: '2K', value: 2000, color: 'hsl(28, 60%, 45%)' },
  { label: '75', value: 75, color: 'hsl(45, 93%, 58%)' },
];

export const LuckyWheel = () => {
  const { spinTokens, useSpin, addCoins, addDiamonds } = useGameStore();
  const { playSpin, playSuccess } = useSoundEffects();
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [tickerActive, setTickerActive] = useState(false);

  const segmentAngle = 360 / WHEEL_SEGMENTS.length;

  const handleSpin = () => {
    if (isSpinning || !useSpin()) return;

    setIsSpinning(true);
    setResult(null);
    playSpin();

    // Random number of full rotations (5-10) plus random segment
    const fullRotations = 5 + Math.floor(Math.random() * 5);
    const randomSegment = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const targetRotation = fullRotations * 360 + randomSegment * segmentAngle + segmentAngle / 2;

    setRotation(prev => prev + targetRotation);

    // Ticker animation during spin
    const tickerInterval = setInterval(() => {
      setTickerActive(prev => !prev);
    }, 100);

    // Calculate win after animation
    setTimeout(() => {
      clearInterval(tickerInterval);
      setTickerActive(false);
      setIsSpinning(false);
      
      const winner = WHEEL_SEGMENTS[randomSegment];
      if (winner.value === -1) {
        addDiamonds(1);
        setResult('💎 Diamond!');
      } else {
        addCoins(winner.value);
        setResult(`+${winner.value} Coins!`);
      }
      playSuccess();
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative mb-6">
        {/* Ticker Arrow */}
        <motion.div
          animate={{ y: tickerActive ? 4 : 0 }}
          className="absolute -top-2 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="h-0 w-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-bronze" />
        </motion.div>

        {/* Wheel */}
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 4, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative h-64 w-64 rounded-full border-4 border-bronze shadow-elevated md:h-80 md:w-80"
          style={{
            background: `conic-gradient(${WHEEL_SEGMENTS.map(
              (seg, i) => `${seg.color} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
            ).join(', ')})`,
          }}
        >
          {/* Segment Labels */}
          {WHEEL_SEGMENTS.map((segment, i) => {
            const angle = i * segmentAngle + segmentAngle / 2 - 90;
            const radians = (angle * Math.PI) / 180;
            const x = 50 + 35 * Math.cos(radians);
            const y = 50 + 35 * Math.sin(radians);

            return (
              <div
                key={i}
                className="absolute text-sm font-bold text-white md:text-base"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                }}
              >
                {segment.label}
              </div>
            );
          })}

          {/* Center */}
          <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-lg md:h-20 md:w-20">
            <span className="text-2xl">🎰</span>
          </div>
        </motion.div>
      </div>

      {/* Result */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 rounded-xl bg-gold/20 px-6 py-3 text-xl font-bold text-foreground"
          >
            {result}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spin Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSpin}
        disabled={isSpinning || spinTokens === 0}
        className={`min-h-[52px] rounded-2xl px-8 py-3 text-lg font-bold transition-all ${
          spinTokens > 0 && !isSpinning
            ? 'gradient-premium text-primary-foreground shadow-elevated'
            : 'bg-muted text-muted-foreground'
        }`}
      >
        {isSpinning ? 'Spinning...' : `Spin! (${spinTokens} tokens)`}
      </motion.button>
    </div>
  );
};
