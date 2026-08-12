import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform, useMotionValue } from 'motion/react';
import { StethoscopeIcon, Activity, Hexagon, Circle } from 'lucide-react';
import { useTheme } from 'next-themes';

export function LoginWelcome() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Mouse position for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const parallaxX1 = useTransform(smoothX, [-1, 1], [-15, 15]);
  const parallaxY1 = useTransform(smoothY, [-1, 1], [-15, 15]);
  
  const parallaxX2 = useTransform(smoothX, [-1, 1], [-30, 30]);
  const parallaxY2 = useTransform(smoothY, [-1, 1], [-30, 30]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  const handleMouseMove = (e: React.MouseEvent) => {
    if (shouldReduceMotion) return;
    
    // Calculate normalized mouse position from -1 to 1
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Animation variants
  const floatAnimation = shouldReduceMotion ? {} : {
    y: [0, -15, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as any
    }
  };

  const pulseAnimation = shouldReduceMotion ? {} : {
    scale: [1, 1.05, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as any
    }
  };
  
  const orbitAnimation = shouldReduceMotion ? {} : {
    rotate: [0, 360],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear" as any
    }
  };
  
  const reverseOrbitAnimation = shouldReduceMotion ? {} : {
    rotate: [360, 0],
    transition: {
      duration: 25,
      repeat: Infinity,
      ease: "linear" as any
    }
  };

  return (
    <div 
      className={`relative hidden h-full flex-col p-10 lg:flex overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0A0A0C] text-white border-r border-white/5' : 'bg-[#FAFAF9] text-slate-900 border-r border-black/5'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      
      {/* Background ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={pulseAnimation}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-primary' : 'bg-primary/40'}`} 
        />
      </div>

      <div className="relative z-20 flex items-center text-xl font-medium gap-2">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-white/10' : 'bg-primary/10'}`}>
          <StethoscopeIcon className={`h-6 w-6 ${isDark ? 'text-white' : 'text-primary'}`} />
        </div>
        <span className="font-semibold tracking-tight">MediCore HMS</span>
      </div>

      {/* 3D-like Composition */}
      <div className="relative flex-1 flex items-center justify-center min-h-[400px] w-full z-10">
        
        {/* Central Core */}
        <motion.div 
          animate={floatAnimation}
          style={{ x: parallaxX1, y: parallaxY1 }}
          className="relative flex items-center justify-center"
        >
          {/* Glass Sphere */}
          <div className={`relative w-48 h-48 rounded-full backdrop-blur-xl border ${isDark ? 'bg-white/5 border-white/20 shadow-[0_0_40px_rgba(22,132,91,0.2)]' : 'bg-white/40 border-white/60 shadow-[0_20px_40px_rgba(11,107,79,0.1)]'} flex items-center justify-center overflow-hidden z-20`}>
             <div className={`absolute inset-0 opacity-50 bg-gradient-to-br ${isDark ? 'from-primary/40 to-transparent' : 'from-primary/20 to-transparent'}`} />
             <Activity className="w-16 h-16 text-primary opacity-80" />
             
             {/* Inner reflections */}
             <div className="absolute top-4 left-6 w-12 h-6 rounded-full bg-white/30 blur-sm rotate-[-45deg]" />
             <div className="absolute bottom-4 right-6 w-16 h-8 rounded-full bg-black/5 blur-md rotate-[-45deg]" />
          </div>

          {/* Orbit 1 */}
          <motion.div animate={orbitAnimation} className={`absolute w-[350px] h-[350px] rounded-full border border-dashed ${isDark ? 'border-white/10' : 'border-primary/20'} z-10 flex items-center justify-center`}>
             <div className={`absolute -top-3 w-6 h-6 rounded-full flex items-center justify-center backdrop-blur-md border ${isDark ? 'bg-white/10 border-white/20' : 'bg-white border-primary/20 shadow-sm'}`}>
                <div className="w-2 h-2 rounded-full bg-primary" />
             </div>
             <div className={`absolute -bottom-4 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border ${isDark ? 'bg-white/10 border-white/20' : 'bg-white border-primary/20 shadow-sm'}`}>
                <Activity className="w-4 h-4 text-primary" />
             </div>
          </motion.div>

          {/* Orbit 2 */}
          <motion.div animate={reverseOrbitAnimation} style={{ x: parallaxX2, y: parallaxY2 }} className={`absolute w-[480px] h-[480px] rounded-full border ${isDark ? 'border-white/5' : 'border-primary/10'} z-0 flex items-center justify-center`}>
            <div className={`absolute -right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border ${isDark ? 'bg-white/10 border-white/20' : 'bg-white border-primary/20 shadow-sm'}`}>
                <Hexagon className="w-5 h-5 text-primary" />
             </div>
             <div className={`absolute -left-3 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md border ${isDark ? 'bg-white/10 border-white/20' : 'bg-white border-primary/20 shadow-sm'}`}>
                <Circle className="w-3 h-3 text-primary" />
             </div>
          </motion.div>
        </motion.div>
        
      </div>

      <div className="relative z-20 mt-auto mb-10 max-w-md">
        <h2 className="text-3xl font-semibold tracking-tight mb-3">
          Your intelligent healthcare workspace.
        </h2>
        <p className={`text-base leading-relaxed ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
          Securely manage patients, appointments, clinical records and healthcare operations from one connected platform.
        </p>
        <div className="mt-6 inline-flex items-center text-sm font-medium text-primary">
          Let's get you started 
          <motion.span 
            animate={shouldReduceMotion ? {} : { x: [0, 5, 0] }} 
            transition={{ duration: 1.5, repeat: Infinity }}
            className="ml-2"
          >
            →
          </motion.span>
        </div>
      </div>
    </div>
  );
}