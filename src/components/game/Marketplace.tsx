import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useGameStore } from '@/store/gameStore';
import { ShoppingBag, User, Loader2, CheckCircle2, Shield } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface MarketItem {
  id: string;
  name: string;
  price: number;
  seller: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
}

const MARKET_ITEMS: MarketItem[] = [
  { id: '1', name: 'Golden Pickaxe', price: 5000, seller: '0x1234...5678', rarity: 'epic', icon: '⛏️' },
  { id: '2', name: 'Diamond Boost', price: 2500, seller: '0x8765...4321', rarity: 'rare', icon: '💎' },
  { id: '3', name: 'Lucky Charm', price: 10000, seller: '0xABCD...EFGH', rarity: 'legendary', icon: '🍀' },
  { id: '4', name: 'Speed Module', price: 1500, seller: '0x9999...1111', rarity: 'common', icon: '⚡' },
  { id: '5', name: 'Auto Clicker', price: 7500, seller: '0x2222...3333', rarity: 'epic', icon: '🤖' },
  { id: '6', name: 'Coin Magnet', price: 3000, seller: '0x4444...5555', rarity: 'rare', icon: '🧲' },
];

const rarityColors = {
  common: 'border-gray-300 bg-gray-50',
  rare: 'border-blue-400 bg-blue-50',
  epic: 'border-purple-400 bg-purple-50',
  legendary: 'border-gold bg-gold/10',
};

export const Marketplace = () => {
  const { playSuccess } = useSoundEffects();
  const { coins, spendCoins, addInventoryItem } = useGameStore();
  const [buyingItem, setBuyingItem] = useState<MarketItem | null>(null);
  const [escrowStep, setEscrowStep] = useState(0);
  const [showComplete, setShowComplete] = useState(false);

  const escrowSteps = [
    { label: 'Securing Funds', icon: Shield },
    { label: 'Verifying Asset', icon: Loader2 },
    { label: 'Swap Executed', icon: CheckCircle2 },
  ];

  const canAfford = (price: number) => coins >= price;

  const handleBuy = async (item: MarketItem) => {
    if (!canAfford(item.price)) return;
    
    setBuyingItem(item);
    setEscrowStep(0);

    for (let i = 0; i < 3; i++) {
      setEscrowStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    // Deduct coins and add item to inventory
    spendCoins(item.price);
    addInventoryItem({
      id: item.id,
      name: item.name,
      rarity: item.rarity,
      icon: item.icon,
    });

    playSuccess();
    setBuyingItem(null);
    setShowComplete(true);
    setTimeout(() => setShowComplete(false), 3000);
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-foreground">Trade Hub</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShoppingBag className="h-4 w-4" />
            <span>{MARKET_ITEMS.length} listings</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MARKET_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`premium-card overflow-hidden border-2 ${rarityColors[item.rarity]}`}
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-card text-3xl shadow-soft">
                    {item.icon}
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {item.rarity}
                  </span>
                </div>
                <h4 className="font-semibold text-foreground mb-1">{item.name}</h4>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                  <User className="h-3 w-3" />
                  <span>{item.seller}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted-foreground">Price</span>
                    <p className={`text-lg font-bold ${canAfford(item.price) ? 'text-foreground' : 'text-red-500'}`}>
                      {item.price.toLocaleString()} 🪙
                    </p>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <motion.button
                          whileHover={canAfford(item.price) ? { scale: 1.05 } : {}}
                          whileTap={canAfford(item.price) ? { scale: 0.95 } : {}}
                          onClick={() => handleBuy(item)}
                          disabled={!canAfford(item.price)}
                          className={`min-h-[40px] rounded-xl px-4 py-2 font-medium transition-all ${
                            canAfford(item.price)
                              ? 'gradient-bronze text-primary-foreground cursor-pointer'
                              : 'bg-muted text-muted-foreground opacity-50 cursor-not-allowed'
                          }`}
                        >
                          Buy
                        </motion.button>
                      </TooltipTrigger>
                      {!canAfford(item.price) && (
                        <TooltipContent side="top" className="bg-foreground text-background">
                          <p>Insufficient Funds</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Escrow Modal */}
      <Dialog open={!!buyingItem} onOpenChange={() => {}}>
        <DialogContent className="glass-card max-w-sm">
          <div className="text-center py-4">
            <div className="text-4xl mb-4">{buyingItem?.icon}</div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              Purchasing {buyingItem?.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Escrow in progress...
            </p>

            <div className="space-y-4">
              {escrowSteps.map((step, i) => {
                const Icon = step.icon;
                const isActive = escrowStep === i;
                const isComplete = escrowStep > i;

                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                      isComplete ? 'bg-green-100' : isActive ? 'gradient-gold' : 'bg-muted'
                    }`}>
                      <Icon className={`h-5 w-5 ${
                        isComplete ? 'text-green-600' : isActive ? 'text-accent-foreground animate-spin' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <span className={`font-medium ${
                        isActive || isComplete ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step.label}
                      </span>
                      <div className="escrow-progress mt-1">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: isComplete ? '100%' : isActive ? '50%' : '0%' }}
                          className="escrow-progress-bar"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Toast */}
      <AnimatePresence>
        {showComplete && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl bg-green-100 px-6 py-3 shadow-elevated"
          >
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span className="font-medium text-green-800">Item Acquired!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
