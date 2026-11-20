import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('adminToken', data.token);
      nav('/admin');
    } catch { setErr('Invalid credentials'); }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0A2A88, #1E5FD6)'
    }}>
      <form onSubmit={submit} style={{
        background: '#fff', padding: 48, borderRadius: 24, width: '100%', maxWidth: 420,
        boxShadow: '0 40px 80px rgba(0,0,0,.3)'
      }}>
        <h2 style={{ marginBottom: 8, color: 'var(--blue)' }}>Admin Login</h2>
        <p style={{ color: '#666', marginBottom: 32 }}>SegSam Paint management</p>
        {err && <p style={{ color: 'var(--red)', marginBottom: 16 }}>{err}</p>}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
          style={{ width: '100%', padding: 14, marginBottom: 12, borderRadius: 10, border: '2px solid #e2e8f0' }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
          style={{ width: '100%', padding: 14, marginBottom: 20, borderRadius: 10, border: '2px solid #e2e8f0' }} />
        <button className="btn-primary" type="submit" style={{ width: '100%' }}>Sign In</button>
      </form>
    </div>
  );
}