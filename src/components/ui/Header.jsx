import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ creditBalance = 25, userRole = 'user' }) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Studio', path: '/headshot-studio', icon: 'Camera', roles: ['user', 'admin'] },
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard', roles: ['user', 'admin'] },
    { label: 'Subscription', path: '/subscription-management', icon: 'CreditCard', roles: ['user', 'admin'] },
    { label: 'Admin', path: '/admin-dashboard', icon: 'Settings', roles: ['admin'] },
  ];

  const visibleItems = navigationItems?.filter(item => item?.roles?.includes(userRole));

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    setIsUserMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background border-b border-border z-100">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Link to="/user-dashboard" className="flex items-center space-x-2 transition-micro hover:opacity-80">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Camera" size={20} color="white" />
          </div>
          <span className="text-xl font-semibold text-primary hidden sm:block">Headshot Studio</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {visibleItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-micro hover:bg-muted ${
                isActivePath(item?.path)
                  ? 'bg-accent text-accent-foreground'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={item?.icon} size={18} />
              <span>{item?.label}</span>
            </Link>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Credit Balance */}
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-surface rounded-lg border">
            <Icon name="Coins" size={16} color="var(--color-accent)" />
            <span className="text-sm font-mono font-medium text-text-primary">{creditBalance}</span>
            <span className="text-xs text-text-secondary">credits</span>
          </div>

          {/* User Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleUserMenuToggle}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <Icon name="ChevronDown" size={16} className={`transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
            </Button>

            {/* User Dropdown */}
            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevation-2 py-1 z-100">
                <Link
                  to="/user-dashboard"
                  className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-micro"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <Icon name="User" size={16} />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/subscription-management"
                  className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-micro"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <Icon name="Settings" size={16} />
                  <span>Settings</span>
                </Link>
                <div className="border-t border-border my-1"></div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-micro w-full text-left"
                >
                  <Icon name="LogOut" size={16} />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMobileMenuToggle}
            className="lg:hidden"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-slide-in-from-top">
          <nav className="px-4 py-4 space-y-2">
            {/* Credit Balance Mobile */}
            <div className="flex items-center justify-center space-x-2 px-3 py-2 bg-surface rounded-lg border mb-4">
              <Icon name="Coins" size={16} color="var(--color-accent)" />
              <span className="text-sm font-mono font-medium text-text-primary">{creditBalance}</span>
              <span className="text-xs text-text-secondary">credits</span>
            </div>

            {visibleItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-micro ${
                  isActivePath(item?.path)
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border lg:hidden z-100">
        <nav className="flex items-center justify-around py-2">
          {visibleItems?.slice(0, 4)?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-micro ${
                isActivePath(item?.path)
                  ? 'text-accent' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={item?.icon} size={20} />
              <span className="text-xs font-medium">{item?.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;