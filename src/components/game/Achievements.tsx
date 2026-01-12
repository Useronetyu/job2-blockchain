import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Lock, Gift, X } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  type: 'clicks' | 'coins_spent' | 'coins_earned' | 'bots_owned' | 'upgrades' | 'prestige';
  reward: number;
  unlocked: boolean;
  claimed: boolean;
}

const ACHIEVEMENTS: Achievement[] = [
  // Click achievements
  { id: 'novice-miner', name: 'Novice Miner', description: 'Reach 1,000 total clicks', icon: '⛏️', requirement: 1000, type: 'clicks', reward: 500, unlocked: false, claimed: false },
  { id: 'dedicated-miner', name: 'Dedicated Miner', description: 'Reach 10,000 total clicks', icon: '🪨', requirement: 10000, type: 'clicks', reward: 2500, unlocked: false, claimed: false },
  { id: 'master-miner', name: 'Master Miner', description: 'Reach 100,000 total clicks', icon: '💎', requirement: 100000, type: 'clicks', reward: 15000, unlocked: false, claimed: false },
  
  // Coins spent achievements
  { id: 'first-purchase', name: 'First Purchase', description: 'Spend 1,000 coins total', icon: '🛒', requirement: 1000, type: 'coins_spent', reward: 250, unlocked: false, claimed: false },
  { id: 'big-spender', name: 'Big Spender', description: 'Spend 25,000 coins total', icon: '💳', requirement: 25000, type: 'coins_spent', reward: 5000, unlocked: false, claimed: false },
  { id: 'market-whale', name: 'Market Whale', description: 'Spend 50,000 coins total', icon: '🐋', requirement: 50000, type: 'coins_spent', reward: 12500, unlocked: false, claimed: false },
  
  // Coins earned achievements
  { id: 'first-thousand', name: 'First Thousand', description: 'Earn 1,000 coins total', icon: '🪙', requirement: 1000, type: 'coins_earned', reward: 100, unlocked: false, claimed: false },
  { id: 'wealthy-trader', name: 'Wealthy Trader', description: 'Earn 100,000 coins total', icon: '💰', requirement: 100000, type: 'coins_earned', reward: 10000, unlocked: false, claimed: false },
  { id: 'crypto-mogul', name: 'Crypto Mogul', description: 'Earn 1,000,000 coins total', icon: '👑', requirement: 1000000, type: 'coins_earned', reward: 100000, unlocked: false, claimed: false },
  
  // Bot achievements
  { id: 'automation-beginner', name: 'Automation Beginner', description: 'Own 5 trading bots total', icon: '🤖', requirement: 5, type: 'bots_owned', reward: 1000, unlocked: false, claimed: false },
  { id: 'bot-army', name: 'Bot Army', description: 'Own 25 trading bots total', icon: '🦾', requirement: 25, type: 'bots_owned', reward: 7500, unlocked: false, claimed: false },
  
  // Upgrade achievements
  { id: 'upgrader', name: 'Upgrader', description: 'Purchase 2 upgrades', icon: '📈', requirement: 2, type: 'upgrades', reward: 1500, unlocked: false, claimed: false },
  { id: 'fully-upgraded', name: 'Fully Upgraded', description: 'Purchase all upgrades', icon: '🚀', requirement: 4, type: 'upgrades', reward: 25000, unlocked: false, claimed: false },
  
  // Prestige achievements
  { id: 'first-ipo', name: 'First IPO', description: 'Perform your first prestige', icon: '🏛️', requirement: 1, type: 'prestige', reward: 5000, unlocked: false, claimed: false },
  { id: 'serial-entrepreneur', name: 'Serial Entrepreneur', description: 'Perform 5 prestiges', icon: '🎖️', requirement: 5, type: 'prestige', reward: 50000, unlocked: false, claimed: false },
];

export const Achievements = () => {
  const { achievements, checkAchievements, claimAchievement, addCoins } = useGameStore();
  const { playSuccess } = useSoundEffects();
  const [isOpen, setIsOpen] = useState(false);
  const [claimingId, setClaimingId] = useState<string | null>(null);

  // Check achievements on mount and when relevant stats change
  useEffect(() => {
    checkAchievements();
  }, [checkAchievements]);

  const handleClaim = (achievement: Achievement) => {
    if (!achievement.unlocked || achievement.claimed) return;
    
    setClaimingId(achievement.id);
    
    setTimeout(() => {
      claimAchievement(achievement.id);
      addCoins(achievement.reward);
      playSuccess();
      toast.success(`🎉 Claimed ${achievement.reward.toLocaleString()} coins!`, {
        description: `Achievement: ${achievement.name}`,
      });
      setClaimingId(null);
    }, 500);
  };

  const unclaimedCount = achievements.filter(a => a.unlocked && !a.claimed).length;
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <>
      {/* Trophy Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="relative flex items-center gap-2 rounded-xl bg-card px-3 py-2 shadow-soft border border-border/50 hover:border-gold/50 transition-colors"
      >
        <Trophy className="h-5 w-5 text-gold" />
        <span className="text-sm font-medium text-foreground hidden sm:inline">Achievements</span>
        {unclaimedCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white"
          >
            {unclaimedCount}
          </motion.span>
        )}
      </motion.button>

      {/* Achievements Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="glass-card max-w-2xl max-h-[80vh] overflow-hidden">
          <DialogHeader className="pb-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <DialogTitle className="font-display text-2xl flex items-center gap-2">
                <Trophy className="h-6 w-6 text-gold" />
                Achievements
              </DialogTitle>
              <div className="text-sm text-muted-foreground">
                {unlockedCount}/{achievements.length} Unlocked
              </div>
            </div>
          </DialogHeader>
          
          <div className="overflow-y-auto max-h-[60vh] py-4 pr-2 -mr-2">
            <div className="grid gap-3 sm:grid-cols-2">
              {achievements.map((achievement) => {
                const isLocked = !achievement.unlocked;
                const isClaimed = achievement.claimed;
                const canClaim = achievement.unlocked && !achievement.claimed;
                const isClaiming = claimingId === achievement.id;

                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`relative overflow-hidden rounded-xl border-2 p-4 transition-all ${
                      isLocked 
                        ? 'border-border/50 bg-muted/30' 
                        : isClaimed 
                          ? 'border-green-300 bg-green-50/50' 
                          : 'border-gold/50 bg-gold/5 shadow-soft'
                    }`}
                  >
                    {/* Glow effect for unlocked unclaimed */}
                    {canClaim && (
                      <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10 animate-pulse" />
                    )}
                    
                    <div className="relative flex items-start gap-3">
                      {/* Icon */}
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl transition-all ${
                        isLocked 
                          ? 'bg-muted grayscale opacity-50' 
                          : 'bg-card shadow-soft'
                      }`}>
                        {isLocked ? (
                          <Lock className="h-5 w-5 text-muted-foreground" />
                        ) : (
                          achievement.icon
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className={`font-semibold truncate ${
                          isLocked ? 'text-muted-foreground' : 'text-foreground'
                        }`}>
                          {achievement.name}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {achievement.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Gift className={`h-3.5 w-3.5 ${isLocked ? 'text-muted-foreground' : 'text-gold'}`} />
                          <span className={`text-xs font-medium ${isLocked ? 'text-muted-foreground' : 'text-gold'}`}>
                            +{achievement.reward.toLocaleString()} coins
                          </span>
                        </div>
                      </div>
                      
                      {/* Claim Button */}
                      {canClaim && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleClaim(achievement)}
                          disabled={isClaiming}
                          className="shrink-0 rounded-lg gradient-gold px-3 py-1.5 text-xs font-semibold text-accent-foreground shadow-soft disabled:opacity-50"
                        >
                          {isClaiming ? '...' : 'Claim'}
                        </motion.button>
                      )}
                      
                      {/* Claimed Badge */}
                      {isClaimed && (
                        <span className="shrink-0 rounded-lg bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                          ✓ Claimed
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export { ACHIEVEMENTS };
