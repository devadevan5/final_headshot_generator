import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CreditBalanceCard = ({ creditBalance, subscriptionTier, nextBillingDate }) => {
  const maxCredits = subscriptionTier === 'Starter' ? 20 : subscriptionTier === 'Pro' ? 60 : 120;
  const progressPercentage = (creditBalance / maxCredits) * 100;
  
  const getProgressColor = () => {
    if (progressPercentage > 50) return 'bg-success';
    if (progressPercentage > 20) return 'bg-warning';
    return 'bg-error';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
            <Icon name="Coins" size={24} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-card-foreground">Credit Balance</h2>
            <p className="text-sm text-muted-foreground">{subscriptionTier} Plan</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-card-foreground">{creditBalance}</div>
          <div className="text-sm text-muted-foreground">of {maxCredits} credits</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-card-foreground">Usage</span>
          <span className="text-sm text-muted-foreground">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Billing Info */}
      <div className="flex items-center justify-between mb-6 p-4 bg-surface rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm text-muted-foreground">Next billing</span>
        </div>
        <span className="text-sm font-medium text-card-foreground">{formatDate(nextBillingDate)}</span>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link to="/headshot-studio">
          <Button 
            variant="default" 
            fullWidth 
            iconName="Camera" 
            iconPosition="left"
            disabled={creditBalance === 0}
          >
            Create Headshot
          </Button>
        </Link>
        <Link to="/subscription-management">
          <Button variant="outline" fullWidth iconName="CreditCard" iconPosition="left">
            Manage Plan
          </Button>
        </Link>
      </div>

      {/* Low Credit Warning */}
      {creditBalance <= 5 && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-center space-x-2">
          <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
          <span className="text-sm text-warning">Running low on credits. Consider upgrading your plan.</span>
        </div>
      )}
    </div>
  );
};

export default CreditBalanceCard;