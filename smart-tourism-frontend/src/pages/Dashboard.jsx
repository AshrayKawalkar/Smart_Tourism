import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { MapPin, History, Zap, Globe } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalPlans: 0, locations: 0 });
  const [recentPlans, setRecentPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/api/travel/history?page=0&size=5&sort=createdAt,desc');
        const data = res.data;
        
        // Handle Spring Boot 3.3.x PagedModel format (VIA_DTO) or fallback to PageImpl format
        const totalElems = data.page ? data.page.totalElements : data.totalElements;
        
        setStats({
          totalPlans: totalElems || 0,
          locations: new Set((data.content || []).map((p) => p.location)).size,
        });
        setRecentPlans((data.content || []).slice(0, 4));
      } catch {
        // no-op
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const firstName = user ? user.split('@')[0] : 'Traveler';

  return (
    <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">
          Hello, <span className="grad-text">{firstName}</span> 👋
        </h1>
        <p className="page-subtitle">Here's your travel overview — plan smarter, explore further.</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple"><MapPin size={24} /></div>
          <div>
            <div className="stat-value">{loading ? '—' : stats.totalPlans}</div>
            <div className="stat-label">Total Plans Created</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon teal"><Globe size={24} /></div>
          <div>
            <div className="stat-value">{loading ? '—' : stats.locations}</div>
            <div className="stat-label">Unique Destinations</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><Zap size={24} /></div>
          <div>
            <div className="stat-value">AI</div>
            <div className="stat-label">Powered Itineraries</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><History size={24} /></div>
          <div>
            <div className="stat-value">{loading ? '—' : recentPlans.length}</div>
            <div className="stat-label">Recent Trips</div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Quick Action */}
        <div className="card" style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(0,212,184,0.08))', border: '1px solid rgba(108,99,255,0.3)' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>✈️ Plan a New Trip</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 18, lineHeight: 1.6 }}>
            Tell us your destination, budget, and interests — our AI will craft the perfect itinerary in seconds.
          </p>
          <button id="btn-plan-trip" className="btn btn-teal" onClick={() => navigate('/plan')} style={{ width: '100%' }}>
            <MapPin size={16} /> Start Planning
          </button>
        </div>

        {/* Recent Plans */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>🕓 Recent Trips</h2>
            <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.78rem' }} onClick={() => navigate('/history')}>
              View All
            </button>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
              <div className="spinner" style={{ margin: '0 auto' }} />
            </div>
          ) : recentPlans.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🗺️</div>
              <h3>No trips yet</h3>
              <p>Create your first AI travel plan!</p>
            </div>
          ) : (
            recentPlans.map((plan) => (
              <div key={plan.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 0', borderBottom: '1px solid var(--border)'
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{plan.location}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                    {plan.days} days · {plan.budget}
                  </div>
                </div>
                <span className="history-tag teal">{plan.intrests}</span>
              </div>
            ))
          )}
        </div>

        {/* Tips Banner */}
        <div className="card full-width" style={{ background: 'linear-gradient(135deg, #0f1628, #131929)', border: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10 }}>💡 Smart Travel Tips</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              { icon: '🌍', tip: 'Book flights 6–8 weeks in advance for best prices.' },
              { icon: '💰', tip: 'Use a budget estimator before departure to avoid surprises.' },
              { icon: '🍽️', tip: 'Try local street food — it\'s cheaper and more authentic.' },
              { icon: '📱', tip: 'Download offline maps before you travel to any new place.' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', gap: 12, padding: '14px',
                background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)'
              }}>
                <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
