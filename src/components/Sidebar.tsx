import { NavLink, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useI18n } from '@/context/I18nContext';
import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, Award, Users, ChevronLeft, ChevronRight, Plus, Send, LogOut } from 'lucide-react';
import { storage } from '@/lib/storage';
import { useState, useEffect, useRef } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { t } = useI18n();
  const { logout } = useAuth();
  const location = useLocation();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [isCollapsed, setIsCollapsed] = useState(() => storage.getSidebarCollapsed());

  useEffect(() => {
    storage.setSidebarCollapsed(isCollapsed);
  }, [isCollapsed]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!sidebarRef.current) return;
      const clickedOutside = !sidebarRef.current.contains(event.target as Node);
      if (!clickedOutside) return;

      if (window.innerWidth < 1024) {
        // On mobile/tablet: fully close the sidebar
        if (isOpen) onClose();
      } else {
        // On desktop: behave like pressing "Menú principal" (collapse)
        setIsCollapsed(true);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const toggleCollapsed = () => {
    setIsCollapsed(!isCollapsed);
  };

  const sidebarItems = [
    {
      title: t.navbar.dashboard,
      href: '/dashboard',
      icon: LayoutDashboard
    },
    {
      title: t.navbar.badges,
      href: '/badges',
      icon: Award,
      children: [
        {
          title: t.navbar.createTemplate,
          href: '/badges/create-template',
          icon: Plus
        }
      ]
    },
    {
      title: t.navbar.earners,
      href: '/badges/earners',
      icon: Users
    },
    {
      title: t.navbar.issue,
      href: '/issue',
      icon: Send
    }
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={cn(
          "fixed top-16 left-0 z-50 h-[calc(100vh-4rem)] transition-all duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          isCollapsed ? "w-16" : "w-64"
        )}
        style={{ background: 'linear-gradient(135deg, #073868 0%, #000000 100%)', color: 'white' }}
      >
        <div className="flex flex-col h-full">
          {/* Collapse button */}
          <div className="p-4 border-b border-white/20">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleCollapsed}
              className="w-full justify-start text-white hover:text-white hover:bg-white/20 gap-2"
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              {!isCollapsed && <span className="text-sm">{t.navbar.mainMenu}</span>}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => (
                <div key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.href === '/badges'}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        isCollapsed ? "px-2 justify-center" : "px-3",
                        isActive
                          ? "bg-white/20 text-white font-semibold"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      )
                    }
                    onClick={() => {
                      if (window.innerWidth < 1024) onClose();
                    }}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {!isCollapsed && <span>{item.title}</span>}
                  </NavLink>

                  {/* Children items */}
                  {item.children && !isCollapsed && (
                    <div className="ml-6 mt-2 space-y-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.href}
                          to={child.href}
                            className={({ isActive }) =>
                              cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                                isActive
                                  ? "bg-white/20 text-white font-semibold"
                                  : "text-white/70 hover:bg-white/10 hover:text-white"
                              )
                            }
                          onClick={() => {
                            if (window.innerWidth < 1024) onClose();
                          }}
                        >
                          <child.icon className="h-4 w-4 flex-shrink-0" />
                          <span>{child.title}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Logout button */}
          <div className="p-4 border-t border-white/20">
            <Button
              variant="ghost"
              onClick={logout}
              className={cn(
                "w-full justify-start text-white/80 hover:bg-white/20 gap-2",
                isCollapsed && "justify-center"
              )}
            >
              <LogOut className="h-4 w-4 flex-shrink-0" />
              {!isCollapsed && <span className="text-sm">{t.navbar.logout}</span>}
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};