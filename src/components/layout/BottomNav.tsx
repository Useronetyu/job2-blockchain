import { motion } from 'framer-motion';
import { Pickaxe, ShoppingBag, Users, Store, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'mine', label: 'Mine', icon: Pickaxe },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
  { id: 'guild', label: 'Guild', icon: Users },
  { id: 'market', label: 'Market', icon: Store },
  { id: 'profile', label: 'Profile', icon: User },
];

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  return (
    <nav className="bottom-nav md:hidden">
      <div className="flex items-center justify-around py-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => onTabChange(tab.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <div className={`relative p-2 rounded-xl transition-all ${
                isActive ? 'bg-bronze/10' : ''
              }`}>
                <Icon className={`h-6 w-6 ${isActive ? 'text-bronze' : 'text-muted-foreground'}`} />
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl bg-bronze/10"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
              </div>
              <span className={`text-xs mt-1 ${isActive ? 'text-bronze font-medium' : 'text-muted-foreground'}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};
