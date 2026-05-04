import React from 'react';
import './FilterBar.css';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
  { value: 'work', label: '💼 Work' },
  { value: 'personal', label: '🙂 Personal' },
  { value: 'health', label: '💪 Health' },
  { value: 'learning', label: '📚 Learn' },
];

const SORTS = [
  { value: 'created', label: 'Recent' },
  { value: 'priority', label: 'Priority' },
  { value: 'alpha', label: 'A–Z' },
];

export default function FilterBar({ filter, setFilter, sortBy, setSortBy, search, setSearch, onClear, hasCompleted }) {
  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          className="search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tasks…"
        />
      </div>

      <div className="filter-scroll">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-chip ${filter === f.value ? 'active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="bottom-row">
        <div className="sort-group">
          <span className="sort-label">Sort:</span>
          {SORTS.map(s => (
            <button
              key={s.value}
              className={`sort-btn ${sortBy === s.value ? 'active' : ''}`}
              onClick={() => setSortBy(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
        {hasCompleted && (
          <button className="clear-btn" onClick={onClear}>
            Clear done
          </button>
        )}
      </div>
    </div>
  );
}
