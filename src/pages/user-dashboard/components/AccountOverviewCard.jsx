import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccountOverviewCard = ({ userProfile, subscriptionDetails }) => {
  const [showGDPRModal, setShowGDPRModal] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleDataDeletion = () => {
    setShowGDPRModal(true);
  };

  const confirmDataDeletion = () => {
    // Mock GDPR data deletion request
    console.log('GDPR data deletion request submitted');
    setShowGDPRModal(false);
    alert('Data deletion request submitted. You will receive a confirmation email within 24 hours.');
  };

  const accountStats = [
    {
      label: 'Total Headshots',
      value: userProfile?.totalHeadshots,
      icon: 'Camera',
      color: 'text-accent'
    },
    {
      label: 'Account Age',
      value: `${userProfile?.accountAge} days`,
      icon: 'Calendar',
      color: 'text-success'
    },
    {
      label: 'Last Active',
      value: formatDate(userProfile?.lastActive),
      icon: 'Clock',
      color: 'text-warning'
    }
  ];

  return (
    <>
      <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <span className="text-xl font-bold text-white">
              {userProfile?.name?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-card-foreground">{userProfile?.name}</h2>
            <p className="text-sm text-muted-foreground">{userProfile?.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              <div className={`w-2 h-2 rounded-full ${
                subscriptionDetails?.status === 'active' ? 'bg-success' : 'bg-error'
              }`}></div>
              <span className="text-xs font-medium text-card-foreground capitalize">
                {subscriptionDetails?.status} • {subscriptionDetails?.plan}
              </span>
            </div>
          </div>
        </div>

        {/* Account Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {accountStats?.map((stat, index) => (
            <div key={index} className="bg-surface rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Icon name={stat?.icon} size={20} color={`var(--color-accent)`} />
              </div>
              <div className="text-lg font-semibold text-card-foreground">{stat?.value}</div>
              <div className="text-xs text-muted-foreground">{stat?.label}</div>
            </div>
          ))}
        </div>

        {/* Account Actions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="User" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-card-foreground">Profile Settings</span>
            </div>
            <Button variant="ghost" size="sm">
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="CreditCard" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-card-foreground">Payment Methods</span>
            </div>
            <Button variant="ghost" size="sm">
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Shield" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-card-foreground">Privacy & Security</span>
            </div>
            <Button variant="ghost" size="sm">
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Bell" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-card-foreground">Notifications</span>
            </div>
            <Button variant="ghost" size="sm">
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>

        {/* GDPR Section */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-card-foreground">Data Management</h3>
              <p className="text-xs text-muted-foreground">GDPR-compliant data controls</p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleDataDeletion}
              iconName="Trash2" 
              iconPosition="left"
            >
              Delete Data
            </Button>
          </div>
        </div>
      </div>
      {/* GDPR Confirmation Modal */}
      {showGDPRModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-error/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-card-foreground">Delete Account Data</h3>
                <p className="text-sm text-muted-foreground">This action cannot be undone</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-card-foreground mb-3">
                This will permanently delete:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• All generated headshots</li>
                <li>• Account profile information</li>
                <li>• Subscription history</li>
                <li>• Usage analytics</li>
              </ul>
              <p className="text-xs text-muted-foreground mt-3">
                You will receive a confirmation email within 24 hours.
              </p>
            </div>

            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                fullWidth 
                onClick={() => setShowGDPRModal(false)}
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                fullWidth 
                onClick={confirmDataDeletion}
              >
                Delete Data
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccountOverviewCard;