import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Swords, Heart, Users, Trophy, Timer } from 'lucide-react';

interface GuildMember {
  id: string;
  name: string;
  avatar: string;
  damage: number;
}

const GUILD_MEMBERS: GuildMember[] = [
  { id: '1', name: 'CryptoKing', avatar: '👑', damage: 0 },
  { id: '2', name: 'DiamondHands', avatar: '💎', damage: 0 },
  { id: '3', name: 'MoonWalker', avatar: '🌙', damage: 0 },
  { id: '4', name: 'WhaleHunter', avatar: '🐋', damage: 0 },
];

const BOSS = {
  name: 'Market Bear',
  maxHealth: 10000,
  icon: '🐻',
};

export const GuildRaid = () => {
  const { addCoins, clickPower, clickMultiplier } = useGameStore();
  const { playClick, playSuccess } = useSoundEffects();
  const [bossHealth, setBossHealth] = useState(BOSS.maxHealth);
  const [members, setMembers] = useState(GUILD_MEMBERS);
  const [raidActive, setRaidActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [victory, setVictory] = useState(false);
  const [playerDamage, setPlayerDamage] = useState(0);

  const damage = clickPower * clickMultiplier * 10;

  // Raid Timer
  useEffect(() => {
    if (!raidActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setRaidActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [raidActive]);

  // Simulate guild members attacking
  useEffect(() => {
    if (!raidActive) return;

    const interval = setInterval(() => {
      const memberDamage = Math.floor(Math.random() * 100) + 50;
      setBossHealth(prev => {
        const newHealth = Math.max(0, prev - memberDamage);
        if (newHealth === 0) {
          setRaidActive(false);
          setVictory(true);
          playSuccess();
          addCoins(5000);
        }
        return newHealth;
      });

      // Update random member's damage
      setMembers(prev => {
        const randomIndex = Math.floor(Math.random() * prev.length);
        const updated = [...prev];
        updated[randomIndex] = {
          ...updated[randomIndex],
          damage: updated[randomIndex].damage + memberDamage,
        };
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [raidActive, addCoins, playSuccess]);

  const handleAttack = () => {
    if (!raidActive || bossHealth <= 0) return;
    playClick();

    setPlayerDamage(prev => prev + damage);
    setBossHealth(prev => {
      const newHealth = Math.max(0, prev - damage);
      if (newHealth === 0) {
        setRaidActive(false);
        setVictory(true);
        playSuccess();
        addCoins(5000);
      }
      return newHealth;
    });
  };

  const startRaid = () => {
    setBossHealth(BOSS.maxHealth);
    setMembers(GUILD_MEMBERS.map(m => ({ ...m, damage: 0 })));
    setPlayerDamage(0);
    setTimeLeft(60);
    setVictory(false);
    setRaidActive(true);
  };

  const healthPercent = (bossHealth / BOSS.maxHealth) * 100;

  return (
    <div className="premium-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-premium">
          <Swords className="h-7 w-7 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">Guild Raid</h3>
          <p className="text-sm text-muted-foreground">Defeat the Market Bear together!</p>
        </div>
      </div>

      {/* Boss Section */}
      <div className="mb-6 rounded-2xl bg-secondary p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-4xl">{BOSS.icon}</span>
            <div>
              <h4 className="font-semibold text-foreground">{BOSS.name}</h4>
              <p className="text-sm text-muted-foreground">Raid Boss</p>
            </div>
          </div>
          {raidActive && (
            <div className="flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1">
              <Timer className="h-4 w-4 text-destructive" />
              <span className="font-medium text-destructive">{timeLeft}s</span>
            </div>
          )}
        </div>

        {/* Health Bar */}
        <div className="flex items-center gap-2">
          <Heart className="h-4 w-4 text-destructive" />
          <div className="flex-1 h-4 rounded-full bg-muted overflow-hidden">
            <motion.div
              animate={{ width: `${healthPercent}%` }}
              className="h-full rounded-full bg-gradient-to-r from-destructive to-orange-500"
            />
          </div>
          <span className="text-sm font-medium text-foreground">
            {bossHealth.toLocaleString()} / {BOSS.maxHealth.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Victory State */}
      {victory ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-6"
        >
          <Trophy className="mx-auto h-16 w-16 text-gold mb-4" />
          <h4 className="font-display text-2xl font-bold text-foreground mb-2">Victory!</h4>
          <p className="text-muted-foreground mb-4">+5,000 coins earned!</p>
          <button
            onClick={startRaid}
            className="min-h-[48px] rounded-xl gradient-bronze px-8 py-3 font-semibold text-primary-foreground"
          >
            Start New Raid
          </button>
        </motion.div>
      ) : !raidActive ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={startRaid}
          className="w-full min-h-[52px] rounded-xl gradient-premium py-3 font-bold text-primary-foreground shadow-elevated"
        >
          Start Raid
        </motion.button>
      ) : (
        <>
          {/* Attack Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAttack}
            className="w-full min-h-[52px] rounded-xl gradient-premium py-3 font-bold text-primary-foreground shadow-elevated mb-6"
          >
            ⚔️ Attack! (-{damage} HP)
          </motion.button>

          {/* Guild Members */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Guild Members</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {members.map(member => (
                <div key={member.id} className="flex items-center gap-2 rounded-xl bg-secondary p-2">
                  <span className="text-xl">{member.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.damage.toLocaleString()} dmg</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2 rounded-xl bg-gold/10 border border-gold/30 p-2">
                <span className="text-xl">👤</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">You</p>
                  <p className="text-xs text-gold">{playerDamage.toLocaleString()} dmg</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
