import { useEffect, useState } from 'react';
import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { api, auth } from '../../api.js';

export default function AdminGuard() {
  const [state, setState] = useState(auth.get() ? 'checking' : 'out');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Admin | SegSam Paint';
    if (!auth.get()) return;
    api.me().then(() => setState('in')).catch(() => setState('out'));
  }, []);

  if (state === 'checking') return <p className="admin__loading">Checking your login...</p>;
  if (state === 'out') return <Navigate to="/admin/login" replace />;

  const logout = () => { auth.clear(); navigate('/admin/login'); };

  return (
    <div className="admin">
      <header className="admin__bar">
        <div className="wrap admin__bar-row">
          <Link to="/admin" className="admin__brand"><img src="/logo.png" alt="SegSam Paint" height="40" /><span>Admin</span></Link>
          <div className="admin__bar-actions">
            <Link to="/" target="_blank" className="link">View website</Link>
            <button className="btn btn--outline btn--small" onClick={logout}>Log out</button>
          </div>
        </div>
      </header>
      <div className="wrap admin__body"><Outlet /></div>
    </div>
  );
}
