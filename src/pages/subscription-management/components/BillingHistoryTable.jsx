import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BillingHistoryTable = ({ billingHistory }) => {
  const [expandedRow, setExpandedRow] = useState(null);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'failed': return 'text-error bg-error/10';
      default: return 'text-text-secondary bg-surface';
    }
  };

  const handleDownloadReceipt = (transactionId) => {
    console.log('Downloading receipt for:', transactionId);
    // Mock download functionality
  };

  const toggleRowExpansion = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">Billing History</h3>
            <p className="text-text-secondary">View your payment history and download receipts</p>
          </div>
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export All
          </Button>
        </div>
      </div>
      {/* Desktop View - Table Layout */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-surface/50">
            <tr>
              <th className="text-left p-4 font-medium text-text-secondary">Date</th>
              <th className="text-left p-4 font-medium text-text-secondary">Description</th>
              <th className="text-left p-4 font-medium text-text-secondary">Amount</th>
              <th className="text-left p-4 font-medium text-text-secondary">Status</th>
              <th className="text-left p-4 font-medium text-text-secondary">Payment Method</th>
              <th className="text-right p-4 font-medium text-text-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {billingHistory?.map((transaction, index) => (
              <tr key={transaction?.id} className={index % 2 === 0 ? 'bg-surface/25' : ''}>
                <td className="p-4 text-text-primary font-medium">{transaction?.date}</td>
                <td className="p-4">
                  <div>
                    <div className="font-medium text-text-primary">{transaction?.description}</div>
                    <div className="text-sm text-text-secondary">Invoice #{transaction?.invoiceNumber}</div>
                  </div>
                </td>
                <td className="p-4 font-semibold text-text-primary">${transaction?.amount}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction?.status)}`}>
                    {transaction?.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="CreditCard" size={16} color="var(--color-text-secondary)" />
                    <span className="text-text-secondary">•••• {transaction?.paymentMethod?.last4}</span>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      onClick={() => handleDownloadReceipt(transaction?.id)}
                    >
                      Receipt
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="ExternalLink"
                    >
                      View
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile View - Card Layout */}
      <div className="block md:hidden">
        {billingHistory?.map((transaction) => (
          <div key={transaction?.id} className="border-b border-border last:border-b-0">
            <div 
              className="p-4 cursor-pointer hover:bg-surface/50 transition-micro"
              onClick={() => toggleRowExpansion(transaction?.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-text-primary">{transaction?.description}</div>
                <Icon 
                  name={expandedRow === transaction?.id ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                  color="var(--color-text-secondary)" 
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-text-secondary">{transaction?.date}</div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-text-primary">${transaction?.amount}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction?.status)}`}>
                    {transaction?.status}
                  </span>
                </div>
              </div>
            </div>
            
            {expandedRow === transaction?.id && (
              <div className="px-4 pb-4 bg-surface/25">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Invoice Number</span>
                    <span className="text-sm font-medium text-text-primary">#{transaction?.invoiceNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Payment Method</span>
                    <div className="flex items-center space-x-2">
                      <Icon name="CreditCard" size={14} color="var(--color-text-secondary)" />
                      <span className="text-sm text-text-primary">•••• {transaction?.paymentMethod?.last4}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Download"
                      iconPosition="left"
                      onClick={() => handleDownloadReceipt(transaction?.id)}
                      className="flex-1"
                    >
                      Receipt
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="left"
                      className="flex-1"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {billingHistory?.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="Receipt" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4 opacity-50" />
          <h4 className="text-lg font-medium text-text-primary mb-2">No billing history</h4>
          <p className="text-text-secondary">Your payment history will appear here once you make your first purchase.</p>
        </div>
      )}
    </div>
  );
};

export default BillingHistoryTable;