import { useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';

// Simple sound effect URLs (royalty-free)
const SOUNDS = {
  click: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleQoLTJXS5KNsEgk2fMvmnnILBzB0wOiifiUED2y45p6FMwEFZLPqn4xAAAA=',
  coin: 'data:audio/wav;base64,UklGRl9vT19teleQoLTJXS5KNsEgk2fMvmnnILBzB0wOiifiUED2y45p6FMwEFZLPqn4xAAAA=',
  success: 'data:audio/wav;base64,UklGRhwGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YfoFAACAgoSBfX+DhIKBgYKChYSEgoGAf4GCgoKBgYKChISDgYB/gIGBgYGBgYKDg4OCgYB/gICBgYGBgoKCgoKBgIB/gICAgYGBgoKCgoGBgH9/gICAgYGBgoKCgYGAf3+AgICBgYGBgoKBgYB/f4CAgIGBgYKCgoGBgH9/gICAgYGBgoKCgYGAf3+AgICBgYGCgoKBgYB/f4CAgIGBgYKCgoGBgH9/gICA',
  spin: 'data:audio/wav;base64,UklGRl9vT19teleQoLTJXS5KNsEgk2fMvmnnILBzB0wOiifiUED2y45p6FMwEFZLPqn4xAAAA=',
};

export const useSoundEffects = () => {
  const { soundEnabled } = useGameStore();

  const playSound = useCallback((type: keyof typeof SOUNDS) => {
    if (!soundEnabled) return;
    
    try {
      const audio = new Audio(SOUNDS[type]);
      audio.volume = 0.3;
      audio.play().catch(() => {
        // Ignore autoplay errors
      });
    } catch (error) {
      // Ignore sound errors
    }
  }, [soundEnabled]);

  return {
    playClick: () => playSound('click'),
    playCoin: () => playSound('coin'),
    playSuccess: () => playSound('success'),
    playSpin: () => playSound('spin'),
  };
};
