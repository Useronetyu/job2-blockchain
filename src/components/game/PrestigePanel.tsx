import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Rocket, Diamond, AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export const PrestigePanel = () => {
  const { totalCoins, diamonds, performPrestige } = useGameStore();
  const { playSuccess } = useSoundEffects();
  const [showConfirm, setShowConfirm] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [earnedDiamonds, setEarnedDiamonds] = useState(0);

  const potentialDiamonds = Math.floor(Math.sqrt(totalCoins / 10000));
  const canPrestige = potentialDiamonds > 0;

  const handlePrestige = () => {
    const earned = performPrestige();
    setEarnedDiamonds(earned);
    setShowConfirm(false);
    setShowResult(true);
    playSuccess();
  };

  return (
    <>
      <div className="premium-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-premium">
            <Rocket className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground">IPO Launch</h3>
            <p className="text-sm text-muted-foreground">Reset for permanent bonuses</p>
          </div>
        </div>

        <div className="mb-4 rounded-xl bg-secondary p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground">Current Diamonds</span>
            <div className="flex items-center gap-1">
              <Diamond className="h-4 w-4 text-gold" />
              <span className="font-bold text-foreground">{diamonds}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Potential Earnings</span>
            <div className="flex items-center gap-1">
              <Diamond className="h-4 w-4 text-gold" />
              <span className="font-bold text-gold">+{potentialDiamonds}</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-4">
          Each diamond provides +10% permanent bonus to all income. Requires 10,000+ total coins.
        </p>

        <motion.button
          whileHover={{ scale: canPrestige ? 1.02 : 1 }}
          whileTap={{ scale: canPrestige ? 0.98 : 1 }}
          onClick={() => setShowConfirm(true)}
          disabled={!canPrestige}
          className={`w-full min-h-[48px] rounded-xl py-3 font-semibold transition-all ${
            canPrestige
              ? 'gradient-premium text-primary-foreground shadow-card'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          {canPrestige ? `Launch IPO (+${potentialDiamonds} 💎)` : 'Need more coins'}
        </motion.button>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="glass-card max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display">
              <AlertTriangle className="h-5 w-5 text-gold" />
              Confirm IPO Launch
            </DialogTitle>
            <DialogDescription>
              This will reset your coins, trading bots, and upgrades. You'll earn{' '}
              <span className="font-bold text-gold">{potentialDiamonds} diamonds</span> as permanent bonuses.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setShowConfirm(false)}
              className="flex-1 min-h-[44px] rounded-xl bg-secondary py-2 font-medium text-secondary-foreground"
            >
              Cancel
            </button>
            <button
              onClick={handlePrestige}
              className="flex-1 min-h-[44px] rounded-xl gradient-premium py-2 font-medium text-primary-foreground"
            >
              Launch
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Result Dialog */}
      <Dialog open={showResult} onOpenChange={setShowResult}>
        <DialogContent className="glass-card max-w-sm text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              IPO Successful!
            </h3>
            <p className="text-muted-foreground mb-4">
              You earned{' '}
              <span className="font-bold text-gold">{earnedDiamonds} diamonds</span>
            </p>
            <button
              onClick={() => setShowResult(false)}
              className="min-h-[44px] w-full rounded-xl gradient-bronze py-3 font-semibold text-primary-foreground"
            >
              Continue Trading
            </button>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
};
