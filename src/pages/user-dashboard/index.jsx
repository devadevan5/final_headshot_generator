import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CreditBalanceCard from './components/CreditBalanceCard';
import HeadshotHistoryCarousel from './components/HeadshotHistoryCarousel';
import QuickActionsCard from './components/QuickActionsCard';
import AccountOverviewCard from './components/AccountOverviewCard';
import SubscriptionStatusCard from './components/SubscriptionStatusCard';

const UserDashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user data
  const mockUserData = {
    profile: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      totalHeadshots: 24,
      accountAge: 45,
      lastActive: "2025-01-14T10:30:00Z"
    },
    credits: {
      balance: 15,
      subscriptionTier: "Pro",
      nextBillingDate: "2025-02-15T00:00:00Z"
    },
    subscription: {
      plan: "Pro",
      status: "active",
      price: 19.99,
      nextBillingDate: "2025-02-15T00:00:00Z",
      monthlyCredits: 60,
      paymentMethod: {
        brand: "Visa",
        last4: "4242"
      }
    },
    headshots: [
      {
        id: 1,
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        outfit: "Professional Suit",
        background: "Office Background",
        rating: 5,
        createdAt: "2025-01-12T14:30:00Z"
      },
      {
        id: 2,
        imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
        outfit: "Business Casual",
        background: "Modern Office",
        rating: 4,
        createdAt: "2025-01-10T09:15:00Z"
      },
      {
        id: 3,
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        outfit: "Casual Shirt",
        background: "Neutral Background",
        rating: 5,
        createdAt: "2025-01-08T16:45:00Z"
      },
      {
        id: 4,
        imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
        outfit: "Formal Blazer",
        background: "Corporate Setting",
        rating: 4,
        createdAt: "2025-01-06T11:20:00Z"
      }
    ]
  };

  useEffect(() => {
    // Simulate API call
    const loadUserData = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUserData(mockUserData);
      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header creditBalance={0} userRole="user" />
        <div className="pt-16 pb-20 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded-lg w-64 mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-64 bg-muted rounded-xl"></div>
                  <div className="h-96 bg-muted rounded-xl"></div>
                </div>
                <div className="space-y-6">
                  <div className="h-48 bg-muted rounded-xl"></div>
                  <div className="h-64 bg-muted rounded-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-background">
        <Header creditBalance={0} userRole="user" />
        <div className="pt-16 pb-20 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="text-error text-lg font-medium mb-2">Failed to load dashboard</div>
              <div className="text-muted-foreground text-sm">Please refresh the page to try again</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header creditBalance={userData?.credits?.balance} userRole="user" />
      <div className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {userData?.profile?.name?.split(' ')?.[0]}!
            </h1>
            <p className="text-muted-foreground">
              Manage your headshots, credits, and subscription from your dashboard.
            </p>
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Credit Balance Card */}
              <CreditBalanceCard
                creditBalance={userData?.credits?.balance}
                subscriptionTier={userData?.credits?.subscriptionTier}
                nextBillingDate={userData?.credits?.nextBillingDate}
              />

              {/* Headshot History Carousel */}
              <div id="history-section">
                <HeadshotHistoryCarousel headshots={userData?.headshots} />
              </div>

              {/* Quick Actions Card - Mobile Only */}
              <div className="lg:hidden">
                <QuickActionsCard creditBalance={userData?.credits?.balance} />
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions Card - Desktop Only */}
              <div className="hidden lg:block">
                <QuickActionsCard creditBalance={userData?.credits?.balance} />
              </div>

              {/* Subscription Status Card */}
              <SubscriptionStatusCard
                subscriptionDetails={userData?.subscription}
                creditBalance={userData?.credits?.balance}
              />

              {/* Account Overview Card */}
              <div id="settings">
                <AccountOverviewCard
                  userProfile={userData?.profile}
                  subscriptionDetails={userData?.subscription}
                />
              </div>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{userData?.headshots?.length}</div>
                <div className="text-sm text-muted-foreground">Total Headshots</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{userData?.credits?.balance}</div>
                <div className="text-sm text-muted-foreground">Credits Remaining</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{userData?.profile?.accountAge}</div>
                <div className="text-sm text-muted-foreground">Days Active</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">
                  {Math.round(userData?.headshots?.reduce((acc, h) => acc + h?.rating, 0) / userData?.headshots?.length * 10) / 10}
                </div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;