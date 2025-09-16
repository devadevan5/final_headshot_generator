import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlanComparisonTable = ({ plans, currentPlan, onSelectPlan }) => {
  const features = [
    { name: 'Monthly Credits', key: 'credits' },
    { name: 'HD Quality', key: 'hdQuality' },
    { name: 'Background Options', key: 'backgrounds' },
    { name: 'Outfit Styles', key: 'outfits' },
    { name: 'Download History', key: 'history' },
    { name: 'Priority Support', key: 'support' },
    { name: 'Commercial License', key: 'commercial' },
  ];

  const getPlanBadge = (planName) => {
    if (planName === 'Pro') return { text: 'Most Popular', color: 'bg-purple-100 text-purple-700' };
    if (planName === 'Premium') return { text: 'Best Value', color: 'bg-amber-100 text-amber-700' };
    return null;
  };

  const isCurrentPlan = (planName) => currentPlan?.name === planName;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <h3 className="text-xl font-semibold text-text-primary mb-2">Compare Plans</h3>
        <p className="text-text-secondary">Choose the perfect plan for your needs</p>
      </div>
      {/* Mobile View - Card Layout */}
      <div className="block lg:hidden">
        {plans?.map((plan) => {
          const badge = getPlanBadge(plan?.name);
          return (
            <div key={plan?.id} className="p-6 border-b border-border last:border-b-0">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-lg font-semibold text-text-primary">{plan?.name}</h4>
                    {badge && (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge?.color}`}>
                        {badge?.text}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-2xl font-bold text-text-primary">${plan?.price}</span>
                    <span className="text-text-secondary">/month</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                {features?.map((feature) => (
                  <div key={feature?.key} className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">{feature?.name}</span>
                    <div className="flex items-center space-x-2">
                      {typeof plan?.[feature?.key] === 'boolean' ? (
                        plan?.[feature?.key] ? (
                          <Icon name="Check" size={16} color="var(--color-success)" />
                        ) : (
                          <Icon name="X" size={16} color="var(--color-error)" />
                        )
                      ) : (
                        <span className="text-sm font-medium text-text-primary">{plan?.[feature?.key]}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant={isCurrentPlan(plan?.name) ? "secondary" : "default"}
                fullWidth
                disabled={isCurrentPlan(plan?.name)}
                onClick={() => onSelectPlan(plan)}
              >
                {isCurrentPlan(plan?.name) ? 'Current Plan' : `Choose ${plan?.name}`}
              </Button>
            </div>
          );
        })}
      </div>
      {/* Desktop View - Table Layout */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-medium text-text-secondary">Features</th>
              {plans?.map((plan) => {
                const badge = getPlanBadge(plan?.name);
                return (
                  <th key={plan?.id} className="text-center p-4 min-w-[200px]">
                    <div className="flex flex-col items-center space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-semibold text-text-primary">{plan?.name}</span>
                        {badge && (
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge?.color}`}>
                            {badge?.text}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl font-bold text-text-primary">${plan?.price}</span>
                        <span className="text-text-secondary">/month</span>
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {features?.map((feature, index) => (
              <tr key={feature?.key} className={index % 2 === 0 ? 'bg-surface/50' : ''}>
                <td className="p-4 font-medium text-text-primary">{feature?.name}</td>
                {plans?.map((plan) => (
                  <td key={plan?.id} className="p-4 text-center">
                    {typeof plan?.[feature?.key] === 'boolean' ? (
                      plan?.[feature?.key] ? (
                        <Icon name="Check" size={20} color="var(--color-success)" className="mx-auto" />
                      ) : (
                        <Icon name="X" size={20} color="var(--color-error)" className="mx-auto" />
                      )
                    ) : (
                      <span className="font-medium text-text-primary">{plan?.[feature?.key]}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-4"></td>
              {plans?.map((plan) => (
                <td key={plan?.id} className="p-4 text-center">
                  <Button
                    variant={isCurrentPlan(plan?.name) ? "secondary" : "default"}
                    disabled={isCurrentPlan(plan?.name)}
                    onClick={() => onSelectPlan(plan)}
                  >
                    {isCurrentPlan(plan?.name) ? 'Current Plan' : `Choose ${plan?.name}`}
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanComparisonTable;