import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentMonitoring = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30');
  const [selectedTransactions, setSelectedTransactions] = useState([]);

  // Mock transaction data
  const transactions = [
    {
      id: 'txn_1234567890',
      customerEmail: 'john.doe@example.com',
      customerName: 'John Doe',
      amount: 19.99,
      currency: 'USD',
      status: 'Succeeded',
      subscription: 'Pro',
      credits: 60,
      date: '2025-01-15T10:30:00Z',
      stripeId: 'pi_1234567890',
      refunded: false,
      refundAmount: 0
    },
    {
      id: 'txn_1234567891',
      customerEmail: 'sarah.wilson@company.com',
      customerName: 'Sarah Wilson',
      amount: 9.99,
      currency: 'USD',
      status: 'Succeeded',
      subscription: 'Starter',
      credits: 20,
      date: '2025-01-14T15:45:00Z',
      stripeId: 'pi_1234567891',
      refunded: false,
      refundAmount: 0
    },
    {
      id: 'txn_1234567892',
      customerEmail: 'mike.johnson@startup.io',
      customerName: 'Mike Johnson',
      amount: 29.99,
      currency: 'USD',
      status: 'Failed',
      subscription: 'Premium',
      credits: 0,
      date: '2025-01-13T09:15:00Z',
      stripeId: 'pi_1234567892',
      refunded: false,
      refundAmount: 0
    },
    {
      id: 'txn_1234567893',
      customerEmail: 'emma.brown@freelance.com',
      customerName: 'Emma Brown',
      amount: 19.99,
      currency: 'USD',
      status: 'Refunded',
      subscription: 'Pro',
      credits: 0,
      date: '2025-01-12T14:20:00Z',
      stripeId: 'pi_1234567893',
      refunded: true,
      refundAmount: 19.99
    },
    {
      id: 'txn_1234567894',
      customerEmail: 'alex.garcia@tech.com',
      customerName: 'Alex Garcia',
      amount: 9.99,
      currency: 'USD',
      status: 'Pending',
      subscription: 'Starter',
      credits: 0,
      date: '2025-01-11T11:30:00Z',
      stripeId: 'pi_1234567894',
      refunded: false,
      refundAmount: 0
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'Succeeded', label: 'Succeeded' },
    { value: 'Failed', label: 'Failed' },
    { value: 'Pending', label: 'Pending' },
    { value: 'Refunded', label: 'Refunded' }
  ];

  const dateRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
    { value: 'all', label: 'All time' }
  ];

  const filteredTransactions = transactions?.filter(transaction => {
    const matchesSearch = transaction?.customerEmail?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         transaction?.customerName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         transaction?.id?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || transaction?.status === statusFilter;
    
    // Date filtering
    if (dateRange !== 'all') {
      const transactionDate = new Date(transaction.date);
      const daysAgo = new Date();
      daysAgo?.setDate(daysAgo?.getDate() - parseInt(dateRange));
      if (transactionDate < daysAgo) return false;
    }
    
    return matchesSearch && matchesStatus;
  });

  const handleTransactionSelect = (transactionId) => {
    setSelectedTransactions(prev => 
      prev?.includes(transactionId) 
        ? prev?.filter(id => id !== transactionId)
        : [...prev, transactionId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTransactions?.length === filteredTransactions?.length) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(filteredTransactions?.map(transaction => transaction?.id));
    }
  };

  const handleRefund = (transactionId) => {
    console.log('Process refund for transaction:', transactionId);
  };

  const handleExport = () => {
    console.log('Export transactions:', selectedTransactions?.length > 0 ? selectedTransactions : 'all');
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      Succeeded: { color: 'bg-success text-success-foreground', icon: 'CheckCircle' },
      Failed: { color: 'bg-destructive text-destructive-foreground', icon: 'XCircle' },
      Pending: { color: 'bg-warning text-warning-foreground', icon: 'Clock' },
      Refunded: { color: 'bg-muted text-muted-foreground', icon: 'RotateCcw' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.Pending;
    
    return (
      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{status}</span>
      </div>
    );
  };

  // Calculate stats
  const totalRevenue = transactions?.filter(t => t?.status === 'Succeeded')?.reduce((sum, t) => sum + t?.amount, 0);
  const totalRefunds = transactions?.filter(t => t?.refunded)?.reduce((sum, t) => sum + t?.refundAmount, 0);
  const successfulTransactions = transactions?.filter(t => t?.status === 'Succeeded')?.length;
  const failedTransactions = transactions?.filter(t => t?.status === 'Failed')?.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Payment Monitoring</h2>
          <p className="text-text-secondary">Monitor Stripe transactions and manage refunds</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            onClick={handleExport}
          >
            Export {selectedTransactions?.length > 0 ? `(${selectedTransactions?.length})` : 'All'}
          </Button>
        </div>
      </div>
      {/* Revenue Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="DollarSign" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">${totalRevenue?.toFixed(2)}</p>
              <p className="text-sm text-text-secondary">Total Revenue</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
              <Icon name="RotateCcw" size={20} color="var(--color-destructive)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">${totalRefunds?.toFixed(2)}</p>
              <p className="text-sm text-text-secondary">Total Refunds</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{successfulTransactions}</p>
              <p className="text-sm text-text-secondary">Successful</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
              <Icon name="XCircle" size={20} color="var(--color-destructive)" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text-primary">{failedTransactions}</p>
              <p className="text-sm text-text-secondary">Failed</p>
            </div>
          </div>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by email, name, or transaction ID..."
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
            options={dateRangeOptions}
            value={dateRange}
            onChange={setDateRange}
            placeholder="Date Range"
            className="w-40"
          />
        </div>
      </div>
      {/* Transactions Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={selectedTransactions?.length === filteredTransactions?.length && filteredTransactions?.length > 0}
              onChange={handleSelectAll}
              className="rounded border-border"
            />
            <span className="text-sm font-medium text-text-primary">
              {selectedTransactions?.length > 0 ? `${selectedTransactions?.length} selected` : `${filteredTransactions?.length} transactions`}
            </span>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Transaction</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Status</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Date</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions?.map((transaction) => (
                <tr key={transaction?.id} className="border-t border-border hover:bg-surface/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={selectedTransactions?.includes(transaction?.id)}
                        onChange={() => handleTransactionSelect(transaction?.id)}
                        className="rounded border-border"
                      />
                      <div>
                        <p className="font-mono text-sm text-text-primary">{transaction?.id}</p>
                        <p className="text-xs text-text-secondary">{transaction?.subscription} Plan</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-text-primary">{transaction?.customerName}</p>
                      <p className="text-sm text-text-secondary">{transaction?.customerEmail}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-semibold text-text-primary">${transaction?.amount}</p>
                      {transaction?.refunded && (
                        <p className="text-xs text-destructive">Refunded: ${transaction?.refundAmount}</p>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {getStatusBadge(transaction?.status)}
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-text-secondary">
                      {new Date(transaction.date)?.toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => console.log('View transaction:', transaction?.id)}
                      />
                      {transaction?.status === 'Succeeded' && !transaction?.refunded && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="RotateCcw"
                          onClick={() => handleRefund(transaction?.id)}
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="ExternalLink"
                        onClick={() => console.log('View in Stripe:', transaction?.stripeId)}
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
          {filteredTransactions?.map((transaction) => (
            <div key={transaction?.id} className="p-4 border-b border-border last:border-b-0">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={selectedTransactions?.includes(transaction?.id)}
                    onChange={() => handleTransactionSelect(transaction?.id)}
                    className="rounded border-border"
                  />
                  <div>
                    <p className="font-mono text-sm text-text-primary">{transaction?.id}</p>
                    <p className="text-xs text-text-secondary">{transaction?.subscription} Plan</p>
                  </div>
                </div>
                {getStatusBadge(transaction?.status)}
              </div>
              
              <div className="mb-3">
                <p className="font-medium text-text-primary">{transaction?.customerName}</p>
                <p className="text-sm text-text-secondary">{transaction?.customerEmail}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-xs text-text-secondary">Amount</p>
                  <p className="font-semibold text-text-primary">${transaction?.amount}</p>
                  {transaction?.refunded && (
                    <p className="text-xs text-destructive">Refunded: ${transaction?.refundAmount}</p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Date</p>
                  <p className="text-sm text-text-primary">{new Date(transaction.date)?.toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">
                  Credits: {transaction?.credits}
                </span>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    onClick={() => console.log('View transaction:', transaction?.id)}
                  />
                  {transaction?.status === 'Succeeded' && !transaction?.refunded && (
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="RotateCcw"
                      onClick={() => handleRefund(transaction?.id)}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Empty State */}
      {filteredTransactions?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="CreditCard" size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No transactions found</h3>
          <p className="text-text-secondary">
            {searchTerm || statusFilter !== 'all' || dateRange !== 'all' ?'Try adjusting your filters or search terms' :'No transactions have been processed yet'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default PaymentMonitoring;