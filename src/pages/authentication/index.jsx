import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import SocialLoginButtons from './components/SocialLoginButtons';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import OTPForm from './components/OTPForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import TrustSignals from './components/TrustSignals';

const Authentication = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [currentView, setCurrentView] = useState('form'); // 'form', 'otp', 'forgot'
  const [isLoading, setIsLoading] = useState(false);
  const [otpEmail, setOtpEmail] = useState('');
  const [error, setError] = useState('');

  // Mock credentials for testing
  const mockCredentials = {
    email: "demo@headshotstudio.com",
    password: "Demo123!",
    otp: "123456"
  };

  useEffect(() => {
    // Clear error when switching tabs or views
    setError('');
  }, [activeTab, currentView]);

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful social login
      console.log(`${provider} login successful`);
      navigate('/user-dashboard');
    } catch (err) {
      setError(`${provider} login failed. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check mock credentials
      if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
        console.log('Login successful');
        navigate('/user-dashboard');
      } else {
        setError('Invalid email or password. Try demo@headshotstudio.com / Demo123!');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful registration with 2 free credits
      console.log('Registration successful - 2 free credits allocated');
      navigate('/user-dashboard');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwitchToOTP = () => {
    setCurrentView('otp');
    setOtpEmail('demo@headshotstudio.com');
  };

  const handleOTPSubmit = async (otp) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check mock OTP
      if (otp === mockCredentials?.otp) {
        console.log('OTP verification successful');
        navigate('/user-dashboard');
      } else {
        setError('Invalid OTP. Try 123456');
      }
    } catch (err) {
      setError('OTP verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('OTP resent successfully');
    } catch (err) {
      setError('Failed to resend OTP. Please try again.');
    }
  };

  const handleForgotPassword = () => {
    setCurrentView('forgot');
  };

  const handleForgotPasswordSubmit = async (email) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Password reset email sent');
    } catch (err) {
      setError('Failed to send reset email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToForm = () => {
    setCurrentView('form');
    setError('');
  };

  const renderCurrentView = () => {
    if (currentView === 'otp') {
      return (
        <OTPForm
          email={otpEmail}
          onSubmit={handleOTPSubmit}
          onResendOTP={handleResendOTP}
          onBack={handleBackToForm}
          isLoading={isLoading}
        />
      );
    }

    if (currentView === 'forgot') {
      return (
        <ForgotPasswordForm
          onSubmit={handleForgotPasswordSubmit}
          onBack={handleBackToForm}
          isLoading={isLoading}
        />
      );
    }

    return (
      <>
        {/* Tab Navigation */}
        <div className="flex bg-muted rounded-lg p-1 mb-6">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'login' ?'bg-background text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'register' ?'bg-background text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Social Login */}
        <SocialLoginButtons
          onGoogleLogin={() => handleSocialLogin('Google')}
          onAppleLogin={() => handleSocialLogin('Apple')}
          isLoading={isLoading}
        />

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-background text-text-secondary">or</span>
          </div>
        </div>

        {/* Forms */}
        {activeTab === 'login' ? (
          <LoginForm
            onSubmit={handleLogin}
            onForgotPassword={handleForgotPassword}
            onSwitchToOTP={handleSwitchToOTP}
            isLoading={isLoading}
          />
        ) : (
          <RegisterForm
            onSubmit={handleRegister}
            isLoading={isLoading}
          />
        )}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/user-dashboard" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Icon name="Camera" size={24} color="white" />
            </div>
            <span className="text-2xl font-bold text-primary">Headshot Studio</span>
          </Link>
          
          {currentView === 'form' && (
            <div>
              <h1 className="text-2xl font-bold text-text-primary mb-2">
                {activeTab === 'login' ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="text-text-secondary">
                {activeTab === 'login' ?'Sign in to generate professional headshots' :'Get started with 2 free credits'
                }
              </p>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="bg-background rounded-2xl shadow-elevation-2 p-6 sm:p-8">
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-error font-medium">Authentication Error</p>
                <p className="text-sm text-error/80 mt-1">{error}</p>
              </div>
            </div>
          )}

          {renderCurrentView()}

          {/* Trust Signals */}
          {currentView === 'form' && <TrustSignals />}
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-text-secondary">
            By continuing, you agree to our{' '}
            <a href="#" className="text-accent hover:text-accent/80 font-medium">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-accent hover:text-accent/80 font-medium">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Authentication;