import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'

export interface MenuItem {
  label: string
  path?: string
  icon?: React.ReactNode
  children?: MenuItem[]
}

interface MainLayoutProps {
  menu?: MenuItem[]
  onLogout?: () => void
  userName?: string
  userInitials?: string
  logoTitle?: string
  logoSubtitle?: string
  contentClassName?: string
}

const MainLayout: React.FC<MainLayoutProps> = ({ 
  menu = [],
  onLogout,
  userName = 'User',
  userInitials = 'U',
  logoTitle = 'Portal',
  logoSubtitle: _logoSubtitle = 'ECOM B2B',
  contentClassName: _contentClassName = ''
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  const [openSubmenus, setOpenSubmenus] = React.useState<string[]>([])
  const location = useLocation()

  const toggleSubmenu = (label: string) => {
    setOpenSubmenus(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    )
  }

  const isActive = (path?: string) => {
    if (!path) return false
    return location.pathname === path
  }

  const hasActiveChild = (children?: MenuItem[]) => {
    if (!children) return false
    return children.some(child => isActive(child.path))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {menu.length > 0 && (
        <header className="fixed top-0 left-0 right-0 h-16 bg-primary-600 text-white flex items-center justify-between shadow-lg z-50">
          <div className="flex items-center">
            {/* Logo Section */}
            <div className={`flex items-center justify-between px-4 transition-all duration-300 ${
              isCollapsed ? 'w-20' : 'w-64'
            }`}>
              <span className={`text-lg font-bold ${isCollapsed ? 'hidden' : 'block'}`}>{logoTitle}</span>
              {isCollapsed && (
                <span className="text-lg font-bold mx-auto">{logoTitle.substring(0, 2)}</span>
              )}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-2 hover:bg-white/10 rounded-lg transition"
                title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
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
            </div>
          </div>
          <div className="flex items-center gap-4 px-6">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                <span className="font-bold text-sm">{userInitials}</span>
              </div>
              <span className="font-medium">{userName}</span>
            </div>
            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 hover:bg-white/10 rounded-lg transition"
                title="Logout"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            )}
          </div>
        </header>
      )}

      <div className="flex">
        {/* Sidebar */}
        {menu.length > 0 && (
          <aside
            className={`${
              isCollapsed ? 'w-20' : 'w-64'
            } bg-white border-r border-gray-200 h-[calc(100vh-4rem)] fixed top-16 left-0 z-40 shadow-lg transition-all duration-300 ease-in-out`}
          >
            <nav className="flex flex-col p-2 space-y-1 overflow-y-auto h-full">
              {menu.map((item, index) => (
                <div key={index}>
                  {/* Main Menu Item */}
                  {item.children ? (
                    <button
                      onClick={() => toggleSubmenu(item.label)}
                      className={`w-full flex items-center justify-between py-3 px-4 rounded-lg transition-all duration-200 ${
                        hasActiveChild(item.children)
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      title={isCollapsed ? item.label : ''}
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
                          ? 'bg-primary-600 text-white shadow-md'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      title={isCollapsed ? item.label : ''}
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
                              ? 'bg-primary-600 text-white shadow-sm'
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
        )}

        {/* Main Content */}
        <main
          className={`flex-1 pt-16 transition-all duration-300 flex flex-col min-h-screen ${
            menu.length > 0 ? (isCollapsed ? 'ml-0 lg:ml-20' : 'ml-0 lg:ml-64') : ''
          }`}
        >
          <div className="px-4 py-6 flex-1">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
