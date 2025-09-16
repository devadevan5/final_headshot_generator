import React from 'react';
import Icon from '../../../components/AppIcon';

const GenderSelection = ({ selectedGender, onGenderSelect }) => {
  const genderOptions = [
    {
      id: 'male',
      label: 'Male',
      icon: 'User',
      description: 'Professional outfits for men'
    },
    {
      id: 'female',
      label: 'Female',
      icon: 'User',
      description: 'Professional outfits for women'
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Select Your Gender</h2>
        <p className="text-text-secondary">This helps us show you the most relevant outfit options</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {genderOptions?.map((option) => (
          <div
            key={option?.id}
            className={`relative bg-card border-2 rounded-xl p-8 cursor-pointer transition-all duration-300 hover:shadow-elevation-2 ${
              selectedGender === option?.id
                ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
            }`}
            onClick={() => onGenderSelect(option?.id)}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                selectedGender === option?.id
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                <Icon name={option?.icon} size={32} />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">{option?.label}</h3>
                <p className="text-sm text-text-secondary">{option?.description}</p>
              </div>

              {selectedGender === option?.id && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={16} color="white" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-surface rounded-lg border">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} color="var(--color-accent)" className="mt-0.5" />
          <div className="text-sm">
            <div className="font-medium text-text-primary mb-1">Privacy Notice</div>
            <p className="text-text-secondary">
              Gender selection is used only to personalize outfit recommendations. 
              This information is not stored permanently and is only used during your session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenderSelection;