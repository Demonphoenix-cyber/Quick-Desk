import React, { useState } from 'react';

export default function Dashboard({ user }) {
  const [tab, setTab] = useState('dashboard');

  return (
    <div style={{ fontFamily: 'Arial' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', backgroundColor: '#007bff', color: 'white' }}>
        <h2>QuickDesk</h2>
        <div>👤 {user.name} <strong>[{user.role}]</strong></div>
      </header>

      <nav style={{ padding: '10px', backgroundColor: '#f8f9fa' }}>
        <button onClick={() => setTab('dashboard')}>Dashboard</button>
        <button onClick={() => setTab('notifications')}>Notifications</button>
        <button onClick={() => setTab('search')}>Search</button>
        <button onClick={() => setTab('chat')}>Chat</button>
      </nav>

      <main style={{ padding: '20px' }}>
        {tab === 'dashboard' && <div>Welcome to your dashboard, {user.name}!</div>}
        {tab === 'notifications' && <div>🔔 No new notifications.</div>}
        {tab === 'search' && <div>🔍 Search tickets...</div>}
        {tab === 'chat' && <div>💬 Chat with support (coming soon)</div>}
      </main>
    </div>
  );
}