import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CreditBalance = ({ credits, onUpgrade }) => {
  return (
    <div className="fixed top-20 right-4 z-50 bg-card border border-border rounded-lg shadow-elevation-2 p-4">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <Icon name="Coins" size={20} color="var(--color-accent)" />
          <div>
            <div className="text-sm font-medium text-text-primary">{credits} Credits</div>
            <div className="text-xs text-text-secondary">Available</div>
          </div>
        </div>
        {credits === 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onUpgrade}
            iconName="Plus"
            iconPosition="left"
          >
            Buy Credits
          </Button>
        )}
      </div>
    </div>
  );
};

export default CreditBalance;