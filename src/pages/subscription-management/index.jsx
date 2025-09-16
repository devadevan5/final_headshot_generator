import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CurrentPlanCard from './components/CurrentPlanCard';
import PlanComparisonTable from './components/PlanComparisonTable';
import BillingHistoryTable from './components/BillingHistoryTable';
import PaymentMethodCard from './components/PaymentMethodCard';
import CreditUsageChart from './components/CreditUsageChart';
import CancellationModal from './components/CancellationModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const SubscriptionManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isCancellationModalOpen, setIsCancellationModalOpen] = useState(false);

  // Mock current user data
  const [currentPlan] = useState({
    id: 'pro',
    name: 'Pro',
    price: 19.99,
    credits: 60,
    nextBilling: 'Oct 15, 2025',
    status: 'active'
  });

  // Mock subscription plans
  const [plans] = useState([
    {
      id: 'starter',
      name: 'Starter',
      price: 9.99,
      credits: 20,
      hdQuality: true,
      backgrounds: '50+',
      outfits: '30+',
      history: '7 days',
      support: false,
      commercial: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 19.99,
      credits: 60,
      hdQuality: true,
      backgrounds: '150+',
      outfits: '100+',
      history: '30 days',
      support: true,
      commercial: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 29.99,
      credits: 120,
      hdQuality: true,
      backgrounds: 'Unlimited',
      outfits: 'Unlimited',
      history: 'Unlimited',
      support: true,
      commercial: true
    }
  ]);

  // Mock billing history
  const [billingHistory] = useState([
    {
      id: 'inv_001',
      date: 'Sep 15, 2025',
      description: 'Pro Plan - Monthly Subscription',
      amount: '19.99',
      status: 'Paid',
      invoiceNumber: 'INV-2025-001',
      paymentMethod: { last4: '4242', brand: 'Visa' }
    },
    {
      id: 'inv_002',
      date: 'Aug 15, 2025',
      description: 'Pro Plan - Monthly Subscription',
      amount: '19.99',
      status: 'Paid',
      invoiceNumber: 'INV-2025-002',
      paymentMethod: { last4: '4242', brand: 'Visa' }
    },
    {
      id: 'inv_003',
      date: 'Jul 15, 2025',
      description: 'Starter Plan - Monthly Subscription',
      amount: '9.99',
      status: 'Paid',
      invoiceNumber: 'INV-2025-003',
      paymentMethod: { last4: '4242', brand: 'Visa' }
    },
    {
      id: 'inv_004',
      date: 'Jun 15, 2025',
      description: 'Starter Plan - Monthly Subscription',
      amount: '9.99',
      status: 'Failed',
      invoiceNumber: 'INV-2025-004',
      paymentMethod: { last4: '4242', brand: 'Visa' }
    }
  ]);

  // Mock payment methods
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 'pm_001',
      brand: 'Visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2027',
      isDefault: true
    },
    {
      id: 'pm_002',
      brand: 'Mastercard',
      last4: '5555',
      expiryMonth: '08',
      expiryYear: '2026',
      isDefault: false
    }
  ]);

  // Mock credit usage data
  const [creditUsageData] = useState([
    { month: 'Apr', used: 45, total: 60 },
    { month: 'May', used: 52, total: 60 },
    { month: 'Jun', used: 38, total: 60 },
    { month: 'Jul', used: 58, total: 60 },
    { month: 'Aug', used: 41, total: 60 },
    { month: 'Sep', used: 35, total: 60 }
  ]);

  const [currentCredits] = useState(25);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'plans', label: 'Plans', icon: 'Package' },
    { id: 'billing', label: 'Billing', icon: 'Receipt' },
    { id: 'payment', label: 'Payment Methods', icon: 'CreditCard' },
    { id: 'usage', label: 'Usage', icon: 'BarChart3' }
  ];

  const handlePlanSelect = (plan) => {
    console.log('Redirecting to Stripe Checkout for plan:', plan?.name);
    // Mock Stripe Checkout integration
    alert(`Redirecting to Stripe Checkout for ${plan?.name} plan ($${plan?.price}/month)`);
  };

  const handleUpgrade = () => {
    const nextPlan = plans?.find(p => p?.price > currentPlan?.price);
    if (nextPlan) {
      handlePlanSelect(nextPlan);
    }
  };

  const handleDowngrade = () => {
    const previousPlan = plans?.find(p => p?.price < currentPlan?.price);
    if (previousPlan) {
      handlePlanSelect(previousPlan);
    }
  };

  const handleCancelSubscription = () => {
    setIsCancellationModalOpen(true);
  };

  const handleConfirmCancellation = (cancellationData) => {
    console.log('Subscription cancelled:', cancellationData);
    alert(`Subscription will be cancelled ${cancellationData?.type === 'immediate' ? 'immediately' : 'at the end of the billing cycle'}`);
  };

  const handleAddPaymentMethod = (cardData) => {
    const newMethod = {
      id: `pm_${Date.now()}`,
      brand: 'Visa', // Mock detection
      last4: cardData?.cardNumber?.slice(-4),
      expiryMonth: cardData?.expiryDate?.split('/')?.[0],
      expiryYear: `20${cardData?.expiryDate?.split('/')?.[1]}`,
      isDefault: paymentMethods?.length === 0
    };
    setPaymentMethods(prev => [...prev, newMethod]);
    console.log('Added payment method:', newMethod);
  };

  const handleUpdatePaymentMethod = (methodId, updates) => {
    setPaymentMethods(prev => prev?.map(method => {
      if (method?.id === methodId) {
        if (updates?.isDefault) {
          // Set all others to non-default
          return { ...method, isDefault: true };
        }
        return { ...method, ...updates };
      } else if (updates?.isDefault) {
        return { ...method, isDefault: false };
      }
      return method;
    }));
  };

  const handleDeletePaymentMethod = (methodId) => {
    setPaymentMethods(prev => prev?.filter(method => method?.id !== methodId));
  };

  useEffect(() => {
    document.title = 'Subscription Management - Headshot Studio';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header creditBalance={currentCredits} userRole="user" />
      <div className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-text-secondary mb-2">
              <button onClick={() => navigate('/user-dashboard')} className="hover:text-text-primary transition-micro">
                Dashboard
              </button>
              <Icon name="ChevronRight" size={16} />
              <span>Subscription Management</span>
            </div>
            <h1 className="text-3xl font-bold text-text-primary">Subscription Management</h1>
            <p className="text-text-secondary mt-2">Manage your subscription, billing, and payment methods</p>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-micro ${
                      activeTab === tab?.id
                        ? 'border-accent text-accent' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'overview' && (
              <>
                <CurrentPlanCard
                  currentPlan={currentPlan}
                  onUpgrade={handleUpgrade}
                  onDowngrade={handleDowngrade}
                  onCancel={handleCancelSubscription}
                />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="ArrowUp"
                        iconPosition="left"
                        onClick={handleUpgrade}
                      >
                        Upgrade Plan
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="CreditCard"
                        iconPosition="left"
                        onClick={() => setActiveTab('payment')}
                      >
                        Manage Payment Methods
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="Receipt"
                        iconPosition="left"
                        onClick={() => setActiveTab('billing')}
                      >
                        View Billing History
                      </Button>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Usage Summary</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Credits Used This Month</span>
                        <span className="font-semibold text-text-primary">{currentPlan?.credits - currentCredits}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Credits Remaining</span>
                        <span className="font-semibold text-accent">{currentCredits}</span>
                      </div>
                      <div className="w-full bg-surface rounded-full h-2">
                        <div 
                          className="bg-accent h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(currentCredits / currentPlan?.credits) * 100}%` }}
                        ></div>
                      </div>
                      <Button
                        variant="ghost"
                        fullWidth
                        iconName="BarChart3"
                        iconPosition="left"
                        onClick={() => setActiveTab('usage')}
                      >
                        View Detailed Usage
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'plans' && (
              <PlanComparisonTable
                plans={plans}
                currentPlan={currentPlan}
                onSelectPlan={handlePlanSelect}
              />
            )}

            {activeTab === 'billing' && (
              <BillingHistoryTable billingHistory={billingHistory} />
            )}

            {activeTab === 'payment' && (
              <PaymentMethodCard
                paymentMethods={paymentMethods}
                onAddPaymentMethod={handleAddPaymentMethod}
                onUpdatePaymentMethod={handleUpdatePaymentMethod}
                onDeletePaymentMethod={handleDeletePaymentMethod}
              />
            )}

            {activeTab === 'usage' && (
              <CreditUsageChart
                usageData={creditUsageData}
                currentCredits={currentCredits}
                totalCredits={currentPlan?.credits}
              />
            )}
          </div>
        </div>
      </div>
      {/* Cancellation Modal */}
      <CancellationModal
        isOpen={isCancellationModalOpen}
        onClose={() => setIsCancellationModalOpen(false)}
        currentPlan={currentPlan}
        onConfirmCancellation={handleConfirmCancellation}
      />
    </div>
  );
};

export default SubscriptionManagement;