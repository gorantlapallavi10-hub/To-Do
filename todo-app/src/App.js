import React from 'react';
import Header from './components/Header';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import { useTodos } from './hooks/useTodos';
import './App.css';

export default function App() {
  const {
    todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted,
    filter, setFilter, sortBy, setSortBy, search, setSearch, stats
  } = useTodos();

  const hasCompleted = todos.some(t => t.completed);

  return (
    <div className="app-shell">
      <div className="app-card">
        <Header stats={stats} />
        <AddTodo onAdd={addTodo} />
        <FilterBar
          filter={filter} setFilter={setFilter}
          sortBy={sortBy} setSortBy={setSortBy}
          search={search} setSearch={setSearch}
          onClear={clearCompleted}
          hasCompleted={hasCompleted}
        />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
        <footer className="app-footer">
          <span>{stats.active} task{stats.active !== 1 ? 's' : ''} remaining</span>
          <span>Double-click to edit</span>
        </footer>
      </div>
    </div>
  );
}
