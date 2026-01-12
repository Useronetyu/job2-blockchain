import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  coins: number;
  diamonds: number;
}

const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'CryptoWhale', avatar: '🐋', coins: 15000000, diamonds: 150 },
  { rank: 2, name: 'DiamondKing', avatar: '💎', coins: 12500000, diamonds: 120 },
  { rank: 3, name: 'GoldRush', avatar: '🏆', coins: 10000000, diamonds: 100 },
  { rank: 4, name: 'MoonTrader', avatar: '🌙', coins: 8500000, diamonds: 85 },
  { rank: 5, name: 'BullRunner', avatar: '🐂', coins: 7000000, diamonds: 70 },
  { rank: 6, name: 'WealthBuilder', avatar: '🏗️', coins: 5500000, diamonds: 55 },
  { rank: 7, name: 'CoinMaster', avatar: '🪙', coins: 4000000, diamonds: 40 },
  { rank: 8, name: 'TradingPro', avatar: '📈', coins: 3000000, diamonds: 30 },
  { rank: 9, name: 'CryptoNinja', avatar: '🥷', coins: 2500000, diamonds: 25 },
  { rank: 10, name: 'TokenHunter', avatar: '🎯', coins: 2000000, diamonds: 20 },
];

const rankStyles = {
  1: 'bg-gradient-to-r from-gold to-gold-light border-gold',
  2: 'bg-gradient-to-r from-gray-400 to-gray-300 border-gray-400',
  3: 'bg-gradient-to-r from-bronze to-bronze-light border-bronze',
};

export const Leaderboard = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-gold">
          <Trophy className="h-7 w-7 text-accent-foreground" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">Top Investors</h3>
          <p className="text-sm text-muted-foreground">Global rankings</p>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="flex items-end justify-center gap-3 mb-8">
        {/* 2nd Place */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="text-4xl mb-2">{LEADERBOARD[1].avatar}</div>
          <div className={`w-24 rounded-t-2xl p-3 text-center border-2 ${rankStyles[2]}`}>
            <Medal className="mx-auto h-6 w-6 text-white mb-1" />
            <div className="h-16 flex items-center justify-center">
              <span className="text-sm font-semibold text-white truncate">{LEADERBOARD[1].name}</span>
            </div>
          </div>
        </motion.div>

        {/* 1st Place */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <div className="text-5xl mb-2">{LEADERBOARD[0].avatar}</div>
          <div className={`w-28 rounded-t-2xl p-3 text-center border-2 ${rankStyles[1]}`}>
            <Trophy className="mx-auto h-8 w-8 text-white mb-1" />
            <div className="h-24 flex items-center justify-center">
              <span className="text-sm font-bold text-white truncate">{LEADERBOARD[0].name}</span>
            </div>
          </div>
        </motion.div>

        {/* 3rd Place */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="text-4xl mb-2">{LEADERBOARD[2].avatar}</div>
          <div className={`w-24 rounded-t-2xl p-3 text-center border-2 ${rankStyles[3]}`}>
            <Medal className="mx-auto h-5 w-5 text-white mb-1" />
            <div className="h-12 flex items-center justify-center">
              <span className="text-sm font-semibold text-white truncate">{LEADERBOARD[2].name}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full Leaderboard */}
      <div className="space-y-2">
        {LEADERBOARD.map((entry, index) => (
          <motion.div
            key={entry.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`premium-card p-4 ${
              entry.rank <= 3 ? `border-2 ${rankStyles[entry.rank as 1 | 2 | 3]?.split(' ')[2] || ''}` : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${
                entry.rank === 1 ? 'bg-gold text-white' :
                entry.rank === 2 ? 'bg-gray-400 text-white' :
                entry.rank === 3 ? 'bg-bronze text-white' :
                'bg-muted text-muted-foreground'
              }`}>
                {entry.rank}
              </div>
              <div className="text-2xl">{entry.avatar}</div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">{entry.name}</p>
                <p className="text-sm text-muted-foreground">
                  {entry.coins.toLocaleString()} coins
                </p>
              </div>
              <div className="flex items-center gap-1">
                <span>💎</span>
                <span className="font-medium text-foreground">{entry.diamonds}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
