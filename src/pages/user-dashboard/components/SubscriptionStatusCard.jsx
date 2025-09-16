import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionStatusCard = ({ subscriptionDetails, creditBalance }) => {
  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const getPlanColor = (plan) => {
    switch (plan?.toLowerCase()) {
      case 'starter': return 'text-success';
      case 'pro': return 'text-accent';
      case 'premium': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getPlanIcon = (plan) => {
    switch (plan?.toLowerCase()) {
      case 'starter': return 'Zap';
      case 'pro': return 'Star';
      case 'premium': return 'Crown';
      default: return 'Package';
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success text-success-foreground', label: 'Active' },
      canceled: { color: 'bg-error text-error-foreground', label: 'Canceled' },
      past_due: { color: 'bg-warning text-warning-foreground', label: 'Past Due' },
      trialing: { color: 'bg-accent text-accent-foreground', label: 'Trial' }
    };
    
    return statusConfig?.[status] || { color: 'bg-muted text-muted-foreground', label: 'Unknown' };
  };

  const statusBadge = getStatusBadge(subscriptionDetails?.status);
  const daysUntilBilling = Math.ceil((new Date(subscriptionDetails.nextBillingDate) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
            <Icon name={getPlanIcon(subscriptionDetails?.plan)} size={24} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-card-foreground">Subscription</h2>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${getPlanColor(subscriptionDetails?.plan)}`}>
                {subscriptionDetails?.plan}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge?.color}`}>
                {statusBadge?.label}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-card-foreground">
            {formatCurrency(subscriptionDetails?.price)}
          </div>
          <div className="text-sm text-muted-foreground">/month</div>
        </div>
      </div>
      {/* Subscription Details */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
            <div>
              <span className="text-sm font-medium text-card-foreground">Next billing</span>
              <p className="text-xs text-muted-foreground">
                {daysUntilBilling > 0 ? `in ${daysUntilBilling} days` : 'Today'}
              </p>
            </div>
          </div>
          <span className="text-sm text-card-foreground">
            {formatDate(subscriptionDetails?.nextBillingDate)}
          </span>
        </div>

        <div className="flex items-center justify-between p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Coins" size={16} color="var(--color-muted-foreground)" />
            <div>
              <span className="text-sm font-medium text-card-foreground">Monthly credits</span>
              <p className="text-xs text-muted-foreground">Refreshes on billing date</p>
            </div>
          </div>
          <span className="text-sm text-card-foreground">
            {subscriptionDetails?.monthlyCredits}
          </span>
        </div>

        <div className="flex items-center justify-between p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="CreditCard" size={16} color="var(--color-muted-foreground)" />
            <div>
              <span className="text-sm font-medium text-card-foreground">Payment method</span>
              <p className="text-xs text-muted-foreground">
                {subscriptionDetails?.paymentMethod?.brand} •••• {subscriptionDetails?.paymentMethod?.last4}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <Icon name="Edit" size={14} />
          </Button>
        </div>
      </div>
      {/* Plan Comparison */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-card-foreground mb-3">Available Plans</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { name: 'Starter', price: 9.99, credits: 20, current: subscriptionDetails?.plan === 'Starter' },
            { name: 'Pro', price: 19.99, credits: 60, current: subscriptionDetails?.plan === 'Pro' },
            { name: 'Premium', price: 29.99, credits: 120, current: subscriptionDetails?.plan === 'Premium' }
          ]?.map((plan) => (
            <div
              key={plan?.name}
              className={`p-3 rounded-lg border text-center ${
                plan?.current
                  ? 'border-accent bg-accent/5' :'border-border bg-surface hover:border-accent/50'
              }`}
            >
              <div className="text-sm font-medium text-card-foreground">{plan?.name}</div>
              <div className="text-lg font-bold text-card-foreground">
                {formatCurrency(plan?.price)}
              </div>
              <div className="text-xs text-muted-foreground">{plan?.credits} credits</div>
              {plan?.current && (
                <div className="mt-2">
                  <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">
                    Current
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link to="/subscription-management">
          <Button variant="default" fullWidth iconName="ArrowUpCircle" iconPosition="left">
            Manage Plan
          </Button>
        </Link>
        <Button variant="outline" fullWidth iconName="Receipt" iconPosition="left">
          Billing History
        </Button>
      </div>
      {/* Renewal Warning */}
      {daysUntilBilling <= 3 && subscriptionDetails?.status === 'active' && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-center space-x-2">
          <Icon name="Clock" size={16} color="var(--color-warning)" />
          <span className="text-sm text-warning">
            Your subscription renews in {daysUntilBilling} day{daysUntilBilling !== 1 ? 's' : ''}
          </span>
        </div>
      )}
      {/* Cancellation Notice */}
      {subscriptionDetails?.status === 'canceled' && (
        <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertCircle" size={16} color="var(--color-error)" />
            <span className="text-sm font-medium text-error">Subscription Canceled</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Your subscription will end on {formatDate(subscriptionDetails?.nextBillingDate)}. 
            You can still use your remaining {creditBalance} credits.
          </p>
          <Link to="/subscription-management">
            <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
              Reactivate Plan
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default SubscriptionStatusCard;