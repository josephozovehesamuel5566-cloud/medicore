import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { StethoscopeIcon, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    password: '',
    confirmPassword: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API registration delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      toast.success('Patient account created successfully!');
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="container h-screen flex flex-col items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border shadow-lg text-center p-6">
          <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
          <CardTitle className="text-2xl mb-2">Registration Complete</CardTitle>
          <CardDescription className="text-base mb-6">
            Your patient account has been successfully created. We've sent a verification email to <strong>{formData.email}</strong>.
          </CardDescription>
          <Button className="w-full h-11 text-base" onClick={() => navigate('/login')}>
            Return to Sign In
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="container h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="flex items-center gap-2 text-foreground mb-8 cursor-pointer" onClick={() => navigate('/login')}>
        <StethoscopeIcon className="h-6 w-6 text-primary" />
        <span className="text-xl font-semibold tracking-tight">MediCore HMS</span>
      </div>
      
      <Card className="w-full max-w-lg border-border shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Create Patient Account</CardTitle>
          <CardDescription>
            Register to manage your appointments, view lab results, and access your medical records securely.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleRegister}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" required value={formData.firstName} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" required value={formData.lastName} onChange={handleChange} />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" required value={formData.email} onChange={handleChange} autoComplete="email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" required value={formData.phone} onChange={handleChange} />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" required value={formData.dob} onChange={handleChange} />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 relative">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? 'text' : 'password'} 
                    required 
                    value={formData.password} 
                    onChange={handleChange}
                    className="pr-10"
                    autoComplete="new-password"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2 relative">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input 
                    id="confirmPassword" 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    required 
                    value={formData.confirmPassword} 
                    onChange={handleChange}
                    className="pr-10"
                    autoComplete="new-password"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full h-11" type="submit" disabled={isLoading}>
              {isLoading ? 'Creating Account...' : 'Register Account'}
            </Button>
            <div className="text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <button type="button" onClick={() => navigate('/login')} className="font-medium text-primary hover:underline">
                Sign In
              </button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
