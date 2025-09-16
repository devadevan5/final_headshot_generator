import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [subscriptionFilter, setSubscriptionFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [creditAdjustment, setCreditAdjustment] = useState('');

  // Mock user data
  const users = [
    {
      id: 1,
      email: 'john.doe@example.com',
      name: 'John Doe',
      credits: 15,
      subscription: 'Pro',
      status: 'Active',
      joinDate: '2024-12-15',
      lastActive: '2025-01-14',
      totalGenerated: 45,
      subscriptionExpiry: '2025-02-15'
    },
    {
      id: 2,
      email: 'sarah.wilson@company.com',
      name: 'Sarah Wilson',
      credits: 3,
      subscription: 'Starter',
      status: 'Active',
      joinDate: '2025-01-05',
      lastActive: '2025-01-13',
      totalGenerated: 12,
      subscriptionExpiry: '2025-02-05'
    },
    {
      id: 3,
      email: 'mike.johnson@startup.io',
      name: 'Mike Johnson',
      credits: 85,
      subscription: 'Premium',
      status: 'Active',
      joinDate: '2024-11-20',
      lastActive: '2025-01-15',
      totalGenerated: 128,
      subscriptionExpiry: '2025-02-20'
    },
    {
      id: 4,
      email: 'emma.brown@freelance.com',
      name: 'Emma Brown',
      credits: 0,
      subscription: 'Free',
      status: 'Suspended',
      joinDate: '2024-10-10',
      lastActive: '2024-12-20',
      totalGenerated: 8,
      subscriptionExpiry: null
    },
    {
      id: 5,
      email: 'alex.garcia@tech.com',
      name: 'Alex Garcia',
      credits: 25,
      subscription: 'Pro',
      status: 'Banned',
      joinDate: '2024-09-15',
      lastActive: '2024-11-30',
      totalGenerated: 67,
      subscriptionExpiry: null
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'Active', label: 'Active' },
    { value: 'Suspended', label: 'Suspended' },
    { value: 'Banned', label: 'Banned' }
  ];

  const subscriptionOptions = [
    { value: 'all', label: 'All Subscriptions' },
    { value: 'Free', label: 'Free' },
    { value: 'Starter', label: 'Starter' },
    { value: 'Pro', label: 'Pro' },
    { value: 'Premium', label: 'Premium' }
  ];

  const filteredUsers = users?.filter(user => {
    const matchesSearch = user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user?.status === statusFilter;
    const matchesSubscription = subscriptionFilter === 'all' || user?.subscription === subscriptionFilter;
    return matchesSearch && matchesStatus && matchesSubscription;
  });

  const handleUserSelect = (userId) => {
    setSelectedUsers(prev => 
      prev?.includes(userId) 
        ? prev?.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers?.length === filteredUsers?.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers?.map(user => user?.id));
    }
  };

  const handleStatusChange = (userId, newStatus) => {
    console.log('Change status for user:', userId, 'to:', newStatus);
  };

  const handleCreditAdjustment = (userId) => {
    if (creditAdjustment && editingUser === userId) {
      console.log('Adjust credits for user:', userId, 'by:', creditAdjustment);
      setEditingUser(null);
      setCreditAdjustment('');
    }
  };

  const handleBulkAction = (action) => {
    console.log('Bulk action:', action, 'for users:', selectedUsers);
    setSelectedUsers([]);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      Active: { color: 'bg-success text-success-foreground', icon: 'CheckCircle' },
      Suspended: { color: 'bg-warning text-warning-foreground', icon: 'AlertCircle' },
      Banned: { color: 'bg-destructive text-destructive-foreground', icon: 'XCircle' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.Active;
    
    return (
      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{status}</span>
      </div>
    );
  };

  const getSubscriptionBadge = (subscription) => {
    const subscriptionConfig = {
      Free: { color: 'bg-muted text-muted-foreground' },
      Starter: { color: 'bg-accent text-accent-foreground' },
      Pro: { color: 'bg-secondary text-secondary-foreground' },
      Premium: { color: 'bg-primary text-primary-foreground' }
    };
    
    const config = subscriptionConfig?.[subscription] || subscriptionConfig?.Free;
    
    return (
      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {subscription}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">User Management</h2>
          <p className="text-text-secondary">Manage user accounts, credits, and subscriptions</p>
        </div>
        
        <div className="flex items-center gap-3">
          {selectedUsers?.length > 0 && (
            <>
              <Button
                variant="outline"
                iconName="UserCheck"
                iconPosition="left"
                onClick={() => handleBulkAction('activate')}
              >
                Activate ({selectedUsers?.length})
              </Button>
              <Button
                variant="destructive"
                iconName="UserX"
                iconPosition="left"
                onClick={() => handleBulkAction('suspend')}
              >
                Suspend ({selectedUsers?.length})
              </Button>
            </>
          )}
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search users by email or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
          />
        </div>
        <div className="flex gap-3">
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            placeholder="Status"
            className="w-40"
          />
          <Select
            options={subscriptionOptions}
            value={subscriptionFilter}
            onChange={setSubscriptionFilter}
            placeholder="Subscription"
            className="w-40"
          />
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{users?.filter(u => u?.status === 'Active')?.length}</p>
              <p className="text-sm text-text-secondary">Active Users</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="UserX" size={20} color="var(--color-warning)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{users?.filter(u => u?.status === 'Suspended')?.length}</p>
              <p className="text-sm text-text-secondary">Suspended</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="CreditCard" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{users?.filter(u => u?.subscription !== 'Free')?.length}</p>
              <p className="text-sm text-text-secondary">Paid Users</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Coins" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{users?.reduce((sum, u) => sum + u?.credits, 0)}</p>
              <p className="text-sm text-text-secondary">Total Credits</p>
            </div>
          </div>
        </div>
      </div>
      {/* Users Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={selectedUsers?.length === filteredUsers?.length && filteredUsers?.length > 0}
              onChange={handleSelectAll}
              className="rounded border-border"
            />
            <span className="text-sm font-medium text-text-primary">
              {selectedUsers?.length > 0 ? `${selectedUsers?.length} selected` : `${filteredUsers?.length} users`}
            </span>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">User</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Credits</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Subscription</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Status</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Last Active</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers?.map((user) => (
                <tr key={user?.id} className="border-t border-border hover:bg-surface/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={selectedUsers?.includes(user?.id)}
                        onChange={() => handleUserSelect(user?.id)}
                        className="rounded border-border"
                      />
                      <div>
                        <p className="font-medium text-text-primary">{user?.name}</p>
                        <p className="text-sm text-text-secondary">{user?.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-medium text-text-primary">{user?.credits}</span>
                      {editingUser === user?.id ? (
                        <div className="flex items-center space-x-2">
                          <Input
                            type="number"
                            placeholder="±amount"
                            value={creditAdjustment}
                            onChange={(e) => setCreditAdjustment(e?.target?.value)}
                            className="w-20"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Check"
                            onClick={() => handleCreditAdjustment(user?.id)}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="X"
                            onClick={() => {
                              setEditingUser(null);
                              setCreditAdjustment('');
                            }}
                          />
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Edit"
                          onClick={() => setEditingUser(user?.id)}
                        />
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {getSubscriptionBadge(user?.subscription)}
                  </td>
                  <td className="py-4 px-4">
                    {getStatusBadge(user?.status)}
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-text-secondary">
                      {new Date(user.lastActive)?.toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => console.log('View user:', user?.id)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName={user?.status === 'Active' ? 'UserX' : 'UserCheck'}
                        onClick={() => handleStatusChange(user?.id, user?.status === 'Active' ? 'Suspended' : 'Active')}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden">
          {filteredUsers?.map((user) => (
            <div key={user?.id} className="p-4 border-b border-border last:border-b-0">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={selectedUsers?.includes(user?.id)}
                    onChange={() => handleUserSelect(user?.id)}
                    className="rounded border-border"
                  />
                  <div>
                    <p className="font-medium text-text-primary">{user?.name}</p>
                    <p className="text-sm text-text-secondary">{user?.email}</p>
                  </div>
                </div>
                {getStatusBadge(user?.status)}
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-xs text-text-secondary">Credits</p>
                  <p className="font-mono font-medium text-text-primary">{user?.credits}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Subscription</p>
                  {getSubscriptionBadge(user?.subscription)}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">
                  Last active: {new Date(user.lastActive)?.toLocaleDateString()}
                </span>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    onClick={() => console.log('View user:', user?.id)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Edit"
                    onClick={() => setEditingUser(user?.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Empty State */}
      {filteredUsers?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No users found</h3>
          <p className="text-text-secondary">
            {searchTerm || statusFilter !== 'all' || subscriptionFilter !== 'all' ?'Try adjusting your filters or search terms' :'No users have registered yet'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default UserManagement;