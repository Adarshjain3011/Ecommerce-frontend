import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

export interface MenuItem {
  label: string;
  path?: string;
  icon?: string;
  children?: MenuItem[];
}

interface MainLayoutProps {
  menu: MenuItem[];
  onLogout?: () => void;
  userName?: string;
  userInitials?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({ menu, onLogout, userName, userInitials }) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <Header 
        isCollapsed={isCollapsed} 
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        showMenuToggle={menu.length > 0}
        onLogout={onLogout}
        userName={userName}
        userInitials={userInitials}
      />
      <div className="flex">
        {/* Fixed Sidebar */}
        {menu.length > 0 && <Sidebar menu={menu} isCollapsed={isCollapsed} />}
        {/* Main Content */}
        <main className={`flex-1 pt-16 transition-all duration-300 flex flex-col min-h-screen ${menu.length > 0 ? (isCollapsed ? 'ml-0 lg:ml-20' : 'ml-0 lg:ml-64') : ''}`}> 
          <div className="px-2 sm:px-4 lg:px-4 xl:px-4 py-4 xl:py-4 flex-1">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
