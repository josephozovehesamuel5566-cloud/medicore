import { toast } from 'sonner';
import React, { MouseEvent, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import heroDashboardImg from '@/assets/images/apple_standard_dashboard_1786446122754.jpg';
import patientImg from '@/assets/images/patient_experience_app_1786446157364.jpg';
import clinicianImg from '@/assets/images/clinician_experience_ui_1786446171893.jpg';
import medicalPatternImg from '@/assets/images/medical_illustration_pattern_1786448830096.jpg';
import { 
  Shield, Activity, Users, Building, ChevronRight, 
  Stethoscope, FileText, Pill, FlaskConical, Calendar,
  BarChart, Lock
} from 'lucide-react';
import { HeroFloatingFeature } from '@/components/landing/HeroFloatingFeature';

const leftHeroFeatures = [
  {
    icon: Activity,
    title: "Patient Care",
    description: "Care team connected",
    iconColorClass: "text-success",
    iconBgClass: "bg-success/10"
  },
  {
    icon: Stethoscope,
    title: "Vitals",
    description: "Stable and monitored",
    iconColorClass: "text-primary",
    iconBgClass: "bg-primary/10"
  }
];

const rightHeroFeatures = [
  {
    icon: Calendar,
    title: "Appointments",
    description: "Confirmed for 10:30 AM",
    iconColorClass: "text-primary",
    iconBgClass: "bg-primary/10"
  },
  {
    icon: FileText,
    title: "Records",
    description: "Medical history updated",
    iconColorClass: "text-accent",
    iconBgClass: "bg-accent/10"
  }
];

const platformFeatures = [
  { id: 'emr', icon: FileText, title: "Electronic Medical Records", desc: "Comprehensive, instant access to patient histories and notes.", bgImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" },
  { id: 'appointments', icon: Calendar, title: "Intelligent Scheduling", desc: "Frictionless booking across departments and providers.", bgImage: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" },
  { id: 'laboratory', icon: FlaskConical, title: "Laboratory Integration", desc: "From order to verified result in one seamless flow.", bgImage: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1000" },
  { id: 'pharmacy', icon: Pill, title: "Digital Pharmacy", desc: "Integrated prescribing and real-time inventory management.", bgImage: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=1000" },
  { id: 'billing', icon: BarChart, title: "Revenue Cycle", desc: "Automated billing, claims processing, and financial visibility.", bgImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000" },
  { id: 'security', icon: Shield, title: "Role-Based Security", desc: "Enterprise-grade access controls and strict audit logging.", bgImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" },
];

function PlatformShowcase() {
  const [activeFeature, setActiveFeature] = useState(platformFeatures[0].id);
  const showcaseRef = React.useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!showcaseRef.current) return;
    const rect = showcaseRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    showcaseRef.current.style.setProperty('--mouse-x', `${x}px`);
    showcaseRef.current.style.setProperty('--mouse-y', `${y}px`);
  };
  
  return (
    <div 
      ref={showcaseRef} 
      onMouseMove={handleMouseMove}
      className="max-w-7xl mx-auto px-6 relative group"
    >
      <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)' }} />
      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance mb-6">
          One system.<br />Every part of care.
        </h2>
        <p className="text-lg md:text-xl text-background/70 leading-relaxed font-normal">
          MediCore unifies the entire healthcare experience. Patient records, clinical notes, laboratory results, and billing exist in perfect synchronization.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-4">
          {platformFeatures.map((feature, i) => (
            <motion.div 
              key={feature.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setActiveFeature(feature.id)}
              className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ease-out border ${activeFeature === feature.id ? 'bg-background/10 border-background/20 shadow-lg scale-[1.02]' : 'bg-transparent border-transparent hover:bg-background/5'}`}
            >
              <div className="flex items-start gap-4">
                <div className={`mt-1 p-3 rounded-xl transition-colors duration-300 ${activeFeature === feature.id ? 'bg-primary text-primary-foreground' : 'bg-background/10 text-background/80'}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${activeFeature === feature.id ? 'text-white' : 'text-background/80'}`}>{feature.title}</h3>
                  <p className={`leading-relaxed text-sm transition-colors duration-300 ${activeFeature === feature.id ? 'text-background/80' : 'text-background/50'}`}>{feature.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="relative aspect-square lg:aspect-auto lg:h-[700px] rounded-[32px] p-2 bg-background/5 border border-background/10 overflow-hidden">
          <div className="absolute inset-2 rounded-[24px] overflow-hidden bg-foreground flex items-center justify-center">
            {platformFeatures.map(feature => (
              <motion.div
                key={feature.id}
                initial={false}
                animate={{ 
                  opacity: activeFeature === feature.id ? 1 : 0,
                  scale: activeFeature === feature.id ? 1 : 0.95,
                  zIndex: activeFeature === feature.id ? 10 : 0
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center overflow-hidden rounded-[24px]"
              >
                <div 
                  className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[2s] ease-out" 
                  style={{ 
                    backgroundImage: `url(${feature.bgImage})`,
                    transform: activeFeature === feature.id ? 'scale(1)' : 'scale(1.1)'
                  }} 
                />
                <div className="absolute inset-0 z-0 bg-foreground/85 backdrop-blur-[4px]" />
                
                <div className="relative z-10 flex flex-col items-center justify-center">
                  <feature.icon className="w-24 h-24 mb-8 text-primary" />
                  <h4 className="text-2xl font-semibold text-background mb-4 drop-shadow-md">{feature.title} Preview</h4>
                  <p className="text-background/80 max-w-sm drop-shadow-md">Interactive preview for {feature.title.toLowerCase()} would be rendered here.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [1, 0.98]);

  // Mouse Parallax for Hero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);
  
  const heroRotateX = useTransform(smoothMouseY, [-1, 1], [1, -1]);
  const heroRotateY = useTransform(smoothMouseX, [-1, 1], [-1, 1]);
  const floatingParallaxX1 = useTransform(smoothMouseX, [-1, 1], [-8, 8]);
  const floatingParallaxY1 = useTransform(smoothMouseY, [-1, 1], [-8, 8]);
  const floatingParallaxX2 = useTransform(smoothMouseX, [-1, 1], [6, -6]);
  const floatingParallaxY2 = useTransform(smoothMouseY, [-1, 1], [6, -6]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x * 2);
    mouseY.set(y * 2);
  };
  
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-sm">
              <Stethoscope className="w-4 h-4" />
            </div>
            <span className="text-lg">MediCore</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#platform" className="relative group text-muted-foreground hover:text-foreground transition-colors duration-300">
              Platform
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#patients" className="relative group text-muted-foreground hover:text-foreground transition-colors duration-300">
              For Patients
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#clinicians" className="relative group text-muted-foreground hover:text-foreground transition-colors duration-300">
              For Clinicians
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#hospitals" className="relative group text-muted-foreground hover:text-foreground transition-colors duration-300">
              For Hospitals
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex text-sm font-medium" onClick={() => navigate('/login')}>Sign In</Button>
            <Button onClick={() => navigate('/login')} className="rounded-full shadow-sm">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative pt-32 pb-24 md:pt-48 md:pb-32 flex flex-col items-center justify-center px-6 text-center bg-background group/hero"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          e.currentTarget.style.setProperty('--hero-mouse-x', `${x}px`);
          e.currentTarget.style.setProperty('--hero-mouse-y', `${y}px`);
        }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover/hero:opacity-100 transition duration-500 z-0" style={{ background: 'radial-gradient(800px circle at var(--hero-mouse-x) var(--hero-mouse-y), rgba(11,107,79,0.04), transparent 40%)' }} />
        
        {/* Subtle Pattern */}
        <div 
          className="absolute inset-0 z-0 opacity-20 dark:opacity-10 pointer-events-none mix-blend-multiply dark:mix-blend-screen"
          style={{
            backgroundImage: `url(${medicalPatternImg})`,
            backgroundSize: '800px',
            backgroundRepeat: 'repeat',
            backgroundPosition: 'center top',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 50% 30%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)',
            maskImage: 'radial-gradient(ellipse 60% 70% at 50% 30%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)',
          }}
          aria-hidden="true"
        />

        <motion.div 
          style={{ opacity, scale }}
          className="max-w-4xl mx-auto flex flex-col items-center relative z-10"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance leading-[1.05] mb-8 text-foreground"
          >
            Healthcare,<br />Synchronized.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl mb-12 font-normal leading-relaxed"
          >
            One intelligent platform connecting patients, clinicians, and operations. From the first appointment to the complete continuum of care.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Button size="lg" className="rounded-full h-12 px-8 text-base shadow-sm" onClick={() => navigate('/login')}>
              Explore Platform
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-12 px-8 text-base bg-background" onClick={() => navigate('/login')}>
              See How It Works
            </Button>
          </motion.div>
        </motion.div>

        {/* Hero Product Visual */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl mx-auto px-4 mt-20 md:mt-24 perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div 
            style={{ rotateX: heroRotateX, rotateY: heroRotateY }}
            className="relative aspect-[16/9] w-full rounded-2xl md:rounded-[32px] p-2 bg-card border border-border shadow-2xl transform-gpu"
          >
            <div className="w-full h-full rounded-xl md:rounded-[24px] overflow-hidden border border-border/50 bg-muted">
              <img src={heroDashboardImg} alt="MediCore Dashboard Interface" className="w-full h-full object-cover" />
            </div>
            
            {/* Floating feature elements */}
            <motion.div style={{ x: floatingParallaxX1, y: floatingParallaxY1 }} className="absolute inset-0 pointer-events-none z-20">
              <HeroFloatingFeature 
                items={leftHeroFeatures}
                position="left"
                className="flex absolute top-[10%] md:top-[20%] left-0 md:-left-12 pointer-events-auto scale-75 md:scale-100 origin-top-left md:origin-center shadow-lg"
                delay={0.6}
                duration={12}
                intervalMs={6500}
                verticalRange={[0, 15, 30, 15, 0]}
              />
            </motion.div>
            
            <motion.div style={{ x: floatingParallaxX2, y: floatingParallaxY2 }} className="absolute inset-0 pointer-events-none z-20">
              <HeroFloatingFeature 
                items={rightHeroFeatures}
                position="right"
                className="flex absolute bottom-[10%] md:bottom-[20%] right-0 md:-right-12 pointer-events-auto scale-75 md:scale-100 origin-bottom-right md:origin-center shadow-lg"
                delay={0.9}
                duration={14}
                intervalMs={7500}
                verticalRange={[0, -15, -30, -15, 0]}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-balance mb-16"
          >
            Healthcare shouldn't feel fragmented.
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-12 text-left">
            {[
              { icon: Users, title: "Patients", desc: "Navigate disconnected services, repeat information, and struggle to access their complete health narrative." },
              { icon: Stethoscope, title: "Clinicians", desc: "Work across disjointed systems, losing precious time to administrative friction instead of patient care." },
              { icon: Building, title: "Administrators", desc: "Manage blind spots. Information gets trapped between departments, reducing operational efficiency." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section id="platform" className="py-24 md:py-32 bg-foreground text-background">
        <PlatformShowcase />
      </section>

      {/* Experiences */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto space-y-32">
          
          {/* Patient Experience */}
          <div id="patients" className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
                For Patients
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">Healthcare that starts with you.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Discover care, book appointments, access lab results, and message your care team through a calm, reassuring interface designed around your needs.
              </p>
              <ul className="space-y-4 pt-4">
                {['Seamless digital booking', 'Complete health history access', 'Secure provider messaging'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-base font-medium">
                    <ChevronRight className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square rounded-3xl p-2 bg-card border border-border shadow-lg group transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-muted">
                <img src={patientImg} alt="Patient Experience" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
            </div>
          </div>

          {/* Clinician Experience */}
          <div id="clinicians" className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative aspect-square rounded-3xl p-2 bg-card border border-border shadow-lg order-2 md:order-1 group transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-muted">
                <img src={clinicianImg} alt="Clinician Experience" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
                For Clinicians
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">More time for medicine.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A highly optimized workspace that reduces administrative friction. Fast charts, intelligent context, and precision tools designed for clinical excellence.
              </p>
              <ul className="space-y-4 pt-4">
                {['Instant patient context', 'Frictionless clinical documentation', 'Integrated lab and imaging results'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-base font-medium">
                    <ChevronRight className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Intelligence & Security */}
      <section className="py-24 md:py-32 px-6 border-t border-border/50 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-10 md:p-12 rounded-3xl border border-border shadow-sm space-y-6">
              <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">Clarity from complexity.</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Transform operational data into clear visibility. Monitor patient flow, appointment trends, and revenue cycles without writing a single query.
              </p>
            </div>
            <div className="bg-card p-10 md:p-12 rounded-3xl border border-border shadow-sm space-y-6">
              <div className="w-12 h-12 rounded-xl bg-success/5 flex items-center justify-center text-success">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">Enterprise trust.</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Enterprise-grade security. Role-based access controls, comprehensive audit logging, and strict data separation ensure patient information remains secure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 md:py-48 px-6 text-center bg-background">
        <div className="max-w-3xl mx-auto space-y-10">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-balance">
            The future of care is connected.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full h-12 px-10 text-base shadow-sm" onClick={() => navigate('/login')}>
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-12 px-10 text-base bg-background" onClick={() => toast.info('Feature available in production')}>
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/50 text-muted-foreground text-sm bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-foreground font-semibold">
              <div className="w-6 h-6 rounded flex items-center justify-center bg-primary text-primary-foreground">
                <Stethoscope className="w-3 h-3" />
              </div>
              MediCore
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Platform</h4>
            <ul className="space-y-3">
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Electronic Records</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Scheduling</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Billing & Revenue</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Pharmacy Integration</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Solutions</h4>
            <ul className="space-y-3">
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">For Clinics</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">For Hospitals</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">For Patients</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <ul className="space-y-3">
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Terms of Service</button></li>
              <li><button onClick={() => toast.info('Feature available in production')} className="hover:text-foreground transition-colors">Security Overview</button></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
