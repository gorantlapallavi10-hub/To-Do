import { useState, useCallback, useMemo } from 'react';

const PRIORITIES = { high: 3, medium: 2, low: 1 };

export function useTodos() {
  const [todos, setTodos] = useState([
    { id: '1', text: 'Design the perfect UI system', completed: false, priority: 'high', category: 'work', createdAt: Date.now() - 86400000 },
    { id: '2', text: 'Read "Designing with Data"', completed: false, priority: 'medium', category: 'learning', createdAt: Date.now() - 3600000 },
    { id: '3', text: 'Go for a morning run', completed: true, priority: 'low', category: 'health', createdAt: Date.now() - 7200000 },
  ]);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');
  const [search, setSearch] = useState('');

  const addTodo = useCallback((text, priority = 'medium', category = 'personal') => {
    if (!text.trim()) return;
    setTodos(prev => [{
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      text: text.trim(),
      completed: false,
      priority,
      category,
      createdAt: Date.now(),
    }, ...prev]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTodo = useCallback((id, updates) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
  }, []);

  const filtered = useMemo(() => {
    let result = todos;
    if (search) result = result.filter(t => t.text.toLowerCase().includes(search.toLowerCase()));
    if (filter === 'active') result = result.filter(t => !t.completed);
    else if (filter === 'completed') result = result.filter(t => t.completed);
    else if (['work', 'personal', 'health', 'learning'].includes(filter))
      result = result.filter(t => t.category === filter);
    if (sortBy === 'priority') result = [...result].sort((a, b) => PRIORITIES[b.priority] - PRIORITIES[a.priority]);
    else if (sortBy === 'alpha') result = [...result].sort((a, b) => a.text.localeCompare(b.text));
    return result;
  }, [todos, filter, sortBy, search]);

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
    percent: todos.length ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0,
  }), [todos]);

  return { todos: filtered, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, filter, setFilter, sortBy, setSortBy, search, setSearch, stats };
}
