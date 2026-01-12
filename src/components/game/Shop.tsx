import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { ShoppingCart, Check } from 'lucide-react';

export const TradingBots = () => {
  const { tradingBots, coins, buyBot, diamonds } = useGameStore();
  const { playSuccess } = useSoundEffects();

  const diamondBonus = 1 + (diamonds * 0.1);

  const handleBuy = (botId: string) => {
    if (buyBot(botId)) {
      playSuccess();
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-semibold text-foreground">Trading Bots</h3>
      <div className="grid gap-3">
        {tradingBots.map((bot, index) => {
          const cost = Math.floor(bot.cost * Math.pow(1.15, bot.owned));
          const canAfford = coins >= cost;
          const rate = Math.floor(bot.baseRate * diamondBonus);

          return (
            <motion.div
              key={bot.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="premium-card p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-2xl">
                    {bot.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{bot.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      +{rate}/sec • Owned: {bot.owned}
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBuy(bot.id)}
                  disabled={!canAfford}
                  className={`flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-medium transition-all ${
                    canAfford
                      ? 'gradient-bronze text-primary-foreground shadow-soft hover:shadow-card'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{cost.toLocaleString()}</span>
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export const Upgrades = () => {
  const { upgrades, coins, buyUpgrade } = useGameStore();
  const { playSuccess } = useSoundEffects();

  const handleBuy = (upgradeId: string) => {
    if (buyUpgrade(upgradeId)) {
      playSuccess();
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-semibold text-foreground">Multipliers</h3>
      <div className="grid gap-3">
        {upgrades.map((upgrade, index) => {
          const canAfford = coins >= upgrade.cost && !upgrade.purchased;

          return (
            <motion.div
              key={upgrade.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`premium-card p-4 ${upgrade.purchased ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-2xl">
                    {upgrade.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{upgrade.name}</h4>
                    <p className="text-sm text-muted-foreground">{upgrade.description}</p>
                  </div>
                </div>
                {upgrade.purchased ? (
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                    <Check className="h-5 w-5" />
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBuy(upgrade.id)}
                    disabled={!canAfford}
                    className={`flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-medium transition-all ${
                      canAfford
                        ? 'gradient-gold text-accent-foreground shadow-soft hover:shadow-card'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {upgrade.cost.toLocaleString()}
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
