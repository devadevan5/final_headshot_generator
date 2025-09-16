import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'Your data is protected with 256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'Secure Payments',
      description: 'All payments processed securely through Stripe'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'Images auto-deleted after 7 days for your privacy'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3 text-center sm:text-left">
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={16} color="var(--color-success)" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-text-primary">
                {feature?.title}
              </h4>
              <p className="text-xs text-text-secondary mt-1">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center space-x-4 mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} color="var(--color-success)" />
          <span className="text-xs text-text-secondary">SSL Secured</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="CheckCircle" size={16} color="var(--color-success)" />
          <span className="text-xs text-text-secondary">GDPR Compliant</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Star" size={16} color="var(--color-warning)" />
          <span className="text-xs text-text-secondary">4.9/5 Rating</span>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;