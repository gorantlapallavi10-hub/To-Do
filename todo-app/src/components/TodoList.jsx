import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="8" y="12" width="48" height="42" rx="6"/>
            <line x1="20" y1="26" x2="44" y2="26"/>
            <line x1="20" y1="34" x2="36" y2="34"/>
            <circle cx="50" cy="50" r="12" fill="var(--surface2)" stroke="var(--accent)" strokeWidth="2"/>
            <line x1="46" y1="50" x2="54" y2="50" stroke="var(--accent)" strokeWidth="2"/>
          </svg>
        </div>
        <p className="empty-title">No tasks here</p>
        <p className="empty-sub">Add something or adjust your filters</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
