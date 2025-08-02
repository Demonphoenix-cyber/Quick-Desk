import React, { useState } from 'react';

export default function ProfileSetup({ onComplete }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('end_user');
  const [category, setCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const profile = { name, role, category };
    localStorage.setItem('profile', JSON.stringify(profile));
    onComplete();
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h2>Complete Your Profile</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ margin: '10px 0' }}>
          <label>Name: </label>
          <input value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div style={{ margin: '10px 0' }}>
          <label>Role: </label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="end_user">End User</option>
            <option value="support_agent">Support Agent</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div style={{ margin: '10px 0' }}>
          <label>Category: </label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">Select</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Billing">Billing</option>
          </select>
        </div>
        <button type="submit">Save & Continue</button>
      </form>
    </div>
  );
}