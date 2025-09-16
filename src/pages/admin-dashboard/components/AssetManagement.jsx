import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AssetManagement = () => {
  const [selectedTab, setSelectedTab] = useState('outfits');
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');

  // Mock data for outfits
  const outfits = [
    {
      id: 1,
      name: 'Professional Suit',
      category: 'Professional',
      gender: 'Male',
      trending: true,
      uploadDate: '2025-01-10',
      url: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      name: 'Business Blazer',
      category: 'Business Casual',
      gender: 'Female',
      trending: false,
      uploadDate: '2025-01-08',
      url: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      name: 'Casual Shirt',
      category: 'Casual',
      gender: 'Male',
      trending: true,
      uploadDate: '2025-01-05',
      url: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 4,
      name: 'Summer Dress',
      category: 'Seasonal',
      gender: 'Female',
      trending: false,
      uploadDate: '2025-01-03',
      url: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  // Mock data for backgrounds
  const backgrounds = [
    {
      id: 1,
      name: 'Office Interior',
      category: 'Professional',
      trending: true,
      uploadDate: '2025-01-12',
      url: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      name: 'Modern Studio',
      category: 'Professional',
      trending: false,
      uploadDate: '2025-01-09',
      url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      name: 'City Skyline',
      category: 'Aesthetic',
      trending: true,
      uploadDate: '2025-01-07',
      url: 'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 4,
      name: 'Nature Park',
      category: 'Casual',
      trending: false,
      uploadDate: '2025-01-04',
      url: 'https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'Trending', label: 'Trending' },
    { value: 'Professional', label: 'Professional' },
    { value: 'Business Casual', label: 'Business Casual' },
    { value: 'Casual', label: 'Casual' },
    { value: 'Seasonal', label: 'Seasonal' },
    { value: 'Aesthetic', label: 'Aesthetic' }
  ];

  const genderOptions = [
    { value: 'all', label: 'All Genders' },
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' }
  ];

  const currentAssets = selectedTab === 'outfits' ? outfits : backgrounds;

  const filteredAssets = currentAssets?.filter(asset => {
    const matchesSearch = asset?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || asset?.category === selectedCategory;
    const matchesGender = selectedTab === 'backgrounds' || selectedGender === 'all' || asset?.gender === selectedGender;
    return matchesSearch && matchesCategory && matchesGender;
  });

  const handleFileUpload = (event) => {
    const files = Array.from(event?.target?.files);
    if (files?.length > 0) {
      setUploadProgress(0);
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setUploadProgress(null), 1000);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleAssetSelect = (assetId) => {
    setSelectedAssets(prev => 
      prev?.includes(assetId) 
        ? prev?.filter(id => id !== assetId)
        : [...prev, assetId]
    );
  };

  const handleSelectAll = () => {
    if (selectedAssets?.length === filteredAssets?.length) {
      setSelectedAssets([]);
    } else {
      setSelectedAssets(filteredAssets?.map(asset => asset?.id));
    }
  };

  const handleBulkDelete = () => {
    console.log('Bulk delete:', selectedAssets);
    setSelectedAssets([]);
  };

  const handleToggleTrending = (assetId) => {
    console.log('Toggle trending for asset:', assetId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Asset Management</h2>
          <p className="text-text-secondary">Manage outfits and backgrounds for headshot generation</p>
        </div>
        
        <div className="flex items-center gap-3">
          <input
            type="file"
            id="asset-upload"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            variant="outline"
            iconName="Upload"
            iconPosition="left"
            onClick={() => document.getElementById('asset-upload')?.click()}
          >
            Upload Assets
          </Button>
          {selectedAssets?.length > 0 && (
            <Button
              variant="destructive"
              iconName="Trash2"
              iconPosition="left"
              onClick={handleBulkDelete}
            >
              Delete ({selectedAssets?.length})
            </Button>
          )}
        </div>
      </div>
      {/* Upload Progress */}
      {uploadProgress !== null && (
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">Uploading assets...</span>
            <span className="text-sm text-text-secondary">{uploadProgress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}
      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          <button
            onClick={() => setSelectedTab('outfits')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              selectedTab === 'outfits' ?'border-accent text-accent' :'border-transparent text-text-secondary hover:text-text-primary hover:border-muted-foreground'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Icon name="Shirt" size={16} />
              <span>Outfits ({outfits?.length})</span>
            </div>
          </button>
          <button
            onClick={() => setSelectedTab('backgrounds')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              selectedTab === 'backgrounds' ?'border-accent text-accent' :'border-transparent text-text-secondary hover:text-text-primary hover:border-muted-foreground'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Icon name="Image" size={16} />
              <span>Backgrounds ({backgrounds?.length})</span>
            </div>
          </button>
        </nav>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder={`Search ${selectedTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
          />
        </div>
        <div className="flex gap-3">
          <Select
            options={categoryOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            placeholder="Category"
            className="w-40"
          />
          {selectedTab === 'outfits' && (
            <Select
              options={genderOptions}
              value={selectedGender}
              onChange={setSelectedGender}
              placeholder="Gender"
              className="w-32"
            />
          )}
        </div>
      </div>
      {/* Bulk Actions */}
      {filteredAssets?.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <Checkbox
              checked={selectedAssets?.length === filteredAssets?.length}
              onChange={handleSelectAll}
              label={`Select all (${filteredAssets?.length})`}
            />
          </div>
          <div className="text-sm text-text-secondary">
            {selectedAssets?.length} of {filteredAssets?.length} selected
          </div>
        </div>
      )}
      {/* Assets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAssets?.map((asset) => (
          <div key={asset?.id} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-all">
            <div className="relative">
              <div className="aspect-square overflow-hidden">
                <Image
                  src={asset?.url}
                  alt={asset?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlay Controls */}
              <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                <div className="flex items-center space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    iconName="Eye"
                    onClick={() => console.log('Preview asset:', asset?.id)}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    iconName="Edit"
                    onClick={() => console.log('Edit asset:', asset?.id)}
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    iconName="Trash2"
                    onClick={() => console.log('Delete asset:', asset?.id)}
                  />
                </div>
              </div>

              {/* Selection Checkbox */}
              <div className="absolute top-2 left-2">
                <Checkbox
                  checked={selectedAssets?.includes(asset?.id)}
                  onChange={() => handleAssetSelect(asset?.id)}
                />
              </div>

              {/* Trending Badge */}
              {asset?.trending && (
                <div className="absolute top-2 right-2">
                  <div className="bg-warning text-warning-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                    <Icon name="TrendingUp" size={12} />
                    <span>Trending</span>
                  </div>
                </div>
              )}
            </div>

            {/* Asset Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-text-primary truncate">{asset?.name}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName={asset?.trending ? "Star" : "StarOff"}
                  onClick={() => handleToggleTrending(asset?.id)}
                  className={asset?.trending ? "text-warning" : "text-text-secondary"}
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Category:</span>
                  <span className="text-text-primary font-medium">{asset?.category}</span>
                </div>
                
                {selectedTab === 'outfits' && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Gender:</span>
                    <span className="text-text-primary font-medium">{asset?.gender}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Uploaded:</span>
                  <span className="text-text-primary">{new Date(asset.uploadDate)?.toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {filteredAssets?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="ImageOff" size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No assets found</h3>
          <p className="text-text-secondary mb-4">
            {searchTerm || selectedCategory !== 'all' || selectedGender !== 'all' ?'Try adjusting your filters or search terms'
              : `No ${selectedTab} have been uploaded yet`
            }
          </p>
          <Button
            variant="outline"
            iconName="Upload"
            iconPosition="left"
            onClick={() => document.getElementById('asset-upload')?.click()}
          >
            Upload {selectedTab === 'outfits' ? 'Outfits' : 'Backgrounds'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default AssetManagement;