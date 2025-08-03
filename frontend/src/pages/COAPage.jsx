
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function COAPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newAccount, setNewAccount] = useState({
    name: '',
    code: '',
    type: 'Asset',
    balance: 0
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/accounts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAccounts(response.data || []);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/accounts', newAccount, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setNewAccount({ name: '', code: '', type: 'Asset', balance: 0 });
      setShowForm(false);
      fetchAccounts();
    } catch (error) {
      console.error('Error creating account:', error);
      alert('Error creating account: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem' }}>Loading Chart of Accounts...</div>;
  }

  return (
    <div style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Chart of Accounts</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {showForm ? 'Cancel' : 'Add Account'}
        </button>
      </div>

      {showForm && (
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <h3>Add New Account</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Account Name:</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => setNewAccount({...newAccount, name: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                  required
                />
              </div>
              <div>
                <label>Account Code:</label>
                <input
                  type="text"
                  value={newAccount.code}
                  onChange={(e) => setNewAccount({...newAccount, code: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                  required
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Type:</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => setNewAccount({...newAccount, type: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                >
                  <option value="Asset">Asset</option>
                  <option value="Liability">Liability</option>
                  <option value="Equity">Equity</option>
                  <option value="Revenue">Revenue</option>
                  <option value="Expense">Expense</option>
                </select>
              </div>
              <div>
                <label>Initial Balance:</label>
                <input
                  type="number"
                  value={newAccount.balance}
                  onChange={(e) => setNewAccount({...newAccount, balance: parseFloat(e.target.value) || 0})}
                  style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                />
              </div>
            </div>
            <button
              type="submit"
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#2e7d32',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Create Account
            </button>
          </form>
        </div>
      )}

      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Code</th>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Type</th>
              <th style={{ padding: '1rem', textAlign: 'right', borderBottom: '1px solid #ddd' }}>Balance</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account, index) => (
              <tr key={account._id || index} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem' }}>{account.code}</td>
                <td style={{ padding: '1rem' }}>{account.name}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    backgroundColor: account.type === 'Asset' ? '#e3f2fd' : 
                                   account.type === 'Liability' ? '#ffebee' :
                                   account.type === 'Equity' ? '#f3e5f5' :
                                   account.type === 'Revenue' ? '#e8f5e8' : '#fff3e0',
                    color: account.type === 'Asset' ? '#1976d2' :
                          account.type === 'Liability' ? '#d32f2f' :
                          account.type === 'Equity' ? '#7b1fa2' :
                          account.type === 'Revenue' ? '#2e7d32' : '#f57c00'
                  }}>
                    {account.type}
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right', fontFamily: 'monospace' }}>
                  ${account.balance?.toLocaleString() || '0.00'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {accounts.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            No accounts found. Create your first account above.
          </div>
        )}
      </div>
    </div>
  );
}
