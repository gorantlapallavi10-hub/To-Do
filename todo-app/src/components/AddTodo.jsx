import React, { useState } from 'react';
import './AddTodo.css';

const PRIORITIES = [
  { value: 'high', label: 'High', color: '#f87171' },
  { value: 'medium', label: 'Med', color: '#fbbf24' },
  { value: 'low', label: 'Low', color: '#4ade80' },
];

const CATEGORIES = ['work', 'personal', 'health', 'learning'];

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('personal');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category);
    setText('');
    setExpanded(false);
  };

  return (
    <div className="add-todo">
      <form onSubmit={handleSubmit} className="add-form">
        <div className="input-row">
          <input
            className="todo-input"
            value={text}
            onChange={e => setText(e.target.value)}
            onFocus={() => setExpanded(true)}
            placeholder="Add a new task…"
            autoComplete="off"
          />
          <button type="submit" className="add-btn" aria-label="Add task">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>

        {expanded && (
          <div className="options-row">
            <div className="option-group">
              <span className="opt-label">Priority</span>
              <div className="priority-btns">
                {PRIORITIES.map(p => (
                  <button
                    key={p.value}
                    type="button"
                    className={`priority-btn ${priority === p.value ? 'active' : ''}`}
                    style={{ '--p-color': p.color }}
                    onClick={() => setPriority(p.value)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="option-group">
              <span className="opt-label">Category</span>
              <select
                className="cat-select"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
