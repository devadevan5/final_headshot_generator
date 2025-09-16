import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsCard = ({ creditBalance }) => {
  const quickActions = [
    {
      title: 'Create New Headshot',
      description: 'Generate a professional headshot in minutes',
      icon: 'Camera',
      path: '/headshot-studio',
      variant: 'default',
      disabled: creditBalance === 0,
      badge: creditBalance === 0 ? 'No Credits' : null
    },
    {
      title: 'Manage Subscription',
      description: 'Upgrade, downgrade, or cancel your plan',
      icon: 'CreditCard',
      path: '/subscription-management',
      variant: 'outline',
      disabled: false,
      badge: null
    },
    {
      title: 'View History',
      description: 'Browse your generated headshots',
      icon: 'History',
      path: '#history',
      variant: 'ghost',
      disabled: false,
      badge: null
    },
    {
      title: 'Account Settings',
      description: 'Update profile and privacy settings',
      icon: 'Settings',
      path: '/user-dashboard#settings',
      variant: 'ghost',
      disabled: false,
      badge: null
    }
  ];

  const handleScrollToHistory = (e, path) => {
    if (path === '#history') {
      e?.preventDefault();
      const historySection = document.getElementById('history-section');
      if (historySection) {
        historySection?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Icon name="Zap" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">Quick Actions</h2>
          <p className="text-sm text-muted-foreground">Get started with common tasks</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action, index) => (
          <div key={index} className="relative">
            {action?.path?.startsWith('#') ? (
              <button
                onClick={(e) => handleScrollToHistory(e, action?.path)}
                disabled={action?.disabled}
                className={`w-full p-4 rounded-lg border transition-all text-left ${
                  action?.disabled
                    ? 'bg-muted border-muted cursor-not-allowed opacity-50' :'bg-surface border-border hover:border-accent hover:shadow-elevation-1'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    action?.disabled ? 'bg-muted-foreground/20' : 'bg-accent/10'
                  }`}>
                    <Icon 
                      name={action?.icon} 
                      size={16} 
                      color={action?.disabled ? "var(--color-muted-foreground)" : "var(--color-accent)"} 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium mb-1 ${
                      action?.disabled ? 'text-muted-foreground' : 'text-card-foreground'
                    }`}>
                      {action?.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {action?.description}
                    </p>
                  </div>
                </div>
                {action?.badge && (
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-error text-error-foreground text-xs rounded-md font-medium">
                      {action?.badge}
                    </span>
                  </div>
                )}
              </button>
            ) : (
              <Link
                to={action?.path}
                className={`block w-full p-4 rounded-lg border transition-all ${
                  action?.disabled
                    ? 'bg-muted border-muted cursor-not-allowed opacity-50 pointer-events-none' :'bg-surface border-border hover:border-accent hover:shadow-elevation-1'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    action?.disabled ? 'bg-muted-foreground/20' : 'bg-accent/10'
                  }`}>
                    <Icon 
                      name={action?.icon} 
                      size={16} 
                      color={action?.disabled ? "var(--color-muted-foreground)" : "var(--color-accent)"} 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium mb-1 ${
                      action?.disabled ? 'text-muted-foreground' : 'text-card-foreground'
                    }`}>
                      {action?.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {action?.description}
                    </p>
                  </div>
                </div>
                {action?.badge && (
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-error text-error-foreground text-xs rounded-md font-medium">
                      {action?.badge}
                    </span>
                  </div>
                )}
              </Link>
            )}
          </div>
        ))}
      </div>
      {/* Credit Warning */}
      {creditBalance === 0 && (
        <div className="mt-4 p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertCircle" size={16} color="var(--color-error)" />
            <span className="text-sm font-medium text-error">No credits remaining</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            You need credits to generate headshots. Upgrade your plan or wait for your monthly refresh.
          </p>
          <Link to="/subscription-management">
            <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
              View Plans
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default QuickActionsCard;