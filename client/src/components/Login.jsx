import React, { useState } from 'react';
import ProfileSetup from './ProfileSetup';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSetup, setShowSetup] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      const profile = JSON.parse(localStorage.getItem('profile')) || { name: 'User', role: 'end_user' };
      const user = { ...profile, email };
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
    } else {
      alert('Enter email and password');
    }
  };

  return showSetup ? (
    <ProfileSetup onComplete={() => setShowSetup(false)} />
  ) : (
    <div style={{ padding: '40px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ display: 'block', margin: '10px auto', padding: '8px', width: '200px' }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ display: 'block', margin: '10px auto', padding: '8px', width: '200px' }} />
        <button type="submit" style={{ padding: '10px 20px' }}>Login</button>
      </form>
      <p>
        No account? <button onClick={() => setShowSetup(true)} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>Register</button>
      </p>
    </div>
  );
}