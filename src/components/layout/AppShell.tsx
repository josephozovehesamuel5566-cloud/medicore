import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { Outlet, useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { useAuth } from '@/contexts/AuthContext';

export function AppShell() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  // Generate breadcrumbs from location
  const pathnames = location.pathname.split('/').filter((x) => x);
  
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden text-foreground">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar isCollapsed={isSidebarCollapsed} role={user?.role || 'admin'} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-full min-w-0">
        <TopNav 
          isSidebarCollapsed={isSidebarCollapsed} 
          toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
        />
        
        {/* Main Scrollable Area */}
        <main className="flex-1 overflow-auto bg-[#F7F8F4] dark:bg-[#10231C]/30">
          <div className="container p-4 md:p-6 lg:p-8 max-w-7xl mx-auto flex flex-col gap-6">
            
            {/* Dynamic Breadcrumbs */}
            {pathnames.length > 0 && (
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/" className="text-muted-foreground hover:text-foreground">Home</BreadcrumbLink>
                  </BreadcrumbItem>
                  {pathnames.map((value, index) => {
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;
                    const title = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

                    return (
                      <React.Fragment key={to}>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                          {isLast ? (
                            <BreadcrumbPage className="font-medium text-foreground">{title}</BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink href={to} className="text-muted-foreground hover:text-foreground">{title}</BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                      </React.Fragment>
                    );
                  })}
                </BreadcrumbList>
              </Breadcrumb>
            )}

            {/* Page Content from Router */}
            <div className="animate-in fade-in duration-300">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

