import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BackgroundSelection = ({ selectedBackground, onBackgroundSelect }) => {
  const [activeCategory, setActiveCategory] = useState('trending');

  const categories = [
    { id: 'trending', label: 'Trending', icon: 'TrendingUp' },
    { id: 'professional', label: 'Professional', icon: 'Building' },
    { id: 'casual', label: 'Casual', icon: 'Home' },
    { id: 'aesthetic', label: 'Aesthetic', icon: 'Palette' },
    { id: 'seasonal', label: 'Seasonal', icon: 'Calendar' }
  ];

  const backgrounds = {
    trending: [
      { id: 'trend-1', name: 'Modern Office', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop', trending: true },
      { id: 'trend-2', name: 'Executive Suite', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop', trending: true },
      { id: 'trend-3', name: 'Clean Studio', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop', trending: true },
      { id: 'trend-4', name: 'Corporate Lobby', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop', trending: true },
      { id: 'trend-5', name: 'Business Center', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop', trending: true },
      { id: 'trend-6', name: 'Tech Office', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop', trending: true }
    ],
    professional: [
      { id: 'prof-1', name: 'Conference Room', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop' },
      { id: 'prof-2', name: 'Law Office', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop' },
      { id: 'prof-3', name: 'Medical Office', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop' },
      { id: 'prof-4', name: 'Banking Hall', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop' },
      { id: 'prof-5', name: 'Corporate Office', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop' },
      { id: 'prof-6', name: 'Executive Floor', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop' }
    ],
    casual: [
      { id: 'cas-1', name: 'Coffee Shop', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop' },
      { id: 'cas-2', name: 'Home Office', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop' },
      { id: 'cas-3', name: 'Library', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop' },
      { id: 'cas-4', name: 'Coworking Space', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop' },
      { id: 'cas-5', name: 'Creative Studio', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop' },
      { id: 'cas-6', name: 'Bookstore', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop' }
    ],
    aesthetic: [
      { id: 'aes-1', name: 'Minimalist White', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop' },
      { id: 'aes-2', name: 'Warm Gradient', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop' },
      { id: 'aes-3', name: 'Soft Bokeh', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=300&fit=crop' },
      { id: 'aes-4', name: 'Abstract Blue', image: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=400&h=300&fit=crop' },
      { id: 'aes-5', name: 'Golden Hour', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop' },
      { id: 'aes-6', name: 'Marble Texture', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=300&fit=crop' }
    ],
    seasonal: [
      { id: 'sea-1', name: 'Spring Garden', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop' },
      { id: 'sea-2', name: 'Summer Bright', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop' },
      { id: 'sea-3', name: 'Autumn Warmth', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=300&fit=crop' },
      { id: 'sea-4', name: 'Winter Elegance', image: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=400&h=300&fit=crop' },
      { id: 'sea-5', name: 'Holiday Spirit', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop' },
      { id: 'sea-6', name: 'New Year Fresh', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop' }
    ]
  };

  const displayBackgrounds = backgrounds?.[activeCategory] || [];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Select Background</h2>
        <p className="text-text-secondary">Choose the perfect backdrop for your professional headshot</p>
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
      {/* Background Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {displayBackgrounds?.map((background) => (
          <div
            key={background?.id}
            className={`relative bg-card border-2 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-elevation-2 ${
              selectedBackground?.id === background?.id
                ? 'border-accent' :'border-border hover:border-accent/50'
            }`}
            onClick={() => onBackgroundSelect(background)}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <Image
                src={background?.image}
                alt={background?.name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            
            <div className="p-3">
              <h3 className="font-medium text-text-primary text-sm mb-1">{background?.name}</h3>
              {background?.trending && (
                <div className="flex items-center space-x-1">
                  <Icon name="TrendingUp" size={12} color="var(--color-accent)" />
                  <span className="text-xs text-accent font-medium">Trending</span>
                </div>
              )}
            </div>

            {selectedBackground?.id === background?.id && (
              <div className="absolute top-2 right-2">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} color="white" />
                </div>
              </div>
            )}

            {background?.trending && (
              <div className="absolute top-2 left-2">
                <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                  Hot
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {displayBackgrounds?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Image" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No backgrounds available</h3>
          <p className="text-text-secondary">Please try a different category</p>
        </div>
      )}
    </div>
  );
};

export default BackgroundSelection;