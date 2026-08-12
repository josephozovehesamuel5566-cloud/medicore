import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { StethoscopeIcon, Sun, Moon, Activity, Eye, EyeOff } from 'lucide-react';
import { LoginWelcome } from '@/components/auth/LoginWelcome';
import { useTheme } from 'next-themes';
import { motion, useReducedMotion } from 'motion/react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Email and password are required');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await login(email, password);
      
      // We need to parse the user's role AFTER login (since login updates context, but we need it here for routing)
      // So we can just fetch the user from localStorage temporarily to know where to route
      const storedUser = localStorage.getItem('medicore_user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        
        let redirectPath = '/admin';
        switch (user.role) {
          case 'super_admin':
          case 'hospital_admin':
            redirectPath = '/admin';
            break;
          case 'doctor':
            redirectPath = '/portal/doctor';
            break;
          case 'nurse':
            redirectPath = '/portal/nurse';
            break;
          case 'lab_scientist':
            redirectPath = '/portal/laboratory';
            break;
          case 'pharmacist':
            redirectPath = '/portal/pharmacy';
            break;
          case 'radiologist':
            redirectPath = '/portal/radiology';
            break;
          case 'records_officer':
            redirectPath = '/portal/records';
            break;
          case 'receptionist':
            redirectPath = '/portal/front-desk';
            break;
          case 'billing_officer':
            redirectPath = '/portal/billing';
            break;
          case 'inventory_officer':
            redirectPath = '/portal/inventory';
            break;
          case 'patient':
            redirectPath = '/portal/patient';
            break;
        }
        navigate(redirectPath);
      }
    } catch (err: any) {
      toast.error(err.message || 'Unable to sign in. Please check your email and password and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoFill = (demoEmail: string) => {
    setEmail(demoEmail);
    // Password is NOT auto-filled per security requirements.
    // The user must still enter the demo password 'Medicore123!'
    toast.info('Demo email filled. Please enter the password (Medicore123!)');
  };

  const floatAnimation = shouldReduceMotion ? {} : {
    y: [0, -10, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as any
    }
  };

  return (
    <div className="container relative h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0 bg-background">
      
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute right-4 top-4 md:right-8 md:top-8 z-50 text-muted-foreground hover:text-foreground"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
      >
        <Sun className="h-5 w-5 dark:hidden" />
        <Moon className="h-5 w-5 hidden dark:block" />
        <span className="sr-only">Toggle theme</span>
      </Button>

      <LoginWelcome />

      <div className="lg:p-8 w-full flex justify-center py-10 overflow-y-auto max-h-screen">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
          
          {/* Mobile Visual Header */}
          <div className="flex flex-col space-y-2 text-center lg:text-left">
            <div className="lg:hidden flex flex-col items-center justify-center mb-6">
              <div className="flex items-center gap-2 text-foreground mb-8">
                <StethoscopeIcon className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold tracking-tight">MediCore HMS</span>
              </div>
              
              {/* Compact 3D Visual for Mobile */}
              <motion.div 
                animate={floatAnimation}
                className="relative w-24 h-24 mb-6 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 shadow-[0_10px_30px_rgba(11,107,79,0.15)] dark:bg-white/5 dark:border-white/10 dark:shadow-[0_0_30px_rgba(22,132,91,0.1)]"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent opacity-50" />
                <Activity className="w-8 h-8 text-primary opacity-90 relative z-10" />
                <div className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/40 blur-[2px] rotate-[-45deg]" />
              </motion.div>
            </div>
            
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>
          
          <Card className="border-border shadow-lg shadow-black/5 dark:shadow-none">
            <form onSubmit={handleLogin}>
              <CardContent className="pt-6 space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="name@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                    className="h-11"
                    autoComplete="email"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <button type="button" onClick={() => toast.info('Forgot password workflow will be available in production')} className="text-sm font-medium text-primary hover:underline">
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Input 
                      id="password" 
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required 
                      className="h-11 pr-10"
                      autoComplete="current-password"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="remember" className="rounded border-border text-primary focus:ring-primary h-4 w-4" />
                  <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">Remember me</Label>
                </div>

              </CardContent>
              <CardFooter className="pb-6 flex-col gap-4">
                <Button className="w-full h-11 text-base font-medium shadow-sm" type="submit" disabled={isLoading}>
                  {isLoading ? 'Signing in...' : 'Sign in'}
                </Button>
                
                <div className="w-full flex justify-between items-center text-sm border-t border-border/50 pt-4 mt-2">
                  <span className="text-muted-foreground">New to MediCore?</span>
                  <button 
                    type="button" 
                    onClick={() => navigate('/register')}
                    className="font-medium text-primary hover:underline"
                  >
                    Create Patient Account
                  </button>
                </div>
                
                <div className="w-full flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Staff member?</span>
                  <button 
                    type="button" 
                    onClick={() => toast.info('Staff accounts must be provisioned by an Administrator. Please contact your IT department.')}
                    className="font-medium text-primary hover:underline"
                  >
                    Staff Account Setup
                  </button>
                </div>
              </CardFooter>
            </form>
          </Card>
          
          <div className="space-y-4 pt-4 border-t border-border/50">
            <p className="text-sm text-center font-medium text-muted-foreground">Explore Demo</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Button type="button" variant="outline" size="sm" onClick={() => handleDemoFill('admin@medicore.com')}>Admin</Button>
              <Button type="button" variant="outline" size="sm" onClick={() => handleDemoFill('doctor@medicore.com')}>Doctor</Button>
              <Button type="button" variant="outline" size="sm" onClick={() => handleDemoFill('nurse@medicore.com')}>Nurse</Button>
              <Button type="button" variant="outline" size="sm" onClick={() => handleDemoFill('lab@medicore.com')}>Laboratory</Button>
              <Button type="button" variant="outline" size="sm" onClick={() => handleDemoFill('pharmacist@medicore.com')}>Pharmacy</Button>
              <Button type="button" variant="outline" size="sm" onClick={() => handleDemoFill('patient@medicore.com')}>Patient</Button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
