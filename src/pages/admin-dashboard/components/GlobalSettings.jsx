import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const GlobalSettings = () => {
  const [apiPrompt, setApiPrompt] = useState(`Create a professional headshot photo with the following specifications:
- High-quality, studio-like lighting
- Professional business attire
- Clean, neutral background
- Sharp focus on facial features
- Natural skin tones and realistic textures
- Appropriate for LinkedIn and business profiles
- Maintain facial structure and identity
- Remove any distracting elements`);
  
  const [isTestingPrompt, setIsTestingPrompt] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Mock sample images for testing
  const sampleImages = [
    {
      id: 1,
      name: 'Male Professional',
      url: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      name: 'Female Business',
      url: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      name: 'Casual Portrait',
      url: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const handlePromptChange = (e) => {
    setApiPrompt(e?.target?.value);
    setHasUnsavedChanges(true);
  };

  const handleSavePrompt = () => {
    console.log('Saving API prompt:', apiPrompt);
    setHasUnsavedChanges(false);
    // Simulate API call
    setTimeout(() => {
      console.log('Prompt saved successfully');
    }, 1000);
  };

  const handleTestPrompt = () => {
    setIsTestingPrompt(true);
    setTestResults(null);
    
    // Simulate API testing with sample images
    setTimeout(() => {
      const mockResults = sampleImages?.map(image => ({
        ...image,
        success: Math.random() > 0.2, // 80% success rate
        generatedUrl: Math.random() > 0.2 ? 
          `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo-${Math.floor(Math.random() * 1000000)}.jpeg?auto=compress&cs=tinysrgb&w=300` : 
          null,
        processingTime: Math.floor(Math.random() * 5000) + 2000, // 2-7 seconds
        error: Math.random() > 0.2 ? null : 'Failed to generate headshot'
      }));
      
      setTestResults(mockResults);
      setIsTestingPrompt(false);
    }, 3000);
  };

  const handleResetPrompt = () => {
    const defaultPrompt = `Create a professional headshot photo with the following specifications:
- High-quality, studio-like lighting
- Professional business attire
- Clean, neutral background
- Sharp focus on facial features
- Natural skin tones and realistic textures
- Appropriate for LinkedIn and business profiles
- Maintain facial structure and identity
- Remove any distracting elements`;
    
    setApiPrompt(defaultPrompt);
    setHasUnsavedChanges(true);
  };

  const getTestResultIcon = (result) => {
    if (result?.success) {
      return <Icon name="CheckCircle" size={16} className="text-success" />;
    } else {
      return <Icon name="XCircle" size={16} className="text-destructive" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Global Settings</h2>
          <p className="text-text-secondary">Configure system-wide settings and AI prompt</p>
        </div>
      </div>
      {/* API Configuration */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Gemini API Configuration</h3>
            <p className="text-text-secondary">Configure the global prompt for headshot generation</p>
          </div>
        </div>

        {/* Prompt Editor */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Global AI Prompt
            </label>
            <textarea
              value={apiPrompt}
              onChange={handlePromptChange}
              rows={8}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-vertical"
              placeholder="Enter the global prompt for AI headshot generation..."
            />
            <p className="text-xs text-text-secondary mt-1">
              This prompt will be used for all headshot generations. Be specific about quality, style, and requirements.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              iconName="Save"
              iconPosition="left"
              onClick={handleSavePrompt}
              disabled={!hasUnsavedChanges}
            >
              Save Prompt
            </Button>
            <Button
              variant="outline"
              iconName="TestTube"
              iconPosition="left"
              onClick={handleTestPrompt}
              loading={isTestingPrompt}
              disabled={isTestingPrompt}
            >
              {isTestingPrompt ? 'Testing...' : 'Test Prompt'}
            </Button>
            <Button
              variant="ghost"
              iconName="RotateCcw"
              iconPosition="left"
              onClick={handleResetPrompt}
            >
              Reset to Default
            </Button>
          </div>

          {/* Unsaved Changes Warning */}
          {hasUnsavedChanges && (
            <div className="flex items-center space-x-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm text-warning">You have unsaved changes to the prompt</span>
            </div>
          )}
        </div>
      </div>
      {/* Test Results */}
      {(isTestingPrompt || testResults) && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="TestTube" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Prompt Test Results</h3>
              <p className="text-text-secondary">Testing prompt with sample images</p>
            </div>
          </div>

          {isTestingPrompt && (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-text-secondary">Testing prompt with sample images...</p>
              </div>
            </div>
          )}

          {testResults && (
            <div className="space-y-4">
              {/* Test Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-surface rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <span className="text-sm font-medium text-text-primary">
                      {testResults?.filter(r => r?.success)?.length} Successful
                    </span>
                  </div>
                </div>
                <div className="bg-surface rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="XCircle" size={16} className="text-destructive" />
                    <span className="text-sm font-medium text-text-primary">
                      {testResults?.filter(r => !r?.success)?.length} Failed
                    </span>
                  </div>
                </div>
                <div className="bg-surface rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-accent" />
                    <span className="text-sm font-medium text-text-primary">
                      {Math.round(testResults?.reduce((sum, r) => sum + r?.processingTime, 0) / testResults?.length / 1000)}s Avg
                    </span>
                  </div>
                </div>
              </div>

              {/* Individual Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {testResults?.map((result) => (
                  <div key={result?.id} className="bg-surface border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-text-primary">{result?.name}</h4>
                      {getTestResultIcon(result)}
                    </div>
                    
                    {/* Original Image */}
                    <div className="mb-3">
                      <p className="text-xs text-text-secondary mb-2">Original</p>
                      <div className="aspect-square rounded-lg overflow-hidden">
                        <Image
                          src={result?.url}
                          alt={result?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Generated Result */}
                    {result?.success && result?.generatedUrl ? (
                      <div className="mb-3">
                        <p className="text-xs text-text-secondary mb-2">Generated</p>
                        <div className="aspect-square rounded-lg overflow-hidden">
                          <Image
                            src={result?.generatedUrl}
                            alt={`Generated ${result?.name}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="mb-3">
                        <p className="text-xs text-text-secondary mb-2">Generated</p>
                        <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                          <div className="text-center">
                            <Icon name="ImageOff" size={24} className="text-text-secondary mb-2" />
                            <p className="text-xs text-text-secondary">Generation failed</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Result Details */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-text-secondary">Processing Time:</span>
                        <span className="text-text-primary">{(result?.processingTime / 1000)?.toFixed(1)}s</span>
                      </div>
                      
                      {result?.error && (
                        <div className="text-xs text-destructive bg-destructive/10 rounded p-2">
                          {result?.error}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {/* System Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Info" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">System Information</h3>
            <p className="text-text-secondary">Current system configuration and status</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-text-primary mb-2">API Configuration</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Gemini Model:</span>
                  <span className="text-text-primary font-mono">gemini-2.5-flash</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Max Tokens:</span>
                  <span className="text-text-primary font-mono">4096</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Temperature:</span>
                  <span className="text-text-primary font-mono">0.7</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-text-primary mb-2">System Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">API Status:</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-success font-medium">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Last Updated:</span>
                  <span className="text-text-primary">2025-01-15 10:30 AM</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Version:</span>
                  <span className="text-text-primary font-mono">v1.2.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalSettings;