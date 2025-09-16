import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaywallModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const subscriptionPlans = [
    {
      name: 'Starter',
      price: '$9.99',
      credits: 20,
      popular: false,
      features: ['20 Professional Headshots', 'HD Quality Downloads', 'Basic Backgrounds', 'Email Support']
    },
    {
      name: 'Pro',
      price: '$19.99',
      credits: 60,
      popular: true,
      features: ['60 Professional Headshots', 'HD Quality Downloads', 'Premium Backgrounds', 'Priority Support', 'Advanced Outfits']
    },
    {
      name: 'Premium',
      price: '$29.99',
      credits: 120,
      popular: false,
      features: ['120 Professional Headshots', '4K Quality Downloads', 'All Backgrounds', '24/7 Support', 'Exclusive Outfits', 'Bulk Generation']
    }
  ];

  const handleSubscribe = (plan) => {
    navigate('/subscription-management', { state: { selectedPlan: plan } });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
      <div className="bg-card border border-border rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-text-primary">Upgrade to Continue</h2>
              <p className="text-text-secondary mt-1">You've used all your free credits. Choose a plan to continue creating professional headshots.</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
            />
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptionPlans?.map((plan) => (
              <div
                key={plan?.name}
                className={`relative bg-surface border-2 rounded-xl p-6 transition-all duration-300 ${
                  plan?.popular
                    ? 'border-accent shadow-elevation-2'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                {plan?.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{plan?.name}</h3>
                  <div className="text-3xl font-bold text-text-primary mb-1">{plan?.price}</div>
                  <div className="text-sm text-text-secondary">per month</div>
                  <div className="mt-3 flex items-center justify-center space-x-2">
                    <Icon name="Coins" size={16} color="var(--color-accent)" />
                    <span className="text-lg font-semibold text-accent">{plan?.credits} Credits</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan?.features?.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan?.popular ? "default" : "outline"}
                  fullWidth
                  onClick={() => handleSubscribe(plan)}
                  iconName="CreditCard"
                  iconPosition="left"
                >
                  Subscribe Now
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-surface rounded-lg border">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={20} color="var(--color-accent)" className="mt-0.5" />
              <div className="text-sm">
                <div className="font-medium text-text-primary mb-1">Secure Payment</div>
                <p className="text-text-secondary">
                  All payments are processed securely through Stripe. Cancel anytime with no hidden fees. 
                  Your credits refresh monthly and unused credits don't expire.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button
              variant="ghost"
              onClick={onClose}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Continue Browsing
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaywallModal;