import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GenerationProcess = ({ 
  uploadedImage, 
  selectedGender, 
  selectedOutfit, 
  selectedBackground, 
  onComplete,
  onStartOver 
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState('');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [hasTimedOut, setHasTimedOut] = useState(false);

  const progressMessages = [
    'Analyzing your selfie...',
    'Applying outfit selection...',
    'Setting up background...',
    'Enhancing image quality...',
    'Finalizing your headshot...'
  ];

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 2;
          const messageIndex = Math.floor((newProgress / 100) * progressMessages?.length);
          setCurrentMessage(progressMessages?.[Math.min(messageIndex, progressMessages?.length - 1)]);
          
          if (newProgress >= 100) {
            clearInterval(interval);
            // Simulate API response
            setTimeout(() => {
              setGeneratedImage('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop');
              setIsGenerating(false);
            }, 500);
          }
          
          return Math.min(newProgress, 100);
        });
      }, 100);

      // 10-second timeout
      const timeout = setTimeout(() => {
        setHasTimedOut(true);
        setIsGenerating(false);
        clearInterval(interval);
      }, 10000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isGenerating]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    setCurrentMessage(progressMessages?.[0]);
    setHasTimedOut(false);
    setGeneratedImage(null);
  };

  const handleDownload = () => {
    // Simulate download
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'professional-headshot.jpg';
    link?.click();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Professional Headshot',
        text: 'Check out my new professional headshot!',
        url: generatedImage
      });
    } else {
      // Fallback to copy link
      navigator.clipboard?.writeText(generatedImage);
      alert('Link copied to clipboard!');
    }
  };

  const handleSaveToHistory = () => {
    // Simulate saving to history
    alert('Headshot saved to your history!');
  };

  if (hasTimedOut) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center">
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="AlertCircle" size={32} color="var(--color-error)" />
          </div>
          <h2 className="text-xl font-semibold text-text-primary mb-2">Generation Timeout</h2>
          <p className="text-text-secondary mb-6">
            The headshot generation took longer than expected. Please try again.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="default"
              onClick={handleGenerate}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Try Again
            </Button>
            <Button
              variant="outline"
              onClick={onStartOver}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Start Over
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (generatedImage) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-text-primary mb-2">Your Headshot is Ready!</h2>
          <p className="text-text-secondary">Here's your professional headshot</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-muted mb-6">
            <img
              src={generatedImage}
              alt="Generated professional headshot"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Button
              variant="default"
              fullWidth
              onClick={handleDownload}
              iconName="Download"
              iconPosition="left"
            >
              Download
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={handleShare}
              iconName="Share"
              iconPosition="left"
            >
              Share
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={handleSaveToHistory}
              iconName="Save"
              iconPosition="left"
            >
              Save
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="default"
            onClick={handleGenerate}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Generate Another
          </Button>
          <Button
            variant="outline"
            onClick={onStartOver}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Start Over
          </Button>
        </div>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center">
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          
          <h2 className="text-xl font-semibold text-text-primary mb-2">Generating Your Headshot</h2>
          <p className="text-text-secondary mb-6">{currentMessage}</p>
          
          <div className="w-full bg-muted rounded-full h-2 mb-4">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="text-sm text-text-secondary">
            {progress}% Complete
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Ready to Generate</h2>
        <p className="text-text-secondary">Review your selections and create your professional headshot</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Your Selections</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Selfie Preview */}
          <div className="text-center">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-3">
              <img
                src={uploadedImage?.preview}
                alt="Your selfie"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-sm font-medium text-text-primary">Your Photo</div>
          </div>

          {/* Outfit Preview */}
          <div className="text-center">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-3">
              <img
                src={selectedOutfit?.image}
                alt={selectedOutfit?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-sm font-medium text-text-primary">{selectedOutfit?.name}</div>
            <div className="text-xs text-text-secondary capitalize">{selectedGender} Outfit</div>
          </div>

          {/* Background Preview */}
          <div className="text-center">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-3">
              <img
                src={selectedBackground?.image}
                alt={selectedBackground?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-sm font-medium text-text-primary">{selectedBackground?.name}</div>
            <div className="text-xs text-text-secondary">Background</div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Button
          variant="default"
          size="lg"
          onClick={handleGenerate}
          iconName="Sparkles"
          iconPosition="left"
          className="mb-4"
        >
          Generate Professional Headshot
        </Button>
        <p className="text-xs text-text-secondary">
          This will use 1 credit from your account
        </p>
      </div>
    </div>
  );
};

export default GenerationProcess;