import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeadshotHistoryCarousel = ({ headshots }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedHeadshot, setSelectedHeadshot] = useState(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % headshots?.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + headshots?.length) % headshots?.length);
  };

  const handleDownload = (headshot) => {
    const link = document.createElement('a');
    link.href = headshot?.imageUrl;
    link.download = `headshot-${headshot?.id}.jpg`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  const handleShare = async (headshot) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Professional Headshot',
          text: 'Check out my new professional headshot!',
          url: headshot?.imageUrl
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard?.writeText(headshot?.imageUrl);
      alert('Link copied to clipboard!');
    }
  };

  const getDaysRemaining = (createdAt) => {
    const created = new Date(createdAt);
    const now = new Date();
    const diffTime = 7 * 24 * 60 * 60 * 1000 - (now - created);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  if (!headshots || headshots?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-8 shadow-elevation-1">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Camera" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="text-lg font-semibold text-card-foreground mb-2">No headshots yet</h3>
          <p className="text-muted-foreground mb-4">Create your first professional headshot to get started</p>
          <Button variant="default" iconName="Plus" iconPosition="left">
            Create Headshot
          </Button>
        </div>
      </div>
    );
  }

  const currentHeadshot = headshots?.[currentIndex];
  const daysRemaining = getDaysRemaining(currentHeadshot?.createdAt);

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-card-foreground">Recent Headshots</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} of {headshots?.length}
          </span>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={prevSlide}
              disabled={headshots?.length <= 1}
            >
              <Icon name="ChevronLeft" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={nextSlide}
              disabled={headshots?.length <= 1}
            >
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Main Image Display */}
      <div className="relative mb-6">
        <div className="aspect-square bg-muted rounded-lg overflow-hidden">
          <Image
            src={currentHeadshot?.imageUrl}
            alt={`Headshot ${currentHeadshot?.id}`}
            className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
            onClick={() => setSelectedHeadshot(currentHeadshot)}
          />
        </div>
        
        {/* Deletion Warning */}
        {daysRemaining <= 3 && (
          <div className="absolute top-3 right-3 bg-error text-error-foreground px-2 py-1 rounded-md text-xs font-medium">
            {daysRemaining === 0 ? 'Expires today' : `${daysRemaining} days left`}
          </div>
        )}
      </div>
      {/* Headshot Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-card-foreground">
            {currentHeadshot?.outfit} • {currentHeadshot?.background}
          </span>
          <div className="flex items-center space-x-1">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={14}
                color={i < currentHeadshot?.rating ? "var(--color-warning)" : "var(--color-muted-foreground)"}
                className={i < currentHeadshot?.rating ? "fill-current" : ""}
              />
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Created {new Date(currentHeadshot.createdAt)?.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>
      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="Download"
          iconPosition="left"
          onClick={() => handleDownload(currentHeadshot)}
        >
          Download
        </Button>
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="Share"
          iconPosition="left"
          onClick={() => handleShare(currentHeadshot)}
        >
          Share
        </Button>
      </div>
      {/* Thumbnail Navigation */}
      {headshots?.length > 1 && (
        <div className="flex space-x-2 mt-4 overflow-x-auto pb-2">
          {headshots?.map((headshot, index) => (
            <button
              key={headshot?.id}
              onClick={() => setCurrentIndex(index)}
              className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                index === currentIndex
                  ? 'border-accent' :'border-transparent hover:border-muted-foreground'
              }`}
            >
              <Image
                src={headshot?.imageUrl}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
      {/* Full Screen Modal */}
      {selectedHeadshot && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-2xl max-h-full">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedHeadshot(null)}
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
            >
              <Icon name="X" size={20} />
            </Button>
            <Image
              src={selectedHeadshot?.imageUrl}
              alt={`Full size headshot ${selectedHeadshot?.id}`}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default HeadshotHistoryCarousel;