import React, { useState } from 'react';
import api from '../api/axios';
import { MapPin, DollarSign, Heart, Calendar, Wand2 } from 'lucide-react';
import ItineraryDisplay from '../components/ItineraryDisplay';

const budgetOptions = ['Budget', 'Mid-range', 'Luxury'];
const interestOptions = ['Adventure', 'Culture', 'Food & Dining', 'Nature', 'Shopping', 'Relaxation', 'History', 'Nightlife'];

const PlanTrip = () => {
  const [form, setForm] = useState({ location: '', budget: '', intrests: '', days: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setResult(null);
    setLoading(true);
    try {
      const payload = { ...form, days: parseInt(form.days, 10) };
      const res = await api.post('/api/travel/plan', payload);
      setResult(res.data);
      setTimeout(() => {
        document.getElementById('result-anchor')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
      <div className="page-header">
        <h1 className="page-title">Plan Your <span className="grad-text">Dream Trip</span> ✈️</h1>
        <p className="page-subtitle">Fill in the details below and let AI craft a perfect itinerary for you.</p>
      </div>

      {/* Form Card */}
      <div className="card" style={{ maxWidth: 760 }}>
        {error && <div className="auth-error" style={{ marginBottom: 20 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="plan-grid">
            <div className="form-group full-col">
              <label htmlFor="location">
                <MapPin size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                Destination
              </label>
              <input
                id="location" name="location" type="text"
                placeholder="e.g. Goa, Paris, Bali..."
                value={form.location} onChange={handleChange} required
              />
            </div>

            <div className="form-group">
              <label htmlFor="budget">
                <DollarSign size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                Budget Range
              </label>
              <select id="budget" name="budget" value={form.budget} onChange={handleChange} required>
                <option value="">Select budget</option>
                {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="days">
                <Calendar size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                Number of Days
              </label>
              <input
                id="days" name="days" type="number"
                placeholder="e.g. 5"
                min="1" max="30"
                value={form.days} onChange={handleChange} required
              />
            </div>

            <div className="form-group full-col">
              <label htmlFor="intrests">
                <Heart size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                Interests
              </label>
              <select id="intrests" name="intrests" value={form.intrests} onChange={handleChange} required>
                <option value="">Select your interest</option>
                {interestOptions.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          </div>

          <button
            id="btn-generate-plan"
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ marginTop: 8, width: '100%', padding: '14px' }}
          >
            {loading
              ? <><span className="spinner" /> Generating your plan...</>
              : <><Wand2 size={16} /> Generate AI Itinerary</>}
          </button>
        </form>
      </div>

      {/* Result Section */}
      {result && (
        <div id="result-anchor" style={{ marginTop: 36, animation: 'fadeUp 0.5s ease forwards' }}>
          {/* Result Banner */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(0,212,184,0.1))',
            border: '1px solid rgba(108,99,255,0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '20px 24px',
            marginBottom: 24,
            display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <span style={{ fontSize: '2.2rem' }}>🎉</span>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 3 }}>
                Your Itinerary is Ready!
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                AI-generated travel plan for <strong style={{ color: 'var(--accent-light)' }}>{form.location}</strong>
                {form.days && ` · ${form.days} days`}
                {form.budget && ` · ${form.budget} budget`}
              </p>
            </div>
          </div>

          {/* Itinerary — full-width beautiful component */}
          <div className="card" style={{ marginBottom: 20 }}>
            <ItineraryDisplay
              itinerary={result.itinerary}
              location={form.location}
              days={form.days}
            />
          </div>

          {/* Bottom 3 info cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {/* Cost */}
            <div style={{
              background: 'var(--bg-card)', border: '1px solid rgba(245,158,11,0.3)',
              borderRadius: 'var(--radius-md)', padding: '20px',
              boxShadow: '0 4px 20px rgba(245,158,11,0.08)',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12,
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: '#f59e0b',
              }}>
                <span style={{ fontSize: '1.1rem' }}>💰</span> Estimated Cost
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {result.estimatedCost}
              </p>
            </div>

            {/* Food */}
            <div style={{
              background: 'var(--bg-card)', border: '1px solid rgba(236,72,153,0.3)',
              borderRadius: 'var(--radius-md)', padding: '20px',
              boxShadow: '0 4px 20px rgba(236,72,153,0.08)',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12,
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: '#ec4899',
              }}>
                <span style={{ fontSize: '1.1rem' }}>🍽️</span> Food Picks
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {result.food}
              </p>
            </div>

            {/* Tips */}
            <div style={{
              background: 'var(--bg-card)', border: '1px solid rgba(0,212,184,0.3)',
              borderRadius: 'var(--radius-md)', padding: '20px',
              boxShadow: '0 4px 20px rgba(0,212,184,0.08)',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12,
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'var(--teal)',
              }}>
                <span style={{ fontSize: '1.1rem' }}>💡</span> Travel Tips
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {result.tips}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanTrip;
