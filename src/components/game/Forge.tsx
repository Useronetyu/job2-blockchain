import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Sparkles, X } from 'lucide-react';

interface Resource {
  id: string;
  name: string;
  icon: string;
}

interface Recipe {
  input: [string, string];
  output: { id: string; name: string; icon: string; rarity: 'rare' | 'epic' | 'legendary' };
}

const RESOURCES: Resource[] = [
  { id: 'gold-ore', name: 'Gold Ore', icon: '🪨' },
  { id: 'crystal', name: 'Crystal', icon: '💎' },
  { id: 'ancient-coin', name: 'Ancient Coin', icon: '🪙' },
  { id: 'star-dust', name: 'Star Dust', icon: '✨' },
];

const RECIPES: Recipe[] = [
  { input: ['gold-ore', 'crystal'], output: { id: 'golden-crystal', name: 'Golden Crystal', icon: '💫', rarity: 'epic' } },
  { input: ['ancient-coin', 'star-dust'], output: { id: 'cosmic-relic', name: 'Cosmic Relic', icon: '🌟', rarity: 'legendary' } },
  { input: ['gold-ore', 'star-dust'], output: { id: 'lucky-charm', name: 'Lucky Charm', icon: '🍀', rarity: 'rare' } },
  { input: ['crystal', 'ancient-coin'], output: { id: 'mystic-gem', name: 'Mystic Gem', icon: '🔮', rarity: 'epic' } },
];

export const Forge = () => {
  const { addInventoryItem } = useGameStore();
  const { playSuccess } = useSoundEffects();
  const [slot1, setSlot1] = useState<Resource | null>(null);
  const [slot2, setSlot2] = useState<Resource | null>(null);
  const [result, setResult] = useState<Recipe['output'] | null>(null);
  const [forging, setForging] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const [draggedItem, setDraggedItem] = useState<Resource | null>(null);

  const handleDragStart = (resource: Resource) => {
    setDraggedItem(resource);
  };

  const handleDrop = (slot: 1 | 2) => {
    if (!draggedItem) return;
    if (slot === 1) {
      setSlot1(draggedItem);
    } else {
      setSlot2(draggedItem);
    }
    setDraggedItem(null);
    setResult(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const clearSlot = (slot: 1 | 2) => {
    if (slot === 1) setSlot1(null);
    else setSlot2(null);
    setResult(null);
  };

  const handleForge = async () => {
    if (!slot1 || !slot2) return;

    setForging(true);
    
    // Find matching recipe
    const recipe = RECIPES.find(r => 
      (r.input[0] === slot1.id && r.input[1] === slot2.id) ||
      (r.input[0] === slot2.id && r.input[1] === slot1.id)
    );

    await new Promise(resolve => setTimeout(resolve, 1000));
    setShowBurst(true);
    
    setTimeout(() => {
      setShowBurst(false);
      setForging(false);
      
      if (recipe) {
        setResult(recipe.output);
        addInventoryItem({
          id: recipe.output.id,
          name: recipe.output.name,
          rarity: recipe.output.rarity,
          icon: recipe.output.icon,
        });
        playSuccess();
      } else {
        // Random common item if no recipe matches
        setResult({ id: 'scrap', name: 'Metal Scrap', icon: '🔩', rarity: 'rare' });
      }
      
      setSlot1(null);
      setSlot2(null);
    }, 600);
  };

  const rarityColors = {
    rare: 'text-blue-500 bg-blue-50 border-blue-300',
    epic: 'text-purple-500 bg-purple-50 border-purple-300',
    legendary: 'text-gold bg-gold/10 border-gold',
  };

  return (
    <div className="premium-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-gold">
          <Sparkles className="h-7 w-7 text-accent-foreground" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">The Forge</h3>
          <p className="text-sm text-muted-foreground">Combine resources to craft items</p>
        </div>
      </div>

      {/* Crafting Area */}
      <div className="relative mb-6">
        <div className="flex items-center justify-center gap-4">
          {/* Slot 1 */}
          <div
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(1)}
            className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-dashed transition-all ${
              slot1 ? 'border-bronze bg-bronze/5' : 'border-muted-foreground/30 bg-muted'
            }`}
          >
            {slot1 ? (
              <>
                <span className="text-4xl">{slot1.icon}</span>
                <button
                  onClick={() => clearSlot(1)}
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">Drop here</span>
            )}
          </div>

          <span className="text-2xl font-bold text-muted-foreground">+</span>

          {/* Slot 2 */}
          <div
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(2)}
            className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-dashed transition-all ${
              slot2 ? 'border-bronze bg-bronze/5' : 'border-muted-foreground/30 bg-muted'
            }`}
          >
            {slot2 ? (
              <>
                <span className="text-4xl">{slot2.icon}</span>
                <button
                  onClick={() => clearSlot(2)}
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">Drop here</span>
            )}
          </div>

          <span className="text-2xl font-bold text-muted-foreground">=</span>

          {/* Result Slot */}
          <div className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border-2 ${
            result ? `${rarityColors[result.rarity]} border-solid` : 'border-dashed border-muted-foreground/30 bg-muted'
          }`}>
            {result ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
                className="text-4xl"
              >
                {result.icon}
              </motion.span>
            ) : (
              <span className="text-xl">❓</span>
            )}
            
            {/* Light Burst Effect */}
            <AnimatePresence>
              {showBurst && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1.5 }}
                  exit={{ opacity: 0, scale: 2 }}
                  className="absolute inset-0 rounded-2xl bg-gold/50"
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center"
          >
            <p className={`font-semibold ${rarityColors[result.rarity].split(' ')[0]}`}>
              {result.name} crafted!
            </p>
            <p className="text-xs text-muted-foreground capitalize">{result.rarity}</p>
          </motion.div>
        )}
      </div>

      {/* Forge Button */}
      <motion.button
        whileHover={{ scale: slot1 && slot2 ? 1.02 : 1 }}
        whileTap={{ scale: slot1 && slot2 ? 0.98 : 1 }}
        onClick={handleForge}
        disabled={!slot1 || !slot2 || forging}
        className={`w-full min-h-[48px] rounded-xl py-3 font-semibold transition-all mb-6 ${
          slot1 && slot2 && !forging
            ? 'gradient-premium text-primary-foreground shadow-card'
            : 'bg-muted text-muted-foreground'
        }`}
      >
        {forging ? '⚒️ Forging...' : '⚒️ Forge Item'}
      </motion.button>

      {/* Resources */}
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Available Resources</h4>
        <div className="grid grid-cols-4 gap-2">
          {RESOURCES.map(resource => (
            <motion.div
              key={resource.id}
              draggable
              onDragStart={() => handleDragStart(resource)}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center justify-center rounded-xl bg-secondary p-3 cursor-grab active:cursor-grabbing"
            >
              <span className="text-2xl mb-1">{resource.icon}</span>
              <span className="text-[10px] text-muted-foreground text-center">{resource.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
