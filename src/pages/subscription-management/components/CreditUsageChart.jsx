import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const CreditUsageChart = ({ usageData, currentCredits, totalCredits }) => {
  const usagePercentage = Math.round((currentCredits / totalCredits) * 100);
  
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-popover-foreground">{`${label}`}</p>
          <p className="text-sm text-accent">
            {`Credits Used: ${payload?.[0]?.value}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <h3 className="text-xl font-semibold text-text-primary mb-2">Credit Usage</h3>
        <p className="text-text-secondary">Track your monthly credit consumption</p>
      </div>

      <div className="p-6">
        {/* Current Usage Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-surface rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Coins" size={16} color="var(--color-accent)" />
              <span className="text-sm font-medium text-text-secondary">Remaining Credits</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">{currentCredits}</div>
            <div className="text-sm text-text-secondary">of {totalCredits} total</div>
          </div>
          
          <div className="bg-surface rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} color="var(--color-success)" />
              <span className="text-sm font-medium text-text-secondary">Usage This Month</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">{totalCredits - currentCredits}</div>
            <div className="text-sm text-success">+12% from last month</div>
          </div>
          
          <div className="bg-surface rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Calendar" size={16} color="var(--color-warning)" />
              <span className="text-sm font-medium text-text-secondary">Days Remaining</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">18</div>
            <div className="text-sm text-text-secondary">until next refresh</div>
          </div>
        </div>

        {/* Usage Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">Monthly Progress</span>
            <span className="text-sm text-text-secondary">{100 - usagePercentage}% remaining</span>
          </div>
          <div className="w-full bg-surface rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-accent to-accent/80 h-3 rounded-full transition-all duration-500"
              style={{ width: `${100 - usagePercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>0</span>
            <span>{totalCredits} credits</span>
          </div>
        </div>

        {/* Usage Chart */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-text-primary mb-4">6-Month Usage Trend</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="month" 
                  stroke="var(--color-text-secondary)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-text-secondary)"
                  fontSize={12}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="used" 
                  fill="var(--color-accent)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Usage Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface/50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} color="var(--color-success)" />
              <span className="text-sm font-medium text-text-primary">Most Active Day</span>
            </div>
            <div className="text-lg font-semibold text-text-primary">Wednesday</div>
            <div className="text-sm text-text-secondary">Average 8 credits used</div>
          </div>
          
          <div className="bg-surface/50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} color="var(--color-accent)" />
              <span className="text-sm font-medium text-text-primary">Peak Usage Time</span>
            </div>
            <div className="text-lg font-semibold text-text-primary">2:00 PM - 4:00 PM</div>
            <div className="text-sm text-text-secondary">Weekday afternoons</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditUsageChart;