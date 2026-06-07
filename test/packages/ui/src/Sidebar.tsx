
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export type SidebarMenuItem = {
  label: string;
  path?: string;
  icon?: React.ReactNode;
  children?: SidebarMenuItem[];
};

interface SidebarProps {
  menu: SidebarMenuItem[];
  isCollapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ menu, isCollapsed = false }) => {
  const [openSubmenus, setOpenSubmenus] = useState<string[]>([]);
  const location = useLocation();

  const toggleSubmenu = (label: string) => {
    setOpenSubmenus(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const isActive = (path?: string) => {
    if (!path) return false;
    return location.pathname === path;
  };

  const hasActiveChild = (children?: SidebarMenuItem[]) => {
    if (!children) return false;
    return children.some(child => isActive(child.path));
  };

  return (
    <aside 
      className={`${
        isCollapsed ? 'w-21' : 'w-64'
      } bg-white border-r border-gray-200 h-[calc(100vh-4rem)] fixed top-16 left-0 z-40 shadow-lg transition-all duration-300 ease-in-out`}
    >
      {/* Sidebar Content */}
      <nav className="flex flex-col p-2 space-y-1 overflow-y-auto h-full">
        {menu.map((item, index) => (
          <div key={index}>
            {/* Main Menu Item */}
            {item.children ? (
              <button
                onClick={() => toggleSubmenu(item.label)}
                className={`w-full flex items-center justify-between py-3 px-4 rounded-lg transition-all duration-200 ${
                  hasActiveChild(item.children)
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {item.icon && <span className="flex-shrink-0 text-xl">{item.icon}</span>}
                  {!isCollapsed && <span className="font-medium">{item.label}</span>}
                </div>
                {!isCollapsed && (
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openSubmenus.includes(item.label) ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
            ) : (
              <Link
                to={item.path || '#'}
                className={`flex items-center space-x-3 py-3 px-4 rounded-lg transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.icon && <span className="flex-shrink-0 text-xl">{item.icon}</span>}
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            )}

            {/* Submenu */}
            {item.children && !isCollapsed && openSubmenus.includes(item.label) && (
              <div className="mt-1 ml-4 space-y-1 border-l-2 border-gray-200 pl-4">
                {item.children.map((child, childIndex) => (
                  <Link
                    key={childIndex}
                    to={child.path || '#'}
                    className={`flex items-center space-x-3 py-2 px-3 rounded-lg text-sm transition-all duration-200 ${
                      isActive(child.path)
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {child.icon && <span className="flex-shrink-0 text-base">{child.icon}</span>}
                    <span>{child.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

