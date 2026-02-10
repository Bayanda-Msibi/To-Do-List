import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

// Mock data for testing
const initialMockTodos = [
  { id: 1, title: 'Complete project', description: 'Finish the React app', isComplete: true, createdAt: '2024-01-15T10:00:00Z' },
  { id: 2, title: 'Review code', description: 'Check pull requests', isComplete: false, createdAt: '2024-01-16T14:30:00Z' },
  { id: 3, title: 'Write documentation', description: '', isComplete: false, createdAt: '2024-01-17T09:00:00Z' },
  { id: 4, title: 'Deploy to production', description: 'Deploy on AWS', isComplete: true, createdAt: '2024-01-18T16:45:00Z' },
  { id: 5, title: 'Update dependencies', description: '', isComplete: false, createdAt: '2024-01-19T11:20:00Z' },
];

function App() {
  const [todos, setTodos] = useState(initialMockTodos);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // Filter todos based on search and filter
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !todo.isComplete) ||
      (filter === 'completed' && todo.isComplete);
    return matchesSearch && matchesFilter;
  });

  const handleAddTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      ...todoData,
      createdAt: new Date().toISOString(),
    };
    setTodos([newTodo, ...todos]);
    setIsFormOpen(false);
  };

  const handleEditTodo = (todoData) => {
    setTodos(todos.map(todo => 
      todo.id === editingTodo.id 
        ? { ...todo, ...todoData, updatedAt: new Date().toISOString() }
        : todo
    ));
    setEditingTodo(null);
    setIsFormOpen(false);
  };

  const handleFormSubmit = (todoData) => {
    if (editingTodo) {
      handleEditTodo(todoData);
    } else {
      handleAddTodo(todoData);
    }
  };

  const handleToggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, isComplete: !todo.isComplete, updatedAt: new Date().toISOString() }
        : todo
    ));
  };

  const handleDeleteTodo = (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  const openAddForm = () => {
    setEditingTodo(null);
    setIsFormOpen(true);
  };

  const openEditForm = (todo) => {
    setEditingTodo(todo);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTodo(null);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <Header />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <StatsCard todos={todos} />
          
          <div className="mb-6 space-y-4">
            <div className="flex gap-4 items-center flex-col sm:flex-row">
              <div className="flex-1 w-full">
                <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openAddForm}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600
                         text-white font-medium shadow-lg hover:shadow-xl transition-all
                         flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-5 h-5" />
                Add Todo
              </motion.button>
            </div>
            <FilterBar currentFilter={filter} onFilterChange={setFilter} />
          </div>
          
          <div className="glass glass-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                {filter === 'all' ? 'All Todos' : filter === 'active' ? 'Active Todos' : 'Completed Todos'}
              </h3>
              <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium">
                {filteredTodos.length} {filteredTodos.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            
            <TodoList
              todos={filteredTodos}
              onToggleComplete={handleToggleComplete}
              onEdit={openEditForm}
              onDelete={handleDeleteTodo}
            />
          </div>
        </main>

        <TodoForm
          isOpen={isFormOpen}
          onClose={closeForm}
          onSubmit={handleFormSubmit}
          editTodo={editingTodo}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;