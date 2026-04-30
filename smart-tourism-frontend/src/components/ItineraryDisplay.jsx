import React, { useState } from 'react';
import { Sun, Sunset, Moon, Coffee, UtensilsCrossed, Camera, Bed, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Parses a raw itinerary string into structured day objects.
 * Supports formats like "Day 1: ...", "Day 1 - ...", "**Day 1**", etc.
 */
const parseItinerary = (raw) => {
  if (!raw) return [];

  // Split on day markers
  const dayRegex = /(?:Day\s*\d+[:\-–—]?)/gi;
  const parts = raw.split(dayRegex).map((s) => s.trim()).filter(Boolean);
  const dayLabels = raw.match(dayRegex) || [];

  if (dayLabels.length === 0) {
    // No day markers — treat whole thing as a single block
    return [{ day: 'Itinerary', content: raw }];
  }

  return dayLabels.map((label, i) => ({
    day: label.replace(/[:\-–—]/g, '').trim(),
    content: parts[i] || '',
  }));
};

/**
 * Extracts bullet activities from a day's content string.
 */
const parseActivities = (content) => {
  if (!content) return [];

  // Split on newlines, dashes, bullets, or numbered lists
  const lines = content
    .split(/\n|(?<=\.) (?=[A-Z])/)
    .map((l) => l.replace(/^[-•*\d.)\s]+/, '').trim())
    .filter((l) => l.length > 4);

  return lines.slice(0, 8); // max 8 items per day
};

const timeIcons = [
  { label: 'Morning',   icon: <Coffee size={14} />,        color: '#f59e0b' },
  { label: 'Afternoon', icon: <Sun size={14} />,            color: '#f97316' },
  { label: 'Evening',   icon: <Sunset size={14} />,         color: '#ec4899' },
  { label: 'Night',     icon: <Moon size={14} />,           color: '#818cf8' },
];

const activityIcons = [
  <Coffee size={14} />,
  <Sun size={14} />,
  <Camera size={14} />,
  <UtensilsCrossed size={14} />,
  <Sunset size={14} />,
  <Bed size={14} />,
  <Camera size={14} />,
  <Sun size={14} />,
];

const dayColors = [
  { accent: '#6c63ff', bg: 'rgba(108,99,255,0.1)',  border: 'rgba(108,99,255,0.3)' },
  { accent: '#00d4b8', bg: 'rgba(0,212,184,0.1)',   border: 'rgba(0,212,184,0.3)' },
  { accent: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.3)' },
  { accent: '#ec4899', bg: 'rgba(236,72,153,0.1)',  border: 'rgba(236,72,153,0.3)' },
  { accent: '#3b82f6', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.3)' },
  { accent: '#10b981', bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.3)' },
  { accent: '#f97316', bg: 'rgba(249,115,22,0.1)',  border: 'rgba(249,115,22,0.3)' },
];

const DayCard = ({ dayData, index, location }) => {
  const [expanded, setExpanded] = useState(index === 0);
  const color = dayColors[index % dayColors.length];
  const activities = parseActivities(dayData.content);

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${expanded ? color.border : 'var(--border)'}`,
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: expanded ? `0 4px 24px ${color.bg}` : 'none',
      }}
    >
      {/* Day Header */}
      <button
        onClick={() => setExpanded((e) => !e)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '16px 20px',
          background: expanded ? color.bg : 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'background 0.25s',
        }}
      >
        {/* Day Number Badge */}
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: `linear-gradient(135deg, ${color.accent}, ${color.accent}99)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '0.9rem', color: '#fff',
          flexShrink: 0, boxShadow: `0 4px 12px ${color.bg}`,
        }}>
          {index + 1}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            {dayData.day}
          </div>
          {!expanded && activities.length > 0 && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {activities[0].slice(0, 60)}{activities[0].length > 60 ? '…' : ''}
            </div>
          )}
        </div>

        <div style={{ color: color.accent, flexShrink: 0 }}>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {/* Expanded Content */}
      {expanded && (
        <div style={{ padding: '0 20px 20px' }}>
          {/* Timeline */}
          {activities.length > 0 ? (
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute', left: 19, top: 8, bottom: 8,
                width: 2,
                background: `linear-gradient(to bottom, ${color.accent}, transparent)`,
                borderRadius: 1,
              }} />

              {activities.map((act, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 16, alignItems: 'flex-start',
                  padding: '8px 0', position: 'relative',
                  animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
                }}>
                  {/* Dot */}
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                    background: i === 0 ? color.accent : 'var(--bg-secondary)',
                    border: `2px solid ${color.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: i === 0 ? '#fff' : color.accent,
                    zIndex: 1,
                  }}>
                    {activityIcons[i % activityIcons.length]}
                  </div>

                  {/* Activity text */}
                  <div style={{
                    flex: 1, background: 'var(--bg-glass)',
                    border: `1px solid var(--border)`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 14px',
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    marginTop: 4,
                  }}>
                    {act}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Fallback: render raw content */
            <p style={{
              fontSize: '0.875rem', color: 'var(--text-secondary)',
              lineHeight: 1.7, whiteSpace: 'pre-wrap',
              padding: '12px 0',
            }}>
              {dayData.content}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

const ItineraryDisplay = ({ itinerary, location, days }) => {
  const parsed = parseItinerary(itinerary);
  const [allExpanded, setAllExpanded] = useState(false);

  if (!itinerary) return null;

  return (
    <div>
      {/* Header bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 16,
      }}>
        <div>
          <h3 style={{
            fontSize: '1rem', fontWeight: 700,
            background: 'linear-gradient(135deg, var(--accent-light), var(--teal))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            📅 Day-by-Day Itinerary
          </h3>
          {location && (
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {days && `${days} days ·`} {location}
            </p>
          )}
        </div>
        {parsed.length > 1 && (
          <button
            onClick={() => setAllExpanded((e) => !e)}
            style={{
              background: 'var(--bg-glass)', border: '1px solid var(--border)',
              borderRadius: 8, color: 'var(--text-secondary)',
              padding: '6px 14px', cursor: 'pointer', fontSize: '0.78rem',
              display: 'flex', alignItems: 'center', gap: 6,
              transition: 'all 0.2s',
            }}
          >
            {allExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        )}
      </div>

      {/* Day Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {parsed.map((day, i) => (
          <DayCardWrapper key={i} dayData={day} index={i} location={location} forceExpand={allExpanded} />
        ))}
      </div>
    </div>
  );
};

// Wrapper to handle forceExpand prop
const DayCardWrapper = ({ dayData, index, location, forceExpand }) => {
  const [expanded, setExpanded] = useState(index === 0);
  const color = dayColors[index % dayColors.length];
  const activities = parseActivities(dayData.content);

  React.useEffect(() => {
    setExpanded(forceExpand);
  }, [forceExpand]);

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${expanded ? color.border : 'var(--border)'}`,
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: expanded ? `0 4px 24px ${color.bg}` : 'none',
      }}
    >
      <button
        onClick={() => setExpanded((e) => !e)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 14,
          padding: '16px 20px',
          background: expanded ? color.bg : 'transparent',
          border: 'none', cursor: 'pointer', textAlign: 'left',
          transition: 'background 0.25s',
        }}
      >
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: `linear-gradient(135deg, ${color.accent}, ${color.accent}99)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '0.9rem', color: '#fff', flexShrink: 0,
          boxShadow: `0 4px 12px ${color.bg}`,
        }}>
          {index + 1}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            {dayData.day}
          </div>
          {!expanded && activities.length > 0 && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {activities[0].slice(0, 70)}{activities[0].length > 70 ? '…' : ''}
            </div>
          )}
        </div>
        <div style={{ color: color.accent, flexShrink: 0 }}>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {expanded && (
        <div style={{ padding: '0 20px 20px' }}>
          {activities.length > 0 ? (
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', left: 19, top: 8, bottom: 8, width: 2,
                background: `linear-gradient(to bottom, ${color.accent}88, transparent)`,
                borderRadius: 1,
              }} />
              {activities.map((act, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 16, alignItems: 'flex-start', padding: '7px 0',
                  position: 'relative', animation: `fadeUp 0.3s ease ${i * 0.04}s both`,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                    background: i === 0 ? color.accent : 'var(--bg-secondary)',
                    border: `2px solid ${color.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: i === 0 ? '#fff' : color.accent, zIndex: 1,
                  }}>
                    {activityIcons[i % activityIcons.length]}
                  </div>
                  <div style={{
                    flex: 1, background: 'var(--bg-glass)', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)', padding: '10px 14px',
                    fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: 4,
                  }}>
                    {act}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{
              fontSize: '0.875rem', color: 'var(--text-secondary)',
              lineHeight: 1.7, whiteSpace: 'pre-wrap', padding: '12px 0',
            }}>
              {dayData.content}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ItineraryDisplay;
