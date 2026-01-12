import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Gift, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';

const DAILY_REWARDS = [
  { day: 1, amount: 100, icon: '🪙' },
  { day: 2, amount: 250, icon: '💰' },
  { day: 3, amount: 500, icon: '💵' },
  { day: 4, amount: 1000, icon: '💎' },
  { day: 5, amount: 2500, icon: '🏆' },
  { day: 6, amount: 5000, icon: '👑' },
  { day: 7, amount: 10000, icon: '🚀' },
];

export const DailyReward = () => {
  const { dailyStreak, lastClaimDate, claimDailyReward } = useGameStore();
  const { playSuccess } = useSoundEffects();
  const [isOpen, setIsOpen] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [earnedAmount, setEarnedAmount] = useState(0);

  const today = new Date().toDateString();
  const canClaim = lastClaimDate !== today;

  useEffect(() => {
    // Auto-open modal if reward available
    if (canClaim) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [canClaim]);

  const handleClaim = () => {
    const amount = claimDailyReward();
    if (amount > 0) {
      setEarnedAmount(amount);
      setClaimed(true);
      playSuccess();
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setClaimed(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="glass-card max-w-md p-0 overflow-hidden">
        <div className="gradient-premium p-6 text-center">
          <Gift className="mx-auto h-12 w-12 text-primary-foreground mb-2" />
          <h2 className="font-display text-2xl font-bold text-primary-foreground">
            {claimed ? 'Reward Claimed!' : 'Daily Bonus'}
          </h2>
          <p className="text-primary-foreground/80 text-sm">
            {claimed 
              ? `You earned ${earnedAmount.toLocaleString()} coins!`
              : `Day ${Math.min(dailyStreak + 1, 7)} of 7`
            }
          </p>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {claimed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="text-6xl mb-4">🎉</div>
                <p className="text-muted-foreground mb-6">
                  +1 Spin Token added!
                </p>
                <button
                  onClick={handleClose}
                  className="min-h-[44px] w-full rounded-xl gradient-bronze py-3 font-semibold text-primary-foreground"
                >
                  Start Mining
                </button>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {/* Stamp Card */}
                <div className="grid grid-cols-7 gap-2 mb-6">
                  {DAILY_REWARDS.map((reward, index) => {
                    const isCompleted = index < dailyStreak;
                    const isCurrent = index === dailyStreak && canClaim;

                    return (
                      <motion.div
                        key={reward.day}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`relative flex flex-col items-center rounded-xl p-2 transition-all ${
                          isCompleted
                            ? 'bg-green-100 border-2 border-green-500'
                            : isCurrent
                            ? 'bg-gold/20 border-2 border-gold'
                            : 'bg-muted border-2 border-transparent'
                        }`}
                      >
                        <span className="text-lg">{reward.icon}</span>
                        <span className="text-[10px] font-medium text-muted-foreground">
                          D{reward.day}
                        </span>
                        {isCompleted && (
                          <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-white">
                            ✓
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Today's Reward */}
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Today's Reward</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl">
                      {DAILY_REWARDS[Math.min(dailyStreak, 6)].icon}
                    </span>
                    <span className="text-2xl font-bold text-foreground">
                      {DAILY_REWARDS[Math.min(dailyStreak, 6)].amount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {canClaim ? (
                  <button
                    onClick={handleClaim}
                    className="min-h-[48px] w-full rounded-xl gradient-premium py-3 font-bold text-primary-foreground shadow-elevated"
                  >
                    Claim Reward
                  </button>
                ) : (
                  <button
                    onClick={handleClose}
                    className="min-h-[48px] w-full rounded-xl bg-muted py-3 font-semibold text-muted-foreground"
                  >
                    Already Claimed Today
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
};
