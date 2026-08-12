import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FeatureContent {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColorClass?: string;
  iconBgClass?: string;
}

interface HeroFloatingFeatureProps {
  items: FeatureContent[];
  position: 'left' | 'right';
  className?: string;
  delay?: number;
  duration?: number;
  verticalRange?: number[];
  intervalMs?: number;
}

export function HeroFloatingFeature({
  items,
  position,
  className,
  delay = 0,
  duration = 8,
  verticalRange = [0, 80, 150, 80, 0],
  intervalMs = 6000
}: HeroFloatingFeatureProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (items.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    
    return () => clearInterval(interval);
  }, [items.length, intervalMs]);

  const currentItem = items[currentIndex];
  const Icon = currentItem.icon;

  return (
    <motion.div
      className={cn(
        "absolute z-20 flex glass-panel rounded-2xl p-4 shadow-xl items-center gap-4 border border-white/40 dark:border-white/10 bg-white/70 dark:bg-black/70 backdrop-blur-xl",
        className
      )}
      initial={{ opacity: 0, x: prefersReducedMotion ? 0 : (position === 'left' ? -20 : 20) }}
      animate={{ 
        opacity: 1, 
        x: 0,
        y: prefersReducedMotion ? 0 : verticalRange
      }}
      transition={{
        opacity: { duration: 1, delay },
        x: { duration: 1, delay },
        y: prefersReducedMotion ? {} : { 
          duration, 
          repeat: Infinity, 
          ease: "easeInOut",
          times: [0, 0.25, 0.5, 0.75, 1],
          delay
        }
      }}
    >
      <div className={cn(
        "h-10 w-10 rounded-full flex items-center justify-center shrink-0 shadow-inner",
        currentItem.iconBgClass || "bg-primary/20",
        currentItem.iconColorClass || "text-primary"
      )}>
        <motion.div
          animate={prefersReducedMotion ? {} : { scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
          transition={prefersReducedMotion ? {} : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
      </div>
      
      <div className="flex flex-col gap-0.5 overflow-hidden w-36 md:w-44">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.title}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.4 }}
          >
            <h4 className="text-sm font-semibold text-foreground truncate tracking-tight">{currentItem.title}</h4>
            <p className="text-xs text-muted-foreground truncate font-medium">{currentItem.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
