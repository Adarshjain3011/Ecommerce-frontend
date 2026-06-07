import React from 'react';

interface HeaderProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  showMenuToggle?: boolean;
  onLogout?: () => void;
  userName?: string;
  userInitials?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  isCollapsed, 
  onToggleCollapse, 
  showMenuToggle = true,
  onLogout,
  userName = 'User',
  userInitials = 'U'
}) => (
  <header className="fixed top-0 left-0 right-0 h-16 bg-primary text-white flex items-center justify-between shadow-lg z-50">
    <div className="flex items-center">
      {/* Logo Section - Fixed width matching sidebar */}
      <div className={`flex items-center justify-between px-2 transition-all duration-300 ${
        showMenuToggle ? (isCollapsed ? 'w-21' : 'w-64') : 'w-auto'
      }`}>
        <span className={`text-lg font-bold tracking-wide ${isCollapsed ? 'hidden' : 'block'}`}>PAYRISE</span>
        {isCollapsed && showMenuToggle && (
          <span className="text-lg font-bold tracking-wide">PR</span>
        )}
        {showMenuToggle && onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200"
            title={isCollapsed ? 'Expand Menu' : 'Collapse Menu'}
          >
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${
                isCollapsed ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
      </div>
      {!showMenuToggle && (
        <div className="px-6">
          <span className="text-lg font-bold tracking-wide">PAYRISE</span>
        </div>
      )}
    </div>
    <div className="flex items-center gap-6 px-6">
      {/* User info */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <span className="font-bold text-sm">{userInitials}</span>
        </div>
        <span className="font-medium">{userName}</span>
      </div>
      <button 
        onClick={onLogout}
        className="hover:text-gray-200 transition" 
        title="Logout"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </div>
  </header>
);

export default Header;
