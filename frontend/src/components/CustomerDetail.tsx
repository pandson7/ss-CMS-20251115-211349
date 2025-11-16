import React, { useState } from 'react';
import { Customer, apiService } from '../services/api';

interface CustomerDetailProps {
  customer: Customer;
  onEdit: () => void;
  onDelete: () => void;
  onBack: () => void;
}

const CustomerDetail: React.FC<CustomerDetailProps> = ({ customer, onEdit, onDelete, onBack }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setError(null);
      await apiService.deleteCustomer(customer.customerId);
      onDelete();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete customer');
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const fieldStyle = {
    marginBottom: '15px',
    padding: '10px',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px'
  };

  const labelStyle = {
    fontWeight: 'bold' as const,
    color: '#495057',
    display: 'block',
    marginBottom: '5px'
  };

  const valueStyle = {
    color: '#212529'
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Customer Details</h2>
        <button
          onClick={onBack}
          style={{
            padding: '8px 16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← Back to List
        </button>
      </div>

      {error && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#f8d7da', 
          color: '#721c24', 
          border: '1px solid #f5c6cb',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}

      <div style={fieldStyle}>
        <span style={labelStyle}>Customer ID:</span>
        <span style={valueStyle}>{customer.customerId}</span>
      </div>

      <div style={fieldStyle}>
        <span style={labelStyle}>Name:</span>
        <span style={valueStyle}>{customer.name}</span>
      </div>

      <div style={fieldStyle}>
        <span style={labelStyle}>Email:</span>
        <span style={valueStyle}>{customer.email}</span>
      </div>

      <div style={fieldStyle}>
        <span style={labelStyle}>Phone:</span>
        <span style={valueStyle}>{customer.phone}</span>
      </div>

      <div style={fieldStyle}>
        <span style={labelStyle}>Address:</span>
        <div style={valueStyle}>
          <div>{customer.address.street}</div>
          <div>{customer.address.city}, {customer.address.state} {customer.address.zipCode}</div>
        </div>
      </div>

      <div style={fieldStyle}>
        <span style={labelStyle}>Registration Date:</span>
        <span style={valueStyle}>
          {new Date(customer.registrationDate).toLocaleString()}
        </span>
      </div>

      <div style={fieldStyle}>
        <span style={labelStyle}>Last Modified:</span>
        <span style={valueStyle}>
          {new Date(customer.lastModified).toLocaleString()}
        </span>
      </div>

      <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
        <button
          onClick={onEdit}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Edit Customer
        </button>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Delete Customer
        </button>
      </div>

      {showDeleteConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            maxWidth: '400px',
            width: '90%'
          }}>
            <h3 style={{ marginTop: 0 }}>Confirm Delete</h3>
            <p>Are you sure you want to delete this customer? This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: deleting ? 'not-allowed' : 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                style={{
                  padding: '8px 16px',
                  backgroundColor: deleting ? '#6c757d' : '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: deleting ? 'not-allowed' : 'pointer'
                }}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetail;
