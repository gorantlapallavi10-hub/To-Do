import React from 'react';
import './Header.css';

export default function Header({ stats }) {
  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (stats.percent / 100) * circumference;

  return (
    <header className="app-header">
      <div className="header-top">
        <div className="brand">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="brand-name">TaskFlow</span>
        </div>
        <div className="progress-ring-wrap">
          <svg className="progress-ring" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(124,106,247,0.15)" strokeWidth="3"/>
            <circle
              cx="22" cy="22" r="18" fill="none"
              stroke="#7c6af7" strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
              style={{ transition: 'stroke-dashoffset 0.6s ease' }}
            />
          </svg>
          <span className="progress-pct">{stats.percent}%</span>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-pill">
          <span className="stat-num">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-pill accent">
          <span className="stat-num">{stats.active}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-pill green">
          <span className="stat-num">{stats.completed}</span>
          <span className="stat-label">Done</span>
        </div>
      </div>
    </header>
  );
}
