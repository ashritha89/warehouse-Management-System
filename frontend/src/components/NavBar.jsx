import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('wms2_token');
  const rawUser = localStorage.getItem('wms2_user');
  let user = null;
  try { user = rawUser ? JSON.parse(rawUser) : null; } catch (e) { user = null; }
  const initials = user && user.name ? user.name.split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase() : '';
  const handleLogout = () => {
    localStorage.removeItem('wms2_token');
    localStorage.removeItem('wms2_user');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow px-4 py-3" style={{ display: 'flex', alignItems: 'center' }}>
      <div style={{ flex: '0 0 auto' }}>
        <Link to="/dashboard" className="text-lg font-semibold">Dashboard</Link>
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link className="text-sm text-gray-700" to="/inbound">Inbound</Link>
          <Link className="text-sm text-gray-700" to="/inventory">Inventory</Link>
          <Link className="text-sm text-gray-700" to="/outbound">Outbound</Link>
        </div>
      </div>

      <div style={{ flex: '0 0 auto' }}>
        {token ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9999, background: '#4f46e5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                {initials || 'U'}
              </div>
              <div style={{ fontSize: 14, color: '#374151' }}>{user?.name || ''}</div>
            </div>
            <button onClick={handleLogout} className="text-sm text-red-500">Logout</button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Link className="text-sm text-gray-700" to="/login">Login</Link>
            <Link className="text-sm text-blue-600" to="/signup">Sign up</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
