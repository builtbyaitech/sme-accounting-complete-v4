
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [data, setData] = useState({
    accounts: [],
    journals: [],
    businesses: [],
    branches: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const [accountsRes, journalsRes, businessRes, branchRes] = await Promise.all([
        axios.get('http://localhost:5000/api/accounts', config),
        axios.get('http://localhost:5000/api/journals', config),
        axios.get('http://localhost:5000/api/business', config),
        axios.get('http://localhost:5000/api/branch', config)
      ]);

      setData({
        accounts: accountsRes.data || [],
        journals: journalsRes.data || [],
        businesses: businessRes.data || [],
        branches: branchRes.data || []
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalBalance = () => {
    return data.accounts.reduce((sum, account) => sum + (account.balance || 0), 0);
  };

  const getAccountsByType = (type) => {
    return data.accounts.filter(account => account.type === type);
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1 style={{ marginBottom: '2rem', color: '#333' }}>Dashboard</h1>
      
      {/* Summary Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1976d2' }}>Total Accounts</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>{data.accounts.length}</p>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#2e7d32' }}>Total Balance</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>
            ${calculateTotalBalance().toLocaleString()}
          </p>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#ed6c02' }}>Journal Entries</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>{data.journals.length}</p>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#d32f2f' }}>Businesses</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>{data.businesses.length}</p>
        </div>
      </div>

      {/* Account Types Breakdown */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Account Types</h3>
          <div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Assets:</strong> {getAccountsByType('Asset').length} accounts
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Liabilities:</strong> {getAccountsByType('Liability').length} accounts
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Equity:</strong> {getAccountsByType('Equity').length} accounts
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Revenue:</strong> {getAccountsByType('Revenue').length} accounts
            </div>
            <div>
              <strong>Expenses:</strong> {getAccountsByType('Expense').length} accounts
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Recent Activity</h3>
          <div>
            {data.journals.slice(0, 5).map((journal, index) => (
              <div key={index} style={{
                padding: '0.5rem',
                borderBottom: '1px solid #eee',
                marginBottom: '0.5rem'
              }}>
                <div style={{ fontWeight: 'bold' }}>{journal.description}</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>
                  {new Date(journal.date).toLocaleDateString()}
                </div>
              </div>
            ))}
            {data.journals.length === 0 && (
              <p style={{ color: '#666', fontStyle: 'italic' }}>No journal entries yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
