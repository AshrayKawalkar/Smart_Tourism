import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import ItineraryDisplay from '../components/ItineraryDisplay';

const History = () => {
  const [plans, setPlans]               = useState([]);
  const [page, setPage]                 = useState(0);
  const [totalPages, setTotalPages]     = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading]           = useState(true);
  const [selected, setSelected]         = useState(null);
  const PAGE_SIZE = 6;

  const fetchPlans = async (p) => {
    setLoading(true);
    try {
      const res = await api.get(`/api/travel/history?page=${p}&size=${PAGE_SIZE}&sort=createdAt,desc`);
      const data = res.data;
      
      setPlans(data.content || []);
      
      // Handle Spring Boot 3.3.x PagedModel format (VIA_DTO) or fallback to PageImpl format
      setTotalPages(data.page ? data.page.totalPages : data.totalPages || 0);
      setTotalElements(data.page ? data.page.totalElements : data.totalElements || 0);
    } catch {
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPlans(page); }, [page]);

  const formatDate = (dt) =>
    dt ? new Date(dt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';

  return (
    <>
      <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
        <div className="page-header">
          <h1 className="page-title">Trip <span className="grad-text">History</span> 🗺️</h1>
          <p className="page-subtitle">
            {totalElements > 0
              ? `You have planned ${totalElements} trip${totalElements > 1 ? 's' : ''} so far.`
              : 'No trips planned yet.'}
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <div className="spinner" style={{ width: 40, height: 40, margin: '0 auto' }} />
          </div>
        ) : plans.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🧳</div>
            <h3>No trips yet!</h3>
            <p>Head over to "Plan a Trip" to create your first AI itinerary.</p>
          </div>
        ) : (
          <>
            <div className="history-grid">
              {plans.map((plan) => (
                <div key={plan.id} className="history-card" onClick={() => setSelected(plan)}>
                  <div>
                    <div className="history-location">
                      <MapPin size={14} style={{ marginRight: 5, color: 'var(--accent-light)', verticalAlign: 'middle' }} />
                      {plan.location}
                    </div>
                    <div className="history-meta">
                      <span className="history-tag">{plan.days} Days</span>
                      <span className="history-tag">{plan.budget}</span>
                      <span className="history-tag teal">{plan.intrests}</span>
                    </div>
                  </div>
                  <span className="history-date">{formatDate(plan.createdAt)}</span>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  id="btn-prev-page"
                  className="page-btn"
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 0}
                >
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    className={`page-btn ${page === i ? 'active' : ''}`}
                    onClick={() => setPage(i)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  id="btn-next-page"
                  className="page-btn"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages - 1}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Detail Modal ──────────────────────────────────── */}
      {selected && (
        <div
          id="trip-detail-modal"
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.72)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999, padding: 20,
            animation: 'fadeUp 0.25s ease',
          }}
        >
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            width: '100%', maxWidth: 780,
            maxHeight: '90vh', overflowY: 'auto',
            boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
            display: 'flex', flexDirection: 'column',
          }}>
            {/* Modal Header */}
            <div style={{
              padding: '24px 28px 20px',
              borderBottom: '1px solid var(--border)',
              background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(0,212,184,0.05))',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
              position: 'sticky', top: 0, zIndex: 1,
              backdropFilter: 'blur(12px)',
            }}>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 8 }}>
                  <MapPin size={18} style={{ color: 'var(--accent-light)', marginRight: 6, verticalAlign: 'middle' }} />
                  {selected.location}
                </h2>
                <div className="history-meta">
                  <span className="history-tag">{selected.days} Days</span>
                  <span className="history-tag">{selected.budget}</span>
                  <span className="history-tag teal">{selected.intrests}</span>
                </div>
              </div>
              <button
                id="btn-close-modal"
                onClick={() => setSelected(null)}
                style={{
                  background: 'var(--bg-glass)', border: '1px solid var(--border)',
                  borderRadius: 8, color: 'var(--text-secondary)',
                  padding: '7px 14px', cursor: 'pointer', fontSize: '0.85rem',
                  flexShrink: 0, marginLeft: 16,
                }}
              >
                ✕ Close
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Itinerary */}
              <div style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', padding: '22px',
              }}>
                <ItineraryDisplay
                  itinerary={selected.itinerary}
                  location={selected.location}
                  days={selected.days}
                />
              </div>

              {/* Cost + Food + Tips */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div style={{
                  background: 'var(--bg-card)', border: '1px solid rgba(245,158,11,0.3)',
                  borderRadius: 'var(--radius-md)', padding: '18px',
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#f59e0b', marginBottom: 10 }}>
                    💰 Estimated Cost
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {selected.estimatedCost}
                  </p>
                </div>
                <div style={{
                  background: 'var(--bg-card)', border: '1px solid rgba(236,72,153,0.3)',
                  borderRadius: 'var(--radius-md)', padding: '18px',
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ec4899', marginBottom: 10 }}>
                    🍽️ Food Picks
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {selected.food}
                  </p>
                </div>
                <div style={{
                  background: 'var(--bg-card)', border: '1px solid rgba(0,212,184,0.3)',
                  borderRadius: 'var(--radius-md)', padding: '18px',
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 10 }}>
                    💡 Travel Tips
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {selected.tips}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default History;
