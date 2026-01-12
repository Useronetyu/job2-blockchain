import { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { MiningButton } from '@/components/game/MiningButton';
import { TradingBots, Upgrades } from '@/components/game/Shop';
import { LuckyWheel } from '@/components/game/LuckyWheel';
import { PrestigePanel } from '@/components/game/PrestigePanel';
import { DailyReward } from '@/components/game/DailyReward';
import { NFTHallOfFame } from '@/components/game/NFTHallOfFame';
import { P2PTransfer } from '@/components/game/P2PTransfer';
import { Marketplace } from '@/components/game/Marketplace';
import { GuildRaid } from '@/components/game/GuildRaid';
import { Forge } from '@/components/game/Forge';
import { Leaderboard } from '@/components/game/Leaderboard';
import { usePassiveIncome } from '@/hooks/usePassiveIncome';

const Index = () => {
  const [activeTab, setActiveTab] = useState('mine');
  usePassiveIncome();

  const renderContent = () => {
    switch (activeTab) {
      case 'mine':
        return (
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center py-8">
              <MiningButton />
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
              <LuckyWheel />
              <PrestigePanel />
            </div>
          </div>
        );
      case 'shop':
        return (
          <div className="grid gap-8 md:grid-cols-2">
            <TradingBots />
            <Upgrades />
          </div>
        );
      case 'guild':
        return (
          <div className="grid gap-6 lg:grid-cols-2">
            <GuildRaid />
            <Forge />
          </div>
        );
      case 'market':
        return <Marketplace />;
      case 'profile':
        return (
          <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <P2PTransfer />
              <NFTHallOfFame />
            </div>
            <Leaderboard />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Header />
      <DailyReward />
      
      {/* Desktop Navigation */}
      <nav className="hidden md:block sticky top-[73px] z-30 bg-card/95 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 py-2">
            {['mine', 'shop', 'guild', 'market', 'profile'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl font-medium capitalize transition-all ${
                  activeTab === tab
                    ? 'gradient-bronze text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-6">
        {renderContent()}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
