import React, { useState, useRef, useEffect } from 'react';
import './TodoItem.css';

const PRIORITY_META = {
  high: { label: 'High', color: '#f87171' },
  medium: { label: 'Med', color: '#fbbf24' },
  low: { label: 'Low', color: '#4ade80' },
};

const CAT_EMOJI = { work: '💼', personal: '🙂', health: '💪', learning: '📚' };

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [deleting, setDeleting] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  const saveEdit = () => {
    if (editText.trim() && editText !== todo.text) onEdit(todo.id, { text: editText.trim() });
    setEditing(false);
  };

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => onDelete(todo.id), 300);
  };

  const p = PRIORITY_META[todo.priority];
  const age = Math.floor((Date.now() - todo.createdAt) / 60000);
  const ageStr = age < 60 ? `${age}m ago` : age < 1440 ? `${Math.floor(age/60)}h ago` : `${Math.floor(age/1440)}d ago`;

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${deleting ? 'deleting' : ''}`}>
      <button
        className={`check-btn ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle complete"
      >
        {todo.completed && (
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="1.5,6 4.5,9 10.5,3"/>
          </svg>
        )}
      </button>

      <div className="todo-body">
        {editing ? (
          <input
            ref={inputRef}
            className="edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditing(false); }}
          />
        ) : (
          <span className="todo-text" onDoubleClick={() => !todo.completed && setEditing(true)}>
            {todo.text}
          </span>
        )}

        <div className="todo-meta">
          <span className="priority-dot" style={{ '--dot-color': p.color }} title={p.label + ' priority'}>
            {p.label}
          </span>
          <span className="cat-badge">{CAT_EMOJI[todo.category]} {todo.category}</span>
          <span className="time-badge">{ageStr}</span>
        </div>
      </div>

      <div className="todo-actions">
        {!todo.completed && (
          <button className="action-btn edit" onClick={() => setEditing(true)} title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
        )}
        <button className="action-btn delete" onClick={handleDelete} title="Delete">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
