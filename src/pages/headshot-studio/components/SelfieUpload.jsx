import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SelfieUpload = ({ onUpload, uploadedImage }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = e?.dataTransfer?.files;
    if (files?.length > 0) {
      handleFileUpload(files?.[0]);
    }
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleFileUpload = async (file) => {
    // Validate file type
    if (!file?.type?.match(/^image\/(jpeg|jpg|png)$/)) {
      alert('Please upload a JPG or PNG image.');
      return;
    }

    // Validate file size (10MB)
    if (file?.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB.');
      return;
    }

    setIsProcessing(true);

    // Simulate face detection and processing
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (e) => {
        onUpload({
          file: file,
          preview: e?.target?.result,
          faceDetected: true
        });
        setIsProcessing(false);
      };
      reader?.readAsDataURL(file);
    }, 2000);
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  if (uploadedImage) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="relative bg-card border border-border rounded-xl p-6">
          <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-4">
            <img
              src={uploadedImage?.preview}
              alt="Uploaded selfie"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center justify-center space-x-2 text-success mb-4">
            <Icon name="CheckCircle" size={20} />
            <span className="text-sm font-medium">Face detected successfully!</span>
          </div>
          <Button
            variant="outline"
            fullWidth
            onClick={openFileDialog}
            iconName="Upload"
            iconPosition="left"
          >
            Upload Different Photo
          </Button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${
          isDragOver
            ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50 hover:bg-accent/5'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        {isProcessing ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <div>
              <div className="text-lg font-medium text-text-primary mb-2">Processing Image</div>
              <div className="text-sm text-text-secondary">Detecting face and optimizing...</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="Camera" size={32} color="var(--color-accent)" />
            </div>
            <div>
              <div className="text-lg font-medium text-text-primary mb-2">Upload Your Selfie</div>
              <div className="text-sm text-text-secondary mb-4">
                Drag & drop or click to select\n
                JPG, PNG up to 10MB
              </div>
            </div>
            <Button
              variant="default"
              iconName="Upload"
              iconPosition="left"
            >
              Choose Photo
            </Button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="mt-6 p-4 bg-surface rounded-lg border">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} color="var(--color-accent)" className="mt-0.5" />
          <div className="text-sm">
            <div className="font-medium text-text-primary mb-1">Tips for best results:</div>
            <ul className="text-text-secondary space-y-1">
              <li>• Face clearly visible and well-lit</li>
              <li>• Look directly at the camera</li>
              <li>• Avoid sunglasses or hats</li>
              <li>• Plain background preferred</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelfieUpload;