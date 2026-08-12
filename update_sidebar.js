const fs = require('fs');
let content = fs.readFileSync('src/components/layout/Sidebar.tsx', 'utf-8');

const oldSidebarStart = content.indexOf('interface SidebarProps {');
const returnStatement = content.indexOf('return (', oldSidebarStart);

const newSidebar = `interface SidebarProps {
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

  `;

content = content.substring(0, oldSidebarStart) + newSidebar + content.substring(returnStatement);
fs.writeFileSync('src/components/layout/Sidebar.tsx', content);
