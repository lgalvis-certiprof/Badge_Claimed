import { useEffect, useState } from 'react';
import { Topbar } from './Topbar';
import { Sidebar } from './Sidebar';
import { cn } from '@/lib/utils';
import { storage } from '@/lib/storage';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => storage.getSidebarCollapsed());

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { collapsed: boolean };
      setCollapsed(detail.collapsed);
    };
    window.addEventListener('sidebar:collapsed-changed', handler as EventListener);
    return () => window.removeEventListener('sidebar:collapsed-changed', handler as EventListener);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Topbar onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />
        
        <main className={cn(
          "flex-1 transition-all duration-300 ease-in-out",
          "lg:ml-64",
          collapsed && "lg:ml-16"
        )}>
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};