import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaPen, FaBookOpen, FaHeadphones, FaMicrophone, FaChartBar, FaUser, FaCog } from 'react-icons/fa';

const Layout = () => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FaChartBar /> },
    { name: 'Writing', path: '/test/writing', icon: <FaPen /> },
    { name: 'Reading', path: '/test/reading', icon: <FaBookOpen /> },
    { name: 'Listening', path: '/test/listening', icon: <FaHeadphones /> },
    { name: 'Speaking', path: '/test/speaking', icon: <FaMicrophone /> },
    { name: 'Profile', path: '/profile', icon: <FaUser /> },
    { name: 'Settings', path: '/settings', icon: <FaCog /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: '250px',
        background: '#fff',
        borderRight: '1px solid #ddd',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ marginBottom: '30px', textAlign: 'center' }}>
          <h2>IELTS Prep</h2>
          {user && <p>Welcome, {user.username}</p>}
        </div>
        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {navItems.map((item) => (
              <li key={item.path} style={{ marginBottom: '10px' }}>
                <Link
                  to={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px',
                    textDecoration: 'none',
                    color: location.pathname === item.path ? '#4a90e2' : '#333',
                    background: location.pathname === item.path ? '#f0f4f8' : 'transparent',
                    borderRadius: '8px'
                  }}
                >
                  <span style={{ marginRight: '10px' }}>{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          onClick={logout}
          style={{
            marginTop: 'auto',
            padding: '10px',
            background: '#ff4d4f',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </aside>
      <main style={{ flex: 1, padding: '20px', background: '#f4f6f8' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
