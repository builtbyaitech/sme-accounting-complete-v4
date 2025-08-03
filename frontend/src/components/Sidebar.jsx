
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/accounts', label: 'Chart of Accounts', icon: '📋' },
    { path: '/journals', label: 'Journal Entries', icon: '📝' },
    { path: '/reports', label: 'Reports', icon: '📈' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };

  return (
    <div style={{
      width: collapsed ? '60px' : '250px',
      height: '100vh',
      backgroundColor: '#1976d2',
      color: 'white',
      position: 'fixed',
      left: 0,
      top: 0,
      padding: '1rem 0',
      transition: 'width 0.3s ease',
      zIndex: 1000
    }}>
      <div style={{
        padding: '0 1rem',
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {!collapsed && <h3 style={{ margin: 0 }}>SME Accounting</h3>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '1.2rem'
          }}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <nav>
        {menuItems.map((item) => (
          <div
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              padding: '1rem',
              cursor: 'pointer',
              backgroundColor: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'transparent',
              borderRight: location.pathname === item.path ? '3px solid white' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              transition: 'background-color 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (location.pathname !== item.path) {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (location.pathname !== item.path) {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </div>
        ))}
      </nav>

      <div style={{
        position: 'absolute',
        bottom: '1rem',
        left: 0,
        right: 0,
        padding: '0 1rem'
      }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '0.5rem',
            backgroundColor: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          <span>🚪</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}
