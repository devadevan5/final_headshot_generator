import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ForgotPasswordForm = ({ onSubmit, onBack, isLoading }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e?.target?.value);
    if (error) setError('');
  };

  const validateEmail = () => {
    if (!email) {
      setError('Email is required');
      return false;
    }
    if (!/\S+@\S+\.\S+/?.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateEmail()) {
      onSubmit(email);
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center space-y-6">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
          <Icon name="CheckCircle" size={24} color="var(--color-success)" />
        </div>
        
        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Reset link sent
          </h3>
          <p className="text-text-secondary">
            We've sent a password reset link to
          </p>
          <p className="text-text-primary font-medium">{email}</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Check your email and click the link to reset your password.
            If you don't see it, check your spam folder.
          </p>

          <Button
            variant="outline"
            fullWidth
            onClick={onBack}
            className="h-12"
          >
            Back to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Lock" size={24} color="var(--color-accent)" />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Forgot your password?
        </h3>
        <p className="text-text-secondary">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={handleEmailChange}
          error={error}
          required
        />

        <Button
          type="submit"
          variant="default"
          fullWidth
          loading={isLoading}
          className="h-12"
        >
          Send Reset Link
        </Button>

        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center space-x-2 text-sm text-text-secondary hover:text-text-primary transition-colors w-full"
        >
          <Icon name="ArrowLeft" size={16} />
          <span>Back to login</span>
        </button>
      </form>
    </div>
  );
};

export default ForgotPasswordForm;