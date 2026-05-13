import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = '/api/registrations';

const EVENTS = [
  'Tech Conference 2025',
  'Web Dev Workshop',
  'AI Summit',
  'Cloud Computing Bootcamp',
  'Hackathon 2025'
];

const EMPTY_FORM = { name: '', email: '', phone: '', event: '', college: '', message: '' };

/* ─── tiny inline styles ─────────────────────────────── */
const s = {
  body:       { fontFamily: "'Segoe UI',sans-serif", background: '#f0f4f8', minHeight: '100vh', margin: 0 },
  header:     { background: 'linear-gradient(135deg,#1a56db,#7e3af2)', color: '#fff', padding: '1.5rem 2rem', textAlign: 'center' },
  h1:         { margin: 0, fontSize: '1.8rem', fontWeight: 700 },
  sub:        { margin: '0.3rem 0 0', opacity: 0.85, fontSize: '0.95rem' },
  container:  { maxWidth: 1100, margin: '2rem auto', padding: '0 1rem' },
  card:       { background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '1.5rem' },
  cardTitle:  { margin: '0 0 1.2rem', fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.6rem' },
  grid2:      { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  label:      { display: 'block', marginBottom: '0.3rem', fontWeight: 600, fontSize: '0.85rem', color: '#374151' },
  input:      { width: '100%', padding: '0.6rem 0.8rem', border: '1px solid #d1d5db', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none' },
  select:     { width: '100%', padding: '0.6rem 0.8rem', border: '1px solid #d1d5db', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box', background: '#fff', outline: 'none' },
  textarea:   { width: '100%', padding: '0.6rem 0.8rem', border: '1px solid #d1d5db', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box', resize: 'vertical', outline: 'none' },
  btnPrimary: { background: '#1a56db', color: '#fff', border: 'none', borderRadius: 8, padding: '0.65rem 1.5rem', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' },
  btnGreen:   { background: '#16a34a', color: '#fff', border: 'none', borderRadius: 8, padding: '0.65rem 1.5rem', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' },
  btnRed:     { background: '#dc2626', color: '#fff', border: 'none', borderRadius: 6, padding: '0.35rem 0.8rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem' },
  btnYellow:  { background: '#d97706', color: '#fff', border: 'none', borderRadius: 6, padding: '0.35rem 0.8rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem', marginRight: 6 },
  btnGray:    { background: '#6b7280', color: '#fff', border: 'none', borderRadius: 8, padding: '0.65rem 1.5rem', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem', marginLeft: 8 },
  table:      { width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' },
  th:         { background: '#f8fafc', padding: '0.7rem 0.8rem', textAlign: 'left', fontWeight: 700, color: '#374151', borderBottom: '2px solid #e2e8f0' },
  td:         { padding: '0.65rem 0.8rem', borderBottom: '1px solid #f1f5f9', color: '#1e293b', verticalAlign: 'middle' },
  badge:      { display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600, background: '#dbeafe', color: '#1d4ed8' },
  alert:      { padding: '0.75rem 1rem', borderRadius: 8, marginBottom: '1rem', fontWeight: 500, fontSize: '0.9rem' },
  alertGreen: { background: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0' },
  alertRed:   { background: '#fee2e2', color: '#b91c1c', border: '1px solid #fecaca' },
  empty:      { textAlign: 'center', padding: '2.5rem', color: '#9ca3af' },
  statsRow:   { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '1rem', marginBottom: '1.5rem' },
  statCard:   { background: '#fff', borderRadius: 10, padding: '1rem 1.2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.07)', textAlign: 'center' },
  statNum:    { fontSize: '2rem', fontWeight: 800, color: '#1a56db' },
  statLabel:  { fontSize: '0.8rem', color: '#6b7280', marginTop: 2 },
};

export default function App() {
  const [registrations, setRegistrations] = useState([]);
  const [form, setForm]                   = useState(EMPTY_FORM);
  const [editId, setEditId]               = useState(null);
  const [msg, setMsg]                     = useState({ text: '', type: '' });
  const [loading, setLoading]             = useState(false);
  const [view, setView]                   = useState('list'); // 'list' | 'form'

  /* ── fetch all ── */
  const fetchAll = async () => {
    try {
      const { data } = await axios.get(API);
      setRegistrations(data.data);
    } catch {
      showMsg('Failed to load registrations.', 'error');
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const showMsg = (text, type) => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 3500);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  /* ── CREATE / UPDATE ── */
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, form);
        showMsg('Registration updated successfully!', 'success');
      } else {
        await axios.post(API, form);
        showMsg('Registered successfully!', 'success');
      }
      setForm(EMPTY_FORM);
      setEditId(null);
      setView('list');
      fetchAll();
    } catch (err) {
      showMsg(err.response?.data?.message || 'Something went wrong.', 'error');
    } finally {
      setLoading(false);
    }
  };

  /* ── EDIT ── */
  const handleEdit = reg => {
    setForm({
      name: reg.name, email: reg.email, phone: reg.phone,
      event: reg.event, college: reg.college || '', message: reg.message || ''
    });
    setEditId(reg._id);
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ── DELETE ── */
  const handleDelete = async id => {
    if (!window.confirm('Delete this registration?')) return;
    try {
      await axios.delete(`${API}/${id}`);
      showMsg('Registration deleted.', 'success');
      fetchAll();
    } catch {
      showMsg('Delete failed.', 'error');
    }
  };

  const cancelEdit = () => { setForm(EMPTY_FORM); setEditId(null); setView('list'); };

  /* ── stats ── */
  const eventCounts = EVENTS.map(ev => ({
    name: ev.split(' ')[0],
    count: registrations.filter(r => r.event === ev).length
  }));

  return (
    <div style={s.body}>
      {/* Header */}
      <div style={s.header}>
        <h1 style={s.h1}>🎟️ Online Event Registration System</h1>
        <p style={s.sub}>Register for upcoming events · View · Edit · Delete registrations</p>
      </div>

      <div style={s.container}>

        {/* Alert */}
        {msg.text && (
          <div style={{ ...s.alert, ...(msg.type === 'success' ? s.alertGreen : s.alertRed) }}>
            {msg.type === 'success' ? '✅' : '❌'} {msg.text}
          </div>
        )}

        {/* Stats */}
        <div style={s.statsRow}>
          <div style={s.statCard}>
            <div style={s.statNum}>{registrations.length}</div>
            <div style={s.statLabel}>Total Registrations</div>
          </div>
          {eventCounts.map(ec => (
            <div key={ec.name} style={s.statCard}>
              <div style={{ ...s.statNum, fontSize: '1.5rem' }}>{ec.count}</div>
              <div style={s.statLabel}>{ec.name}</div>
            </div>
          ))}
        </div>

        {/* Nav Tabs */}
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => { setView('list'); cancelEdit(); }}
            style={{ ...s.btnPrimary, background: view === 'list' ? '#1a56db' : '#e2e8f0', color: view === 'list' ? '#fff' : '#374151' }}
          >
            📋 All Registrations ({registrations.length})
          </button>
          <button
            onClick={() => { setView('form'); setEditId(null); setForm(EMPTY_FORM); }}
            style={{ ...s.btnGreen, background: view === 'form' && !editId ? '#16a34a' : '#e2e8f0', color: view === 'form' && !editId ? '#fff' : '#374151' }}
          >
            ➕ New Registration
          </button>
        </div>

        {/* ── FORM ── */}
        {view === 'form' && (
          <div style={s.card}>
            <h2 style={s.cardTitle}>
              {editId ? '✏️ Edit Registration' : '📝 Register for an Event'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={s.grid2}>
                <div>
                  <label style={s.label}>Full Name *</label>
                  <input style={s.input} name="name" value={form.name}
                    onChange={handleChange} placeholder="John Doe" required />
                </div>
                <div>
                  <label style={s.label}>Email Address *</label>
                  <input style={s.input} name="email" type="email" value={form.email}
                    onChange={handleChange} placeholder="john@example.com" required />
                </div>
                <div>
                  <label style={s.label}>Phone Number *</label>
                  <input style={s.input} name="phone" value={form.phone}
                    onChange={handleChange} placeholder="+91 9876543210" required />
                </div>
                <div>
                  <label style={s.label}>Select Event *</label>
                  <select style={s.select} name="event" value={form.event}
                    onChange={handleChange} required>
                    <option value="">-- Choose an Event --</option>
                    {EVENTS.map(ev => <option key={ev} value={ev}>{ev}</option>)}
                  </select>
                </div>
                <div>
                  <label style={s.label}>College / Organization</label>
                  <input style={s.input} name="college" value={form.college}
                    onChange={handleChange} placeholder="MIT, Google, etc." />
                </div>
                <div>
                  <label style={s.label}>Message (optional)</label>
                  <textarea style={s.textarea} name="message" value={form.message}
                    onChange={handleChange} rows={2} placeholder="Any special requirements..." />
                </div>
              </div>

              <div style={{ marginTop: '1.2rem' }}>
                <button type="submit" style={s.btnPrimary} disabled={loading}>
                  {loading ? 'Saving...' : editId ? '💾 Update Registration' : '🎟️ Register Now'}
                </button>
                {editId && (
                  <button type="button" style={s.btnGray} onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* ── TABLE ── */}
        {view === 'list' && (
          <div style={s.card}>
            <h2 style={s.cardTitle}>📋 All Registrations</h2>
            {registrations.length === 0 ? (
              <div style={s.empty}>
                <div style={{ fontSize: '3rem' }}>📭</div>
                <p>No registrations yet. Be the first to register!</p>
                <button style={s.btnGreen} onClick={() => setView('form')}>
                  ➕ Register Now
                </button>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>#</th>
                      <th style={s.th}>Name</th>
                      <th style={s.th}>Email</th>
                      <th style={s.th}>Phone</th>
                      <th style={s.th}>Event</th>
                      <th style={s.th}>College</th>
                      <th style={s.th}>Registered On</th>
                      <th style={s.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg, i) => (
                      <tr key={reg._id} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                        <td style={s.td}>{i + 1}</td>
                        <td style={{ ...s.td, fontWeight: 600 }}>{reg.name}</td>
                        <td style={s.td}>{reg.email}</td>
                        <td style={s.td}>{reg.phone}</td>
                        <td style={s.td}>
                          <span style={s.badge}>{reg.event}</span>
                        </td>
                        <td style={s.td}>{reg.college || '—'}</td>
                        <td style={s.td}>
                          {new Date(reg.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit', month: 'short', year: 'numeric'
                          })}
                        </td>
                        <td style={s.td}>
                          <button style={s.btnYellow} onClick={() => handleEdit(reg)}>✏️ Edit</button>
                          <button style={s.btnRed}    onClick={() => handleDelete(reg._id)}>🗑️ Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '0.8rem', padding: '1rem 0' }}>
          Event Registration System · MERN Stack · MongoDB + Express + React + Node.js
        </div>
      </div>
    </div>
  );
}
