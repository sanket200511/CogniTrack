import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import { useAuth } from '../../contexts/AuthContext'; 

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth(); 

  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Live Capture', path: '/live-attendance-capture', icon: 'Camera' },
    { label: 'Sessions', path: '/session-management', icon: 'Calendar' },
    { label: 'Photos', path: '/photo-management', icon: 'Images' },
    { label: 'Records', path: '/attendance-records', icon: 'FileText' },
    { label: 'Reports', path: '/reports-and-analytics', icon: 'BarChart3' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  if (!isAuthenticated && location?.pathname !== '/login') return null; // Hide header on login page if not authenticated

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Icon name="ScanFace" size={24} color="white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-semibold text-foreground leading-tight">
                CogniTrack
              </h1>
              <span className="text-xs text-muted-foreground leading-tight">
                Attendance
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {isAuthenticated && navigationItems?.map((item) => ( 
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>

          {/* System Status & Mobile Menu */}
          <div className="flex items-center space-x-3">
            {isAuthenticated && (
              <>
                {/* Settings Button */}
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleNavigation('/settings')}
                    className="hidden sm:inline-flex"
                >
                    <Icon name="Settings" size={20} />
                </Button>

                {/* Logout Button */}
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={logout}
                    iconName="LogOut"
                    className="hidden sm:inline-flex"
                >
                    Logout
                </Button>

                {/* System Status Indicators */}
                <div className="hidden md:flex items-center space-x-2">
                  <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 rounded-md">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-xs text-success font-medium">Online</span>
                  </div>
                </div>
              </>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="lg:hidden"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border">
            <nav className="px-4 py-2 space-y-1">
              {isAuthenticated && navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-3 w-full px-3 py-3 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </button>
              ))}
              
              {isAuthenticated && (
                <>
                    {/* Mobile Settings */}
                    <button
                        onClick={() => handleNavigation('/settings')}
                        className={`flex items-center space-x-3 w-full px-3 py-3 rounded-md text-sm font-medium transition-colors duration-200 text-muted-foreground hover:text-foreground hover:bg-muted ${
                            isActivePath('/settings') ? 'bg-primary text-primary-foreground' : ''
                        }`}
                    >
                        <Icon name="Settings" size={18} />
                        <span>Settings</span>
                    </button>
                    {/* Mobile Logout */}
                    <button
                        onClick={logout}
                        className="flex items-center space-x-3 w-full px-3 py-3 rounded-md text-sm font-medium transition-colors duration-200 text-error hover:bg-error/10"
                    >
                        <Icon name="LogOut" size={18} />
                        <span>Logout</span>
                    </button>
                </>
              )}
              
              {/* Mobile System Status */}
              <div className="flex items-center justify-between px-3 py-3 border-t border-border mt-2 pt-3">
                <span className="text-sm text-muted-foreground">System Status</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-xs text-success font-medium">Online</span>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;