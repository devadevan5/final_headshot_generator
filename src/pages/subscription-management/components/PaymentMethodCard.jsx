import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentMethodCard = ({ paymentMethods, onAddPaymentMethod, onUpdatePaymentMethod, onDeletePaymentMethod }) => {
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardData, setNewCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'US'
    }
  });

  const getCardIcon = (brand) => {
    switch (brand?.toLowerCase()) {
      case 'visa': return 'CreditCard';
      case 'mastercard': return 'CreditCard';
      case 'amex': return 'CreditCard';
      default: return 'CreditCard';
    }
  };

  const handleInputChange = (field, value) => {
    if (field?.includes('.')) {
      const [parent, child] = field?.split('.');
      setNewCardData(prev => ({
        ...prev,
        [parent]: {
          ...prev?.[parent],
          [child]: value
        }
      }));
    } else {
      setNewCardData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleAddCard = () => {
    onAddPaymentMethod(newCardData);
    setIsAddingCard(false);
    setNewCardData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      billingAddress: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'US'
      }
    });
  };

  const handleSetDefault = (methodId) => {
    onUpdatePaymentMethod(methodId, { isDefault: true });
  };

  const handleDeleteCard = (methodId) => {
    if (window.confirm('Are you sure you want to delete this payment method?')) {
      onDeletePaymentMethod(methodId);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">Payment Methods</h3>
            <p className="text-text-secondary">Manage your saved payment methods</p>
          </div>
          <Button
            variant="outline"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setIsAddingCard(true)}
          >
            Add Card
          </Button>
        </div>
      </div>
      <div className="p-6">
        {/* Existing Payment Methods */}
        <div className="space-y-4 mb-6">
          {paymentMethods?.map((method) => (
            <div key={method?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
                  <Icon name={getCardIcon(method?.brand)} size={20} color="white" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-text-primary">•••• •••• •••• {method?.last4}</span>
                    {method?.isDefault && (
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {method?.brand?.toUpperCase()} • Expires {method?.expiryMonth}/{method?.expiryYear}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {!method?.isDefault && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSetDefault(method?.id)}
                  >
                    Set Default
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  onClick={() => handleDeleteCard(method?.id)}
                  className="text-error hover:text-error hover:bg-error/10"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Add New Card Form */}
        {isAddingCard && (
          <div className="border border-border rounded-lg p-6 bg-surface/25">
            <h4 className="text-lg font-semibold text-text-primary mb-4">Add New Payment Method</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="md:col-span-2">
                <Input
                  label="Cardholder Name"
                  type="text"
                  placeholder="John Doe"
                  value={newCardData?.cardholderName}
                  onChange={(e) => handleInputChange('cardholderName', e?.target?.value)}
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <Input
                  label="Card Number"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={newCardData?.cardNumber}
                  onChange={(e) => handleInputChange('cardNumber', e?.target?.value)}
                  required
                />
              </div>
              
              <Input
                label="Expiry Date"
                type="text"
                placeholder="MM/YY"
                value={newCardData?.expiryDate}
                onChange={(e) => handleInputChange('expiryDate', e?.target?.value)}
                required
              />
              
              <Input
                label="CVV"
                type="text"
                placeholder="123"
                value={newCardData?.cvv}
                onChange={(e) => handleInputChange('cvv', e?.target?.value)}
                required
              />
            </div>

            <h5 className="text-md font-semibold text-text-primary mb-3">Billing Address</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="md:col-span-2">
                <Input
                  label="Street Address"
                  type="text"
                  placeholder="123 Main Street"
                  value={newCardData?.billingAddress?.street}
                  onChange={(e) => handleInputChange('billingAddress.street', e?.target?.value)}
                  required
                />
              </div>
              
              <Input
                label="City"
                type="text"
                placeholder="New York"
                value={newCardData?.billingAddress?.city}
                onChange={(e) => handleInputChange('billingAddress.city', e?.target?.value)}
                required
              />
              
              <Input
                label="State"
                type="text"
                placeholder="NY"
                value={newCardData?.billingAddress?.state}
                onChange={(e) => handleInputChange('billingAddress.state', e?.target?.value)}
                required
              />
              
              <Input
                label="ZIP Code"
                type="text"
                placeholder="10001"
                value={newCardData?.billingAddress?.zipCode}
                onChange={(e) => handleInputChange('billingAddress.zipCode', e?.target?.value)}
                required
              />
              
              <Input
                label="Country"
                type="text"
                value={newCardData?.billingAddress?.country}
                onChange={(e) => handleInputChange('billingAddress.country', e?.target?.value)}
                required
                disabled
              />
            </div>

            <div className="flex space-x-3">
              <Button
                variant="default"
                onClick={handleAddCard}
                iconName="Plus"
                iconPosition="left"
              >
                Add Payment Method
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsAddingCard(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {paymentMethods?.length === 0 && !isAddingCard && (
          <div className="text-center py-12">
            <Icon name="CreditCard" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4 opacity-50" />
            <h4 className="text-lg font-medium text-text-primary mb-2">No payment methods</h4>
            <p className="text-text-secondary mb-4">Add a payment method to manage your subscription</p>
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={() => setIsAddingCard(true)}
            >
              Add Your First Card
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethodCard;