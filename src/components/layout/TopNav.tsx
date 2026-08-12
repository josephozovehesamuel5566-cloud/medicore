import { toast } from 'sonner';
import React, { useState } from 'react';
import {
  Bell,
  Search,
  MessageSquare,
  HelpCircle,
  Menu,
  User as UserIcon,
  Settings,
  LogOut,
  Building2,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  Laptop,
  Pill
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal
} from '@/components/ui/dropdown-menu';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { MobileSidebar } from './Sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface TopNavProps {
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export function TopNav({ isSidebarCollapsed, toggleSidebar }: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { setTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Mock toggle theme function for dropdown
  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    setTheme(theme);
  };

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-2 md:gap-4">
        {/* Desktop Sidebar Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="hidden md:flex text-muted-foreground hover:text-foreground h-9 w-9"
          onClick={toggleSidebar}
        >
          {isSidebarCollapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}
        </Button>
        
        {/* Mobile Sidebar Toggle */}
        <MobileSidebar />
        
        {/* Hospital Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="hidden sm:flex gap-2 h-9 border-border bg-card shadow-sm">
              <Building2 className="h-4 w-4 text-primary" />
              <span className="font-medium">MediCore General</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>Select Facility</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="font-medium bg-muted/50">
              MediCore General Hospital
              <Badge variant="secondary" className="ml-auto text-[10px]">Current</Badge>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.success('Switched to MediCore City Clinic')}>MediCore City Clinic</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.success('Switched to MediCore Women\'s Center')}>MediCore Women's Center</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {/* Global Search */}
        <Button
          variant="outline"
          className="w-9 h-9 p-0 md:w-64 md:px-3 md:justify-start text-muted-foreground bg-muted/30 border-border shadow-sm hover:bg-muted/50"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="h-4 w-4 md:mr-2" />
          <span className="hidden md:inline-flex text-sm font-normal">Search patients, IDs, etc...</span>
          <kbd className="hidden md:inline-flex ml-auto pointer-events-none items-center gap-1 rounded border border-border bg-muted/50 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
        <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
          <CommandInput placeholder="Search patients, doctors, or settings..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Patients">
              <CommandItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Amina Yusuf</span>
                <span className="ml-auto text-muted-foreground text-xs">PT-001284</span>
              </CommandItem>
              <CommandItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>David Okon</span>
                <span className="ml-auto text-muted-foreground text-xs">PT-001285</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Appointments">
              <CommandItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Amina Yusuf — 10:30 AM</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Prescriptions">
              <CommandItem>
                <Pill className="mr-2 h-4 w-4" />
                <span>Prescription #RX-02931</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>

        {/* Quick Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="default" size="sm" className="hidden md:flex h-9 shadow-sm">
              <Plus className="h-4 w-4 mr-2" />
              New
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => navigate('/app/patients')}>Register Patient</DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/app/appointments')}>Book Appointment</DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/app/clinical/records')}>Start Consultation</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => navigate('/app/pharmacy')}>Create Prescription</DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/app/laboratory')}>Order Lab Test</DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/app/billing')}>Create Invoice</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center gap-1 ml-1 md:ml-2 border-l border-border pl-2 md:pl-3">
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-9 w-9 text-muted-foreground hover:text-foreground">
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-destructive" />
                <span className="sr-only">Notifications</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-80 overflow-y-auto">
                <DropdownMenuItem className="p-3 items-start gap-3 cursor-pointer" onClick={() => navigate('/app/appointments')}>
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center mt-0.5">
                    <UserIcon className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-sm">New Appointment</span>
                    <span className="text-xs text-muted-foreground">Amina Yusuf booked for 10:30 AM tomorrow.</span>
                    <span className="text-[10px] text-muted-foreground mt-1">10 mins ago</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="p-3 items-start gap-3 cursor-pointer" onClick={() => navigate('/app/pharmacy')}>
                  <div className="h-8 w-8 rounded-full bg-warning/10 text-warning flex items-center justify-center mt-0.5">
                    <Pill className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-sm">Low Stock Alert</span>
                    <span className="text-xs text-muted-foreground">Paracetamol 500mg is below threshold.</span>
                    <span className="text-[10px] text-muted-foreground mt-1">1 hr ago</span>
                  </div>
                </DropdownMenuItem>
              </div>
              <DropdownMenuSeparator />
              <div className="p-2 text-center">
                <Button variant="link" size="sm" className="w-full text-xs h-8" onClick={() => toast.success('All notifications cleared')}>View all notifications</Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Messages */}
          <Button variant="ghost" size="icon" className="hidden sm:flex h-9 w-9 text-muted-foreground hover:text-foreground" onClick={() => toast.success('You have no new messages.')}>
            <MessageSquare className="h-[18px] w-[18px]" />
            <span className="sr-only">Messages</span>
          </Button>
          
          {/* Help */}
          <Button variant="ghost" size="icon" className="hidden sm:flex h-9 w-9 text-muted-foreground hover:text-foreground" onClick={() => window.open('mailto:support@medicore.com')}>
            <HelpCircle className="h-[18px] w-[18px]" />
            <span className="sr-only">Help</span>
          </Button>

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full ml-1 md:ml-2 overflow-hidden ring-1 ring-border/50">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=random`} alt={user?.name || "User"} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">{user?.name?.substring(0, 2).toUpperCase() || 'DR'}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user?.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user?.email}
                  </p>
                  <div className="mt-2">
                    <Badge variant="outline" className="text-[10px] capitalize font-medium">{user?.role}</Badge>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => navigate('/app/settings')}>
                  <UserIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/app/settings')}>
                  <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Preferences</span>
                </DropdownMenuItem>
                
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger aria-label="Switch theme">
                    <Sun className="mr-2 h-4 w-4 text-muted-foreground dark:hidden" />
                    <Moon className="mr-2 h-4 w-4 text-muted-foreground hidden dark:block" />
                    <span>Theme</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem onClick={() => handleThemeChange('light')} aria-label="Light mode">
                        <Sun className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>Light</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleThemeChange('dark')} aria-label="Dark mode">
                        <Moon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>Dark</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleThemeChange('system')} aria-label="System theme">
                        <Laptop className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>System</span>
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>

              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => window.open('mailto:support@medicore.com')}>
                <HelpCircle className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Help & Support</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
