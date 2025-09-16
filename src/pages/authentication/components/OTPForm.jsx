import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const OTPForm = ({ email, onSubmit, onResendOTP, onBack, isLoading }) => {
  const [otp, setOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleOTPChange = (e) => {
    const value = e?.target?.value?.replace(/\D/g, '')?.slice(0, 6);
    setOtp(value);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (otp?.length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }
    onSubmit(otp);
  };

  const handleResend = () => {
    if (canResend) {
      onResendOTP();
      setResendTimer(60);
      setCanResend(false);
      setError('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Mail" size={24} color="var(--color-accent)" />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Check your email
        </h3>
        <p className="text-text-secondary">
          We've sent a 6-digit verification code to
        </p>
        <p className="text-text-primary font-medium">{email}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Verification Code"
          type="text"
          placeholder="Enter 6-digit code"
          value={otp}
          onChange={handleOTPChange}
          error={error}
          className="text-center text-lg tracking-widest"
          maxLength={6}
          required
        />

        <Button
          type="submit"
          variant="default"
          fullWidth
          loading={isLoading}
          disabled={otp?.length !== 6}
          className="h-12"
        >
          Verify Code
        </Button>

        <div className="text-center space-y-2">
          <p className="text-sm text-text-secondary">
            Didn't receive the code?
          </p>
          
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="text-sm text-accent hover:text-accent/80 font-medium transition-colors"
            >
              Resend code
            </button>
          ) : (
            <p className="text-sm text-text-secondary">
              Resend in {resendTimer}s
            </p>
          )}
        </div>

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

export default OTPForm;