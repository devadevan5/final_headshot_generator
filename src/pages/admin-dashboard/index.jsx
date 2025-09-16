import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import AssetManagement from './components/AssetManagement';
import UserManagement from './components/UserManagement';
import PaymentMonitoring from './components/PaymentMonitoring';
import FeedbackManagement from './components/FeedbackManagement';
import GlobalSettings from './components/GlobalSettings';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('assets');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    {
      id: 'assets',
      label: 'Asset Management',
      icon: 'Image',
      component: AssetManagement,
      description: 'Manage outfits and backgrounds'
    },
    {
      id: 'users',
      label: 'User Management',
      icon: 'Users',
      component: UserManagement,
      description: 'Manage user accounts and credits'
    },
    {
      id: 'payments',
      label: 'Payment Monitoring',
      icon: 'CreditCard',
      component: PaymentMonitoring,
      description: 'Monitor transactions and refunds'
    },
    {
      id: 'feedback',
      label: 'Feedback Management',
      icon: 'MessageSquare',
      component: FeedbackManagement,
      description: 'Review user feedback and ratings'
    },
    {
      id: 'settings',
      label: 'Global Settings',
      icon: 'Settings',
      component: GlobalSettings,
      description: 'Configure system settings'
    }
  ];

  const ActiveComponent = tabs?.find(tab => tab?.id === activeTab)?.component || AssetManagement;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="admin" creditBalance={0} />
      <div className="pt-16 pb-20 lg:pb-0">
        <div className="flex h-[calc(100vh-4rem)]">
          {/* Desktop Sidebar */}
          <div className="hidden lg:flex lg:flex-col lg:w-80 lg:border-r lg:border-border lg:bg-surface">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={20} color="white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-text-primary">Admin Dashboard</h1>
                  <p className="text-sm text-text-secondary">System Management</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => handleTabChange(tab?.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab?.id
                      ? 'bg-accent text-accent-foreground'
                      : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={20} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{tab?.label}</p>
                    <p className="text-xs opacity-80 truncate">{tab?.description}</p>
                  </div>
                </button>
              ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-border">
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Admin Access</span>
                </div>
                <p className="text-xs text-text-secondary">
                  You have full administrative privileges. Use with caution.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Tab Navigation */}
          <div className="lg:hidden fixed top-16 left-0 right-0 bg-background border-b border-border z-40">
            <div className="flex items-center justify-between p-4">
              <h1 className="text-lg font-semibold text-text-primary">
                {tabs?.find(tab => tab?.id === activeTab)?.label}
              </h1>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex items-center space-x-2 px-3 py-2 bg-surface border border-border rounded-lg"
              >
                <Icon name="Menu" size={16} />
                <span className="text-sm">Menu</span>
              </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
              <div className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-elevation-2">
                <div className="p-4 space-y-2">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => handleTabChange(tab?.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab?.id
                          ? 'bg-accent text-accent-foreground'
                          : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                      }`}
                    >
                      <Icon name={tab?.icon} size={20} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{tab?.label}</p>
                        <p className="text-xs opacity-80">{tab?.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className={`flex-1 overflow-auto ${isMobileMenuOpen ? 'lg:pt-0 pt-20' : 'lg:pt-0 pt-20'}`}>
              <div className="p-4 lg:p-8 max-w-7xl mx-auto">
                <ActiveComponent />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;