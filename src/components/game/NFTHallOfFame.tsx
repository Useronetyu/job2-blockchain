import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Lock, Sparkles, Check } from 'lucide-react';

export const NFTHallOfFame = () => {
  const { nftCards, mintNFT, totalCoins } = useGameStore();
  const [minting, setMinting] = useState<string | null>(null);

  const handleMint = async (nftId: string) => {
    setMinting(nftId);
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    mintNFT(nftId);
    setMinting(null);
  };

  const tierStyles = {
    bronze: {
      gradient: 'from-bronze to-bronze-light',
      border: 'border-bronze',
      bg: 'bg-bronze/10',
    },
    silver: {
      gradient: 'from-gray-400 to-gray-300',
      border: 'border-gray-400',
      bg: 'bg-gray-100',
    },
    gold: {
      gradient: 'from-gold to-gold-light',
      border: 'border-gold',
      bg: 'bg-gold/10',
    },
  };

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-semibold text-foreground">Membership Cards</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {nftCards.map((nft, index) => {
          const style = tierStyles[nft.tier];
          const progress = Math.min((totalCoins / nft.requirement) * 100, 100);

          return (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`premium-card overflow-hidden ${nft.unlocked ? '' : 'opacity-70'}`}
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${style.gradient} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="text-3xl">
                    {nft.tier === 'bronze' ? '🥉' : nft.tier === 'silver' ? '🥈' : '🥇'}
                  </span>
                  {nft.minted ? (
                    <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1">
                      <Check className="h-3 w-3" />
                      <span className="text-xs font-medium">Minted</span>
                    </div>
                  ) : nft.unlocked ? (
                    <Sparkles className="h-5 w-5 animate-pulse" />
                  ) : (
                    <Lock className="h-5 w-5 opacity-50" />
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                <h4 className="font-semibold text-foreground mb-1">{nft.name}</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Earn {nft.requirement.toLocaleString()} total coins
                </p>

                {/* Progress Bar */}
                {!nft.unlocked && (
                  <div className="mb-4">
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${style.gradient}`}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 text-right">
                      {progress.toFixed(1)}%
                    </p>
                  </div>
                )}

                {/* Action Button */}
                {nft.minted ? (
                  <div className={`text-center py-2 rounded-xl ${style.bg}`}>
                    <span className="text-sm font-medium text-foreground">Owned ✓</span>
                  </div>
                ) : nft.unlocked ? (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMint(nft.id)}
                    disabled={minting === nft.id}
                    className={`w-full min-h-[44px] rounded-xl bg-gradient-to-r ${style.gradient} py-2 font-medium text-white`}
                  >
                    {minting === nft.id ? 'Minting...' : 'Mint NFT'}
                  </motion.button>
                ) : (
                  <div className="text-center py-2 rounded-xl bg-muted">
                    <span className="text-sm font-medium text-muted-foreground">Locked</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
