import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CurrentPlanCard = ({ currentPlan, onUpgrade, onDowngrade, onCancel }) => {
  const getPlanIcon = (planName) => {
    switch (planName?.toLowerCase()) {
      case 'starter': return 'Zap';
      case 'pro': return 'Star';
      case 'premium': return 'Crown';
      default: return 'Package';
    }
  };

  const getPlanColor = (planName) => {
    switch (planName?.toLowerCase()) {
      case 'starter': return 'text-blue-600';
      case 'pro': return 'text-purple-600';
      case 'premium': return 'text-amber-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-accent/10 to-accent/20 flex items-center justify-center`}>
            <Icon name={getPlanIcon(currentPlan?.name)} size={24} className={getPlanColor(currentPlan?.name)} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-text-primary">{currentPlan?.name} Plan</h3>
            <p className="text-text-secondary">Current subscription</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-text-primary">${currentPlan?.price}</div>
          <div className="text-sm text-text-secondary">per month</div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Coins" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium text-text-secondary">Monthly Credits</span>
          </div>
          <div className="text-xl font-semibold text-text-primary">{currentPlan?.credits}</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium text-text-secondary">Next Billing</span>
          </div>
          <div className="text-sm font-semibold text-text-primary">{currentPlan?.nextBilling}</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Activity" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium text-text-secondary">Status</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm font-semibold text-success">Active</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        {currentPlan?.name !== 'Premium' && (
          <Button 
            variant="default" 
            onClick={onUpgrade}
            iconName="ArrowUp"
            iconPosition="left"
            className="flex-1"
          >
            Upgrade Plan
          </Button>
        )}
        {currentPlan?.name !== 'Starter' && (
          <Button 
            variant="outline" 
            onClick={onDowngrade}
            iconName="ArrowDown"
            iconPosition="left"
            className="flex-1"
          >
            Downgrade Plan
          </Button>
        )}
        <Button 
          variant="ghost" 
          onClick={onCancel}
          iconName="X"
          iconPosition="left"
          className="text-error hover:text-error hover:bg-error/10"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default CurrentPlanCard;