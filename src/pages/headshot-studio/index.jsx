import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import StepIndicator from './components/StepIndicator';
import CreditBalance from './components/CreditBalance';
import SelfieUpload from './components/SelfieUpload';
import GenderSelection from './components/GenderSelection';
import OutfitSelection from './components/OutfitSelection';
import BackgroundSelection from './components/BackgroundSelection';
import GenerationProcess from './components/GenerationProcess';
import PaywallModal from './components/PaywallModal';
import FeedbackModal from './components/FeedbackModal';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const HeadshotStudio = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [credits, setCredits] = useState(5);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  
  // Form state
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [selectedBackground, setSelectedBackground] = useState(null);

  // Check credits on component mount
  useEffect(() => {
    if (credits === 0) {
      setShowPaywall(true);
    }
  }, [credits]);

  // Auto-progress to next step when current step is completed
  useEffect(() => {
    if (currentStep === 1 && uploadedImage) {
      setTimeout(() => setCurrentStep(2), 500);
    } else if (currentStep === 2 && selectedGender) {
      setTimeout(() => setCurrentStep(3), 500);
    } else if (currentStep === 3 && selectedOutfit) {
      setTimeout(() => setCurrentStep(4), 500);
    } else if (currentStep === 4 && selectedBackground) {
      setTimeout(() => setCurrentStep(5), 500);
    }
  }, [currentStep, uploadedImage, selectedGender, selectedOutfit, selectedBackground]);

  const handleUpload = (imageData) => {
    setUploadedImage(imageData);
  };

  const handleGenderSelect = (gender) => {
    setSelectedGender(gender);
  };

  const handleOutfitSelect = (outfit) => {
    setSelectedOutfit(outfit);
  };

  const handleBackgroundSelect = (background) => {
    setSelectedBackground(background);
  };

  const handleGenerationComplete = () => {
    setCredits(prev => Math.max(0, prev - 1));
    setShowFeedback(true);
  };

  const handleStartOver = () => {
    setCurrentStep(1);
    setUploadedImage(null);
    setSelectedGender('');
    setSelectedOutfit(null);
    setSelectedBackground(null);
  };

  const handleUpgradeCredits = () => {
    setShowPaywall(true);
  };

  const handleFeedbackSubmit = (feedbackData) => {
    console.log('Feedback submitted:', feedbackData);
    // Here you would typically send feedback to your API
  };

  const canProceedToGeneration = uploadedImage && selectedGender && selectedOutfit && selectedBackground;

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <SelfieUpload
            onUpload={handleUpload}
            uploadedImage={uploadedImage}
          />
        );
      case 2:
        return (
          <GenderSelection
            selectedGender={selectedGender}
            onGenderSelect={handleGenderSelect}
          />
        );
      case 3:
        return (
          <OutfitSelection
            selectedGender={selectedGender}
            selectedOutfit={selectedOutfit}
            onOutfitSelect={handleOutfitSelect}
          />
        );
      case 4:
        return (
          <BackgroundSelection
            selectedBackground={selectedBackground}
            onBackgroundSelect={handleBackgroundSelect}
          />
        );
      case 5:
        return (
          <GenerationProcess
            uploadedImage={uploadedImage}
            selectedGender={selectedGender}
            selectedOutfit={selectedOutfit}
            selectedBackground={selectedBackground}
            onComplete={handleGenerationComplete}
            onStartOver={handleStartOver}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header creditBalance={credits} />
      
      {/* Credit Balance - Fixed Position */}
      <CreditBalance 
        credits={credits} 
        onUpgrade={handleUpgradeCredits}
      />

      {/* Main Content */}
      <main className="pt-20 pb-20 lg:pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Professional Headshot Studio
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Create stunning professional headshots in minutes. Upload your selfie, 
              choose your style, and let AI do the magic.
            </p>
          </div>

          {/* Step Indicator */}
          <StepIndicator currentStep={currentStep} totalSteps={5} />

          {/* Step Content */}
          <div className="min-h-[600px] flex items-center justify-center">
            {renderCurrentStep()}
          </div>

          {/* Navigation Controls */}
          {currentStep > 1 && currentStep < 5 && (
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                  iconName="ArrowLeft"
                  iconPosition="left"
                >
                  Previous Step
                </Button>
                
                {currentStep === 4 && canProceedToGeneration && (
                  <Button
                    variant="default"
                    onClick={() => setCurrentStep(5)}
                    iconName="Sparkles"
                    iconPosition="right"
                  >
                    Generate Headshot
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-6 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span>2-3 minutes</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Download" size={16} />
                <span>HD Quality</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <PaywallModal
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
      />

      <FeedbackModal
        isOpen={showFeedback}
        onClose={() => setShowFeedback(false)}
        onSubmit={handleFeedbackSubmit}
      />
    </div>
  );
};

export default HeadshotStudio;