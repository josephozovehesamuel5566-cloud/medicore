import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Activity,
  Stethoscope,
  ClipboardList,
  ActivityIcon,
  Pill,
  Syringe,
  TestTube,
  FileBox,
  Microscope,
  Box,
  CreditCard,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  StethoscopeIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarItemProps {
  icon: React.ElementType;
  title: string;
  href?: string;
  isCollapsed?: boolean;
  subItems?: { title: string; href: string }[];
}

const SidebarItem = ({ icon: Icon, title, href, isCollapsed, subItems }: SidebarItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = href ? location.pathname === href : subItems?.some(item => location.pathname === item.href);

  if (subItems) {
    return (
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-full"
      >
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start h-9 px-3 font-normal",
              isCollapsed ? "justify-center" : "",
              isActive && "bg-secondary/60 font-medium text-foreground"
            )}
            title={isCollapsed ? title : undefined}
          >
            <Icon className={cn("h-[18px] w-[18px] shrink-0 text-muted-foreground", !isCollapsed && "mr-3", isActive && "text-primary")} />
            {!isCollapsed && (
              <>
                <span className="flex-1 text-left">{title}</span>
                {isOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
              </>
            )}
          </Button>
        </CollapsibleTrigger>
        {!isCollapsed && (
          <CollapsibleContent className="space-y-1 mt-1 pl-11 pr-3">
            {subItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "block px-3 py-1.5 text-sm rounded-md transition-colors",
                    isActive
                      ? "bg-secondary/60 text-foreground font-medium"
                      : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
                  )
                }
              >
                {item.title}
              </NavLink>
            ))}
          </CollapsibleContent>
        )}
      </Collapsible>
    );
  }

  return (
    <NavLink
      to={href || "#"}
      className={({ isActive }) =>
        cn(
          "flex items-center h-9 px-3 rounded-md transition-colors group",
          isCollapsed ? "justify-center" : "",
          isActive
            ? "bg-secondary/60 text-foreground font-medium"
            : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
        )
      }
      title={isCollapsed ? title : undefined}
    >
      <Icon className={cn("h-[18px] w-[18px] shrink-0", !isCollapsed && "mr-3", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
      {!isCollapsed && <span className="text-sm">{title}</span>}
    </NavLink>
  );
};

interface SidebarProps {
  isCollapsed: boolean;
  role?: string;
}

export function Sidebar({ isCollapsed, role = 'hospital_admin' }: SidebarProps) {
  
  // Define navigation structure based on role
  type NavItem = {
    title: string;
    icon: React.ElementType;
    href?: string;
    subItems?: { title: string; href: string }[];
  };

  type NavGroup = {
    title: string;
    items: NavItem[];
  };

  const getNavigation = (currentRole: string): NavGroup[] => {
    switch (currentRole) {
      case 'super_admin':
      case 'hospital_admin':
        return [
          {
            title: "Hospital Management",
            items: [
              { title: "Dashboard", icon: LayoutDashboard, href: "/admin" },
              { title: "Patients", icon: Users, href: "/admin/patients" },
              { title: "Appointments", icon: Calendar, href: "/admin/appointments" },
            ]
          },
          {
            title: "Operations",
            items: [
              { title: "Billing", icon: CreditCard, href: "/admin/billing" },
              { title: "Inventory", icon: Box, href: "/admin/inventory" },
              { title: "Settings", icon: Settings, href: "/admin/settings" },
            ]
          }
        ];
      case 'doctor':
        return [
          {
            title: "Clinical Workspace",
            items: [
              { title: "Dashboard", icon: LayoutDashboard, href: "/portal/doctor/dashboard" },
              { title: "My Patients", icon: Users, href: "/portal/doctor/patients" },
              { title: "Appointments", icon: Calendar, href: "/portal/doctor/appointments" },
            ]
          }
        ];
      case 'lab_scientist':
        return [
          {
            title: "Laboratory Workspace",
            items: [
              { title: "Lab Requests", icon: TestTube, href: "/portal/laboratory" },
            ]
          }
        ];
      case 'pharmacist':
        return [
          {
            title: "Pharmacy Workspace",
            items: [
              { title: "Prescriptions", icon: Pill, href: "/portal/pharmacy" },
            ]
          }
        ];
      case 'patient':
        return [
          {
            title: "Patient Portal",
            items: [
              { title: "Dashboard", icon: LayoutDashboard, href: "/portal/patient/dashboard" },
              { title: "Appointments", icon: Calendar, href: "/portal/patient/appointments" },
            ]
          }
        ];
      default:
        return [
          {
            title: "Workspace",
            items: [
              { title: "Dashboard", icon: LayoutDashboard, href: "/app/dashboard" }
            ]
          }
        ];
    }
  };

  const filteredNavigation = getNavigation(role);

  return (
    <div className={cn(
      "h-full border-r border-border bg-card flex flex-col transition-all duration-300",
      isCollapsed ? "w-[72px]" : "w-[260px]"
    )}>
      <div className="h-14 flex items-center px-4 border-b border-border shrink-0">
        <div className="flex items-center gap-2 overflow-hidden font-semibold text-lg text-foreground">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shrink-0 shadow-sm">
            <StethoscopeIcon className="h-4 w-4" />
          </div>
          {!isCollapsed && <span className="truncate">MediCore</span>}
        </div>
      </div>
      
      <ScrollArea className="flex-1 py-4">
        <div className="space-y-6 px-3">
          {filteredNavigation.map((group, i) => (
            <div key={i} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 py-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  {group.title}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item, j) => (
                  <SidebarItem
                    key={j}
                    icon={item.icon}
                    title={item.title}
                    href={item.href}
                    isCollapsed={isCollapsed}
                    subItems={item.subItems}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

export function MobileSidebar() {
  const { user } = useAuth();
  
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-[280px] bg-card border-r border-border">
        <SheetHeader className="h-14 flex items-center px-4 border-b border-border shrink-0">
           <SheetTitle className="flex items-center gap-2 overflow-hidden font-semibold text-lg text-foreground text-left m-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shrink-0 shadow-sm">
              <StethoscopeIcon className="h-4 w-4" />
            </div>
            <span className="truncate">MediCore</span>
          </SheetTitle>
        </SheetHeader>
        <div className="h-[calc(100vh-3.5rem)] pb-8">
           <Sidebar isCollapsed={false} role={user?.role || 'admin'} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
