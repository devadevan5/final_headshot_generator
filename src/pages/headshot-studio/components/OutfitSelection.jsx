import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const OutfitSelection = ({ selectedGender, selectedOutfit, onOutfitSelect }) => {
  const [activeCategory, setActiveCategory] = useState('trending');

  const categories = [
    { id: 'trending', label: 'Trending', icon: 'TrendingUp' },
    { id: 'professional', label: 'Professional', icon: 'Briefcase' },
    { id: 'business-casual', label: 'Business Casual', icon: 'Users' },
    { id: 'casual', label: 'Casual', icon: 'Coffee' },
    { id: 'seasonal', label: 'Seasonal', icon: 'Calendar' }
  ];

  const maleOutfits = {
    trending: [
      { id: 'male-trend-1', name: 'Modern Navy Suit', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop', trending: true },
      { id: 'male-trend-2', name: 'Charcoal Business', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop', trending: true },
      { id: 'male-trend-3', name: 'Classic Black Suit', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop', trending: true },
      { id: 'male-trend-4', name: 'Smart Casual', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop', trending: true }
    ],
    professional: [
      { id: 'male-prof-1', name: 'Executive Navy', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
      { id: 'male-prof-2', name: 'Corporate Gray', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop' },
      { id: 'male-prof-3', name: 'Banking Black', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop' },
      { id: 'male-prof-4', name: 'Lawyer Pinstripe', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop' }
    ],
    'business-casual': [
      { id: 'male-bc-1', name: 'Blazer & Chinos', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
      { id: 'male-bc-2', name: 'Smart Polo', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop' },
      { id: 'male-bc-3', name: 'Casual Shirt', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop' },
      { id: 'male-bc-4', name: 'Sweater Look', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop' }
    ],
    casual: [
      { id: 'male-cas-1', name: 'Weekend Casual', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
      { id: 'male-cas-2', name: 'Relaxed Fit', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop' },
      { id: 'male-cas-3', name: 'Denim Style', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop' },
      { id: 'male-cas-4', name: 'Comfort Wear', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop' }
    ],
    seasonal: [
      { id: 'male-sea-1', name: 'Winter Formal', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
      { id: 'male-sea-2', name: 'Summer Light', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop' },
      { id: 'male-sea-3', name: 'Spring Fresh', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop' },
      { id: 'male-sea-4', name: 'Fall Classic', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop' }
    ]
  };

  const femaleOutfits = {
    trending: [
      { id: 'female-trend-1', name: 'Power Blazer', image: 'https://images.unsplash.com/photo-1494790108755-2616c6d4e6e2?w=300&h=400&fit=crop', trending: true },
      { id: 'female-trend-2', name: 'Executive Dress', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop', trending: true },
      { id: 'female-trend-3', name: 'Modern Professional', image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=400&fit=crop', trending: true },
      { id: 'female-trend-4', name: 'Chic Business', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=400&fit=crop', trending: true }
    ],
    professional: [
      { id: 'female-prof-1', name: 'Corporate Suit', image: 'https://images.unsplash.com/photo-1494790108755-2616c6d4e6e2?w=300&h=400&fit=crop' },
      { id: 'female-prof-2', name: 'Business Dress', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop' },
      { id: 'female-prof-3', name: 'Executive Blouse', image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=400&fit=crop' },
      { id: 'female-prof-4', name: 'Professional Jacket', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=400&fit=crop' }
    ],
    'business-casual': [
      { id: 'female-bc-1', name: 'Smart Blouse', image: 'https://images.unsplash.com/photo-1494790108755-2616c6d4e6e2?w=300&h=400&fit=crop' },
      { id: 'female-bc-2', name: 'Casual Blazer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop' },
      { id: 'female-bc-3', name: 'Office Casual', image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=400&fit=crop' },
      { id: 'female-bc-4', name: 'Work Comfortable', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=400&fit=crop' }
    ],
    casual: [
      { id: 'female-cas-1', name: 'Weekend Style', image: 'https://images.unsplash.com/photo-1494790108755-2616c6d4e6e2?w=300&h=400&fit=crop' },
      { id: 'female-cas-2', name: 'Relaxed Look', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop' },
      { id: 'female-cas-3', name: 'Everyday Chic', image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=400&fit=crop' },
      { id: 'female-cas-4', name: 'Comfort Style', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=400&fit=crop' }
    ],
    seasonal: [
      { id: 'female-sea-1', name: 'Winter Elegant', image: 'https://images.unsplash.com/photo-1494790108755-2616c6d4e6e2?w=300&h=400&fit=crop' },
      { id: 'female-sea-2', name: 'Summer Professional', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop' },
      { id: 'female-sea-3', name: 'Spring Fresh', image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=400&fit=crop' },
      { id: 'female-sea-4', name: 'Fall Classic', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=400&fit=crop' }
    ]
  };

  const currentOutfits = selectedGender === 'male' ? maleOutfits : femaleOutfits;
  const displayOutfits = currentOutfits?.[activeCategory] || [];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Choose Your Outfit</h2>
        <p className="text-text-secondary">Select the perfect professional look for your headshot</p>
      </div>
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setActiveCategory(category?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              activeCategory === category?.id
                ? 'bg-accent text-accent-foreground'
                : 'bg-muted text-muted-foreground hover:bg-accent/10 hover:text-accent'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.label}</span>
          </button>
        ))}
      </div>
      {/* Outfit Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {displayOutfits?.map((outfit) => (
          <div
            key={outfit?.id}
            className={`relative bg-card border-2 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-elevation-2 ${
              selectedOutfit?.id === outfit?.id
                ? 'border-accent' :'border-border hover:border-accent/50'
            }`}
            onClick={() => onOutfitSelect(outfit)}
          >
            <div className="aspect-[3/4] overflow-hidden">
              <Image
                src={outfit?.image}
                alt={outfit?.name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            
            <div className="p-3">
              <h3 className="font-medium text-text-primary text-sm mb-1">{outfit?.name}</h3>
              {outfit?.trending && (
                <div className="flex items-center space-x-1">
                  <Icon name="TrendingUp" size={12} color="var(--color-accent)" />
                  <span className="text-xs text-accent font-medium">Trending</span>
                </div>
              )}
            </div>

            {selectedOutfit?.id === outfit?.id && (
              <div className="absolute top-2 right-2">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} color="white" />
                </div>
              </div>
            )}

            {outfit?.trending && (
              <div className="absolute top-2 left-2">
                <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                  Hot
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {displayOutfits?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Shirt" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No outfits available</h3>
          <p className="text-text-secondary">Please try a different category</p>
        </div>
      )}
    </div>
  );
};

export default OutfitSelection;