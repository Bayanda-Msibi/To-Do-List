import { motion } from 'framer-motion';
import { Trash2, Edit, Calendar, CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';

const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative p-5 rounded-xl glass glass-border transition-all duration-300
                 ${todo.isComplete 
                   ? 'bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-800' 
                   : 'bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-700/50'
                 } hover:shadow-lg hover:scale-[1.02]`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleComplete(todo.id)}
          className="flex-shrink-0 mt-1"
        >
          {todo.isComplete ? (
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          ) : (
            <Circle className="w-6 h-6 text-gray-400 hover:text-blue-500 transition-colors" />
          )}
        </motion.button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-semibold mb-1 transition-all
                       ${todo.isComplete 
                         ? 'line-through text-gray-500 dark:text-gray-600' 
                         : 'text-gray-900 dark:text-white'
                       }`}>
            {todo.title}
          </h3>
          
          {todo.description && (
            <p className={`text-sm mb-2 transition-all
                        ${todo.isComplete 
                          ? 'line-through text-gray-400 dark:text-gray-600' 
                          : 'text-gray-600 dark:text-gray-400'
                        }`}>
              {todo.description}
            </p>
          )}

          {/* Date */}
          {todo.createdAt && (
            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
              <Calendar className="w-3 h-3" />
              <span>Created: {formatDate(todo.createdAt)}</span>
              {todo.updatedAt && (
                <span className="ml-2">• Updated: {formatDate(todo.updatedAt)}</span>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="flex gap-2 flex-shrink-0"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(todo)}
            className="p-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 transition-colors"
            title="Edit todo"
          >
            <Edit className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(todo.id)}
            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 transition-colors"
            title="Delete todo"
          >
            <Trash2 className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>

      {/* Completion Badge */}
      {todo.isComplete && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 px-2 py-1 rounded-full bg-green-500 text-white text-xs font-medium"
        >
          ✓ Done
        </motion.div>
      )}
    </motion.div>
  );
};

export default TodoItem;