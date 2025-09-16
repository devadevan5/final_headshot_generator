import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const CancellationModal = ({ isOpen, onClose, currentPlan, onConfirmCancellation }) => {
  const [cancellationType, setCancellationType] = useState('end-of-cycle');
  const [feedbackReason, setFeedbackReason] = useState('');
  const [additionalFeedback, setAdditionalFeedback] = useState('');
  const [confirmationChecked, setConfirmationChecked] = useState(false);

  const cancellationReasons = [
    "Too expensive",
    "Not using it enough",
    "Found a better alternative",
    "Technical issues",
    "Missing features",
    "Temporary break",
    "Other"
  ];

  const handleConfirm = () => {
    if (!confirmationChecked) return;
    
    onConfirmCancellation({
      type: cancellationType,
      reason: feedbackReason,
      feedback: additionalFeedback
    });
    onClose();
  };

  const handleClose = () => {
    setCancellationType('end-of-cycle');
    setFeedbackReason('');
    setAdditionalFeedback('');
    setConfirmationChecked(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
      <div className="bg-card border border-border rounded-lg shadow-elevation-2 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
              <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text-primary">Cancel Subscription</h3>
              <p className="text-text-secondary">We're sorry to see you go</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6">
          {/* Current Plan Info */}
          <div className="bg-surface/50 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-text-primary mb-2">Current Plan Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Plan:</span>
                <div className="font-medium text-text-primary">{currentPlan?.name}</div>
              </div>
              <div>
                <span className="text-text-secondary">Monthly Cost:</span>
                <div className="font-medium text-text-primary">${currentPlan?.price}</div>
              </div>
              <div>
                <span className="text-text-secondary">Next Billing:</span>
                <div className="font-medium text-text-primary">{currentPlan?.nextBilling}</div>
              </div>
            </div>
          </div>

          {/* Cancellation Options */}
          <div className="mb-6">
            <h4 className="font-semibold text-text-primary mb-4">When would you like to cancel?</h4>
            <div className="space-y-3">
              <label className="flex items-start space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-surface/50 transition-micro">
                <input
                  type="radio"
                  name="cancellationType"
                  value="end-of-cycle"
                  checked={cancellationType === 'end-of-cycle'}
                  onChange={(e) => setCancellationType(e?.target?.value)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="font-medium text-text-primary">At the end of current billing cycle</div>
                  <div className="text-sm text-text-secondary">
                    Continue using until {currentPlan?.nextBilling}, then cancel. You'll keep your credits until then.
                  </div>
                </div>
              </label>
              
              <label className="flex items-start space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-surface/50 transition-micro">
                <input
                  type="radio"
                  name="cancellationType"
                  value="immediate"
                  checked={cancellationType === 'immediate'}
                  onChange={(e) => setCancellationType(e?.target?.value)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="font-medium text-text-primary">Cancel immediately</div>
                  <div className="text-sm text-text-secondary">
                    Cancel now and lose access immediately. No refund for unused time.
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="mb-6">
            <h4 className="font-semibold text-text-primary mb-4">Help us improve (Optional)</h4>
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-primary mb-2">
                What's the main reason for canceling?
              </label>
              <select
                value={feedbackReason}
                onChange={(e) => setFeedbackReason(e?.target?.value)}
                className="w-full p-3 border border-border rounded-lg bg-input text-text-primary focus:ring-2 focus:ring-accent focus:border-accent"
              >
                <option value="">Select a reason</option>
                {cancellationReasons?.map((reason) => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Additional feedback
              </label>
              <textarea
                value={additionalFeedback}
                onChange={(e) => setAdditionalFeedback(e?.target?.value)}
                placeholder="Tell us more about your experience..."
                rows={3}
                className="w-full p-3 border border-border rounded-lg bg-input text-text-primary focus:ring-2 focus:ring-accent focus:border-accent resize-none"
              />
            </div>
          </div>

          {/* Retention Offer */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Icon name="Gift" size={20} color="var(--color-accent)" className="mt-0.5" />
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Wait! Here's a special offer</h4>
                <p className="text-sm text-text-secondary mb-3">
                  Get 50% off your next month and 10 bonus credits to give us another try.
                </p>
                <Button variant="outline" size="sm">
                  Accept Offer
                </Button>
              </div>
            </div>
          </div>

          {/* Confirmation */}
          <div className="mb-6">
            <Checkbox
              checked={confirmationChecked}
              onChange={(e) => setConfirmationChecked(e?.target?.checked)}
              label="I understand that canceling will stop my subscription and I may lose access to premium features"
              className="text-sm"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="destructive"
              onClick={handleConfirm}
              disabled={!confirmationChecked}
              iconName="AlertTriangle"
              iconPosition="left"
              className="flex-1"
            >
              {cancellationType === 'immediate' ? 'Cancel Now' : 'Cancel at End of Cycle'}
            </Button>
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1"
            >
              Keep Subscription
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationModal;