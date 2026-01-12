import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface TradingBot {
  id: string;
  name: string;
  baseRate: number;
  cost: number;
  owned: number;
  icon: string;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  multiplier: number;
  cost: number;
  purchased: boolean;
  icon: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  quantity: number;
}

export interface NFTCard {
  id: string;
  name: string;
  tier: 'bronze' | 'silver' | 'gold';
  requirement: number;
  unlocked: boolean;
  minted: boolean;
}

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

interface GameState {
  // Core Stats
  coins: number;
  diamonds: number;
  totalCoins: number;
  totalClicks: number;
  totalSpent: number;
  prestigeCount: number;
  clickPower: number;
  clickMultiplier: number;
  passiveIncome: number;
  
  // Streaks & Time
  dailyStreak: number;
  lastLoginDate: string | null;
  lastClaimDate: string | null;
  
  // Trading Bots (Auto-Miners)
  tradingBots: TradingBot[];
  
  // Upgrades
  upgrades: Upgrade[];
  
  // Inventory
  inventory: InventoryItem[];
  
  // NFTs
  nftCards: NFTCard[];
  
  // Achievements
  achievements: Achievement[];
  
  // Lucky Spin
  lastSpinDate: string | null;
  spinTokens: number;
  
  // Settings
  soundEnabled: boolean;
  
  // Actions
  click: () => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  addDiamonds: (amount: number) => void;
  buyBot: (botId: string) => boolean;
  buyUpgrade: (upgradeId: string) => boolean;
  addInventoryItem: (item: Omit<InventoryItem, 'quantity'>) => void;
  removeInventoryItem: (itemId: string, quantity?: number) => void;
  mintNFT: (nftId: string) => void;
  performPrestige: () => number;
  claimDailyReward: () => number;
  useSpin: () => boolean;
  addSpinTokens: (amount: number) => void;
  toggleSound: () => void;
  calculatePassiveIncome: () => number;
  checkAchievements: () => void;
  claimAchievement: (achievementId: string) => void;
}

const initialBots: TradingBot[] = [
  { id: 'basic-bot', name: 'Basic Trader', baseRate: 1, cost: 50, owned: 0, icon: '🤖' },
  { id: 'algo-bot', name: 'Algo Trader', baseRate: 5, cost: 200, owned: 0, icon: '📊' },
  { id: 'quant-bot', name: 'Quant Engine', baseRate: 25, cost: 1000, owned: 0, icon: '🧮' },
  { id: 'ai-bot', name: 'AI Analyst', baseRate: 100, cost: 5000, owned: 0, icon: '🧠' },
  { id: 'whale-bot', name: 'Whale Tracker', baseRate: 500, cost: 25000, owned: 0, icon: '🐋' },
];

const initialUpgrades: Upgrade[] = [
  { id: 'market-analysis', name: 'Market Analysis', description: '2x Click Power', multiplier: 2, cost: 100, purchased: false, icon: '📈' },
  { id: 'insider-tips', name: 'Insider Tips', description: '3x Click Power', multiplier: 3, cost: 500, purchased: false, icon: '🔮' },
  { id: 'hedge-fund', name: 'Hedge Fund Access', description: '5x Click Power', multiplier: 5, cost: 2500, purchased: false, icon: '💼' },
  { id: 'golden-touch', name: 'Golden Touch', description: '10x Click Power', multiplier: 10, cost: 10000, purchased: false, icon: '✨' },
];

const initialNFTs: NFTCard[] = [
  { id: 'bronze-card', name: 'Bronze Investor', tier: 'bronze', requirement: 10000, unlocked: false, minted: false },
  { id: 'silver-card', name: 'Silver Trader', tier: 'silver', requirement: 100000, unlocked: false, minted: false },
  { id: 'gold-card', name: 'Gold Whale', tier: 'gold', requirement: 1000000, unlocked: false, minted: false },
];

const initialAchievements: Achievement[] = [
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

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      coins: 0,
      diamonds: 0,
      totalCoins: 0,
      totalClicks: 0,
      totalSpent: 0,
      prestigeCount: 0,
      clickPower: 1,
      clickMultiplier: 1,
      passiveIncome: 0,
      dailyStreak: 0,
      lastLoginDate: null,
      lastClaimDate: null,
      tradingBots: initialBots,
      upgrades: initialUpgrades,
      inventory: [],
      nftCards: initialNFTs,
      achievements: initialAchievements,
      lastSpinDate: null,
      spinTokens: 3,
      soundEnabled: true,

      click: () => {
        const state = get();
        const power = state.clickPower * state.clickMultiplier;
        set({
          coins: state.coins + power,
          totalCoins: state.totalCoins + power,
          totalClicks: state.totalClicks + 1,
        });
        // Check NFT unlocks
        const newTotal = state.totalCoins + power;
        const updatedNFTs = state.nftCards.map(nft => ({
          ...nft,
          unlocked: newTotal >= nft.requirement,
        }));
        set({ nftCards: updatedNFTs });
      },

      addCoins: (amount) => {
        const state = get();
        set({
          coins: state.coins + amount,
          totalCoins: state.totalCoins + amount,
        });
        // Check NFT unlocks
        const newTotal = state.totalCoins + amount;
        const updatedNFTs = state.nftCards.map(nft => ({
          ...nft,
          unlocked: newTotal >= nft.requirement,
        }));
        set({ nftCards: updatedNFTs });
      },

      spendCoins: (amount) => {
        const state = get();
        if (state.coins >= amount) {
          set({ 
            coins: state.coins - amount,
            totalSpent: state.totalSpent + amount,
          });
          return true;
        }
        return false;
      },

      addDiamonds: (amount) => {
        set({ diamonds: get().diamonds + amount });
      },

      buyBot: (botId) => {
        const state = get();
        const botIndex = state.tradingBots.findIndex(b => b.id === botId);
        if (botIndex === -1) return false;
        
        const bot = state.tradingBots[botIndex];
        const cost = Math.floor(bot.cost * Math.pow(1.15, bot.owned));
        
        if (state.coins >= cost) {
          const newBots = [...state.tradingBots];
          newBots[botIndex] = { ...bot, owned: bot.owned + 1 };
          set({
            coins: state.coins - cost,
            tradingBots: newBots,
            passiveIncome: get().calculatePassiveIncome(),
          });
          return true;
        }
        return false;
      },

      buyUpgrade: (upgradeId) => {
        const state = get();
        const upgradeIndex = state.upgrades.findIndex(u => u.id === upgradeId);
        if (upgradeIndex === -1) return false;
        
        const upgrade = state.upgrades[upgradeIndex];
        if (upgrade.purchased || state.coins < upgrade.cost) return false;
        
        const newUpgrades = [...state.upgrades];
        newUpgrades[upgradeIndex] = { ...upgrade, purchased: true };
        
        set({
          coins: state.coins - upgrade.cost,
          upgrades: newUpgrades,
          clickMultiplier: state.clickMultiplier * upgrade.multiplier,
        });
        return true;
      },

      addInventoryItem: (item) => {
        const state = get();
        const existingIndex = state.inventory.findIndex(i => i.id === item.id);
        
        if (existingIndex !== -1) {
          const newInventory = [...state.inventory];
          newInventory[existingIndex].quantity += 1;
          set({ inventory: newInventory });
        } else {
          set({ inventory: [...state.inventory, { ...item, quantity: 1 }] });
        }
      },

      removeInventoryItem: (itemId, quantity = 1) => {
        const state = get();
        const newInventory = state.inventory.map(item => {
          if (item.id === itemId) {
            return { ...item, quantity: item.quantity - quantity };
          }
          return item;
        }).filter(item => item.quantity > 0);
        set({ inventory: newInventory });
      },

      mintNFT: (nftId) => {
        const state = get();
        const updatedNFTs = state.nftCards.map(nft => {
          if (nft.id === nftId && nft.unlocked && !nft.minted) {
            return { ...nft, minted: true };
          }
          return nft;
        });
        set({ nftCards: updatedNFTs });
      },

      performPrestige: () => {
        const state = get();
        const diamondsEarned = Math.floor(Math.sqrt(state.totalCoins / 10000));
        
        if (diamondsEarned > 0) {
          set({
            coins: 0,
            totalCoins: 0,
            clickMultiplier: 1,
            tradingBots: initialBots,
            upgrades: initialUpgrades.map(u => ({ ...u, purchased: false })),
            passiveIncome: 0,
            diamonds: state.diamonds + diamondsEarned,
            prestigeCount: state.prestigeCount + 1,
          });
        }
        
        return diamondsEarned;
      },

      claimDailyReward: () => {
        const state = get();
        const today = new Date().toDateString();
        
        if (state.lastClaimDate === today) return 0;
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        let newStreak = 1;
        if (state.lastClaimDate === yesterday.toDateString()) {
          newStreak = Math.min(state.dailyStreak + 1, 7);
        }
        
        const rewards = [100, 250, 500, 1000, 2500, 5000, 10000];
        const reward = rewards[newStreak - 1];
        
        set({
          dailyStreak: newStreak,
          lastClaimDate: today,
          lastLoginDate: today,
          coins: state.coins + reward,
          totalCoins: state.totalCoins + reward,
          spinTokens: state.spinTokens + 1,
        });
        
        return reward;
      },

      useSpin: () => {
        const state = get();
        if (state.spinTokens > 0) {
          set({ spinTokens: state.spinTokens - 1 });
          return true;
        }
        return false;
      },

      addSpinTokens: (amount) => {
        set({ spinTokens: get().spinTokens + amount });
      },

      toggleSound: () => {
        set({ soundEnabled: !get().soundEnabled });
      },

      calculatePassiveIncome: () => {
        const state = get();
        return state.tradingBots.reduce((total, bot) => {
          return total + (bot.baseRate * bot.owned);
        }, 0);
      },

      checkAchievements: () => {
        const state = get();
        const totalBots = state.tradingBots.reduce((sum, bot) => sum + bot.owned, 0);
        const purchasedUpgrades = state.upgrades.filter(u => u.purchased).length;

        const updatedAchievements = state.achievements.map(achievement => {
          if (achievement.unlocked) return achievement;

          let currentValue = 0;
          switch (achievement.type) {
            case 'clicks':
              currentValue = state.totalClicks;
              break;
            case 'coins_spent':
              currentValue = state.totalSpent;
              break;
            case 'coins_earned':
              currentValue = state.totalCoins;
              break;
            case 'bots_owned':
              currentValue = totalBots;
              break;
            case 'upgrades':
              currentValue = purchasedUpgrades;
              break;
            case 'prestige':
              currentValue = state.prestigeCount;
              break;
          }

          return {
            ...achievement,
            unlocked: currentValue >= achievement.requirement,
          };
        });

        set({ achievements: updatedAchievements });
      },

      claimAchievement: (achievementId) => {
        const state = get();
        const updatedAchievements = state.achievements.map(achievement => {
          if (achievement.id === achievementId && achievement.unlocked && !achievement.claimed) {
            return { ...achievement, claimed: true };
          }
          return achievement;
        });
        set({ achievements: updatedAchievements });
      },
    }),
    {
      name: 'crypto-miner-pro-storage',
    }
  )
);
