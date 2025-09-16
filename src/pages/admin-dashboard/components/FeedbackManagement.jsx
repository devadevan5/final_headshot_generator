import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FeedbackManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30');
  const [selectedFeedback, setSelectedFeedback] = useState([]);
  const [expandedFeedback, setExpandedFeedback] = useState(null);

  // Mock feedback data
  const feedbacks = [
    {
      id: 1,
      userEmail: 'john.doe@example.com',
      userName: 'John Doe',
      rating: 5,
      comment: `The headshot quality is absolutely amazing! I was skeptical about AI-generated photos, but this exceeded all my expectations. The professional look is perfect for my LinkedIn profile, and I've already received compliments from colleagues. The interface is intuitive and the whole process was seamless.`,date: '2025-01-15T14:30:00Z',headshotUrl: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300',
      responded: false,
      helpful: true
    },
    {
      id: 2,
      userEmail: 'sarah.wilson@company.com',userName: 'Sarah Wilson',
      rating: 4,
      comment: `Great service overall! The headshots look professional and the variety of backgrounds is impressive. Only minor issue was the processing time took a bit longer than expected, but the quality makes up for it. Would definitely recommend to others.`,
      date: '2025-01-14T11:20:00Z',headshotUrl: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=300',
      responded: true,
      helpful: true
    },
    {
      id: 3,
      userEmail: 'mike.johnson@startup.io',userName: 'Mike Johnson',rating: 2,comment: `The concept is good but execution needs work. The face detection didn't work properly with my photo and I had to try multiple times. The final result was okay but not as professional as I hoped. Customer support was helpful though.`,
      date: '2025-01-13T16:45:00Z',
      headshotUrl: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300',
      responded: false,
      helpful: false
    },
    {
      id: 4,
      userEmail: 'emma.brown@freelance.com',
      userName: 'Emma Brown',
      rating: 5,
      comment: `Absolutely love this service! As a freelancer, having professional headshots is crucial and this platform delivers exactly what I need. The outfit selection is diverse and the backgrounds look realistic. Worth every penny!`,
      date: '2025-01-12T09:15:00Z',
      headshotUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=300',
      responded: true,
      helpful: true
    },
    {
      id: 5,
      userEmail: 'alex.garcia@tech.com',
      userName: 'Alex Garcia',
      rating: 1,
      comment: `Very disappointed with the service. The AI completely messed up my facial features and the result looked nothing like me. Wasted my credits and time. The refund process was also complicated. Not recommended.`,
      date: '2025-01-11T13:30:00Z',
      headshotUrl: null,
      responded: false,
      helpful: false
    },
    {
      id: 6,
      userEmail: 'lisa.chen@design.com',
      userName: 'Lisa Chen',
      rating: 4,
      comment: `Good quality headshots with nice variety of styles. The professional backgrounds work well for business use. Would love to see more casual outfit options in the future. Overall satisfied with the service.`,
      date: '2025-01-10T10:45:00Z',
      headshotUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
      responded: true,
      helpful: true
    }
  ];

  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4 Stars' },
    { value: '3', label: '3 Stars' },
    { value: '2', label: '2 Stars' },
    { value: '1', label: '1 Star' }
  ];

  const dateRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
    { value: 'all', label: 'All time' }
  ];

  const filteredFeedbacks = feedbacks?.filter(feedback => {
    const matchesSearch = feedback?.userEmail?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         feedback?.userName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         feedback?.comment?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesRating = ratingFilter === 'all' || feedback?.rating?.toString() === ratingFilter;
    
    // Date filtering
    if (dateRange !== 'all') {
      const feedbackDate = new Date(feedback.date);
      const daysAgo = new Date();
      daysAgo?.setDate(daysAgo?.getDate() - parseInt(dateRange));
      if (feedbackDate < daysAgo) return false;
    }
    
    return matchesSearch && matchesRating;
  });

  const handleFeedbackSelect = (feedbackId) => {
    setSelectedFeedback(prev => 
      prev?.includes(feedbackId) 
        ? prev?.filter(id => id !== feedbackId)
        : [...prev, feedbackId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFeedback?.length === filteredFeedbacks?.length) {
      setSelectedFeedback([]);
    } else {
      setSelectedFeedback(filteredFeedbacks?.map(feedback => feedback?.id));
    }
  };

  const handleMarkAsResponded = (feedbackId) => {
    console.log('Mark as responded:', feedbackId);
  };

  const handleBulkAction = (action) => {
    console.log('Bulk action:', action, 'for feedback:', selectedFeedback);
    setSelectedFeedback([]);
  };

  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? 'text-warning fill-current' : 'text-muted-foreground'}
      />
    ));
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-success';
    if (rating >= 3) return 'text-warning';
    return 'text-destructive';
  };

  const getSentimentBadge = (helpful) => {
    return helpful ? (
      <div className="inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
        <Icon name="ThumbsUp" size={12} />
        <span>Positive</span>
      </div>
    ) : (
      <div className="inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
        <Icon name="ThumbsDown" size={12} />
        <span>Negative</span>
      </div>
    );
  };

  // Calculate stats
  const averageRating = feedbacks?.reduce((sum, f) => sum + f?.rating, 0) / feedbacks?.length;
  const positiveCount = feedbacks?.filter(f => f?.rating >= 4)?.length;
  const negativeCount = feedbacks?.filter(f => f?.rating <= 2)?.length;
  const respondedCount = feedbacks?.filter(f => f?.responded)?.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Feedback Management</h2>
          <p className="text-text-secondary">Monitor user feedback and manage responses</p>
        </div>
        
        <div className="flex items-center gap-3">
          {selectedFeedback?.length > 0 && (
            <>
              <Button
                variant="outline"
                iconName="MessageSquare"
                iconPosition="left"
                onClick={() => handleBulkAction('respond')}
              >
                Respond ({selectedFeedback?.length})
              </Button>
              <Button
                variant="destructive"
                iconName="Archive"
                iconPosition="left"
                onClick={() => handleBulkAction('archive')}
              >
                Archive ({selectedFeedback?.length})
              </Button>
            </>
          )}
        </div>
      </div>
      {/* Feedback Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Star" size={20} color="var(--color-warning)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{averageRating?.toFixed(1)}</p>
              <p className="text-sm text-text-secondary">Average Rating</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="ThumbsUp" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{positiveCount}</p>
              <p className="text-sm text-text-secondary">Positive (4-5★)</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
              <Icon name="ThumbsDown" size={20} color="var(--color-destructive)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{negativeCount}</p>
              <p className="text-sm text-text-secondary">Negative (1-2★)</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="MessageSquare" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{respondedCount}</p>
              <p className="text-sm text-text-secondary">Responded</p>
            </div>
          </div>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search feedback by user, email, or comment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
          />
        </div>
        <div className="flex gap-3">
          <Select
            options={ratingOptions}
            value={ratingFilter}
            onChange={setRatingFilter}
            placeholder="Rating"
            className="w-40"
          />
          <Select
            options={dateRangeOptions}
            value={dateRange}
            onChange={setDateRange}
            placeholder="Date Range"
            className="w-40"
          />
        </div>
      </div>
      {/* Feedback List */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {/* List Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={selectedFeedback?.length === filteredFeedbacks?.length && filteredFeedbacks?.length > 0}
              onChange={handleSelectAll}
              className="rounded border-border"
            />
            <span className="text-sm font-medium text-text-primary">
              {selectedFeedback?.length > 0 ? `${selectedFeedback?.length} selected` : `${filteredFeedbacks?.length} feedback entries`}
            </span>
          </div>
        </div>

        {/* Feedback Items */}
        <div className="divide-y divide-border">
          {filteredFeedbacks?.map((feedback) => (
            <div key={feedback?.id} className="p-4 hover:bg-surface/50">
              <div className="flex items-start space-x-4">
                <input
                  type="checkbox"
                  checked={selectedFeedback?.includes(feedback?.id)}
                  onChange={() => handleFeedbackSelect(feedback?.id)}
                  className="rounded border-border mt-1"
                />
                
                {/* Headshot Preview */}
                {feedback?.headshotUrl && (
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={feedback?.headshotUrl}
                      alt="Generated headshot"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-text-primary">{feedback?.userName}</h3>
                        {getSentimentBadge(feedback?.helpful)}
                        {feedback?.responded && (
                          <div className="inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
                            <Icon name="MessageSquare" size={12} />
                            <span>Responded</span>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-text-secondary">{feedback?.userEmail}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {getRatingStars(feedback?.rating)}
                      </div>
                      <span className={`text-sm font-medium ${getRatingColor(feedback?.rating)}`}>
                        {feedback?.rating}/5
                      </span>
                    </div>
                  </div>
                  
                  {/* Comment */}
                  <div className="mb-3">
                    <p className={`text-text-primary ${
                      expandedFeedback === feedback?.id || feedback?.comment?.length <= 200 
                        ? '' :'line-clamp-3'
                    }`}>
                      {feedback?.comment}
                    </p>
                    {feedback?.comment?.length > 200 && (
                      <button
                        onClick={() => setExpandedFeedback(
                          expandedFeedback === feedback?.id ? null : feedback?.id
                        )}
                        className="text-accent text-sm hover:underline mt-1"
                      >
                        {expandedFeedback === feedback?.id ? 'Show less' : 'Show more'}
                      </button>
                    )}
                  </div>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      {new Date(feedback.date)?.toLocaleDateString()} at {new Date(feedback.date)?.toLocaleTimeString()}
                    </span>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => console.log('View details:', feedback?.id)}
                      />
                      {!feedback?.responded && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="MessageSquare"
                          onClick={() => handleMarkAsResponded(feedback?.id)}
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Archive"
                        onClick={() => console.log('Archive feedback:', feedback?.id)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Empty State */}
      {filteredFeedbacks?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="MessageSquare" size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No feedback found</h3>
          <p className="text-text-secondary">
            {searchTerm || ratingFilter !== 'all' || dateRange !== 'all' ?'Try adjusting your filters or search terms' :'No feedback has been submitted yet'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default FeedbackManagement;