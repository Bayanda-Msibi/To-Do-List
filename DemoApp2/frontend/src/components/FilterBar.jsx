import { motion } from 'framer-motion';

const FilterBar = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', label: 'All', color: 'blue' },
    { id: 'active', label: 'Active', color: 'orange' },
    { id: 'completed', label: 'Completed', color: 'green' },
  ];

  const getColorClasses = (color, isActive) => {
    const colors = {
      blue: isActive
        ? 'bg-blue-500 text-white'
        : 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20',
      orange: isActive
        ? 'bg-orange-500 text-white'
        : 'text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20',
      green: isActive
        ? 'bg-green-500 text-white'
        : 'text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20',
    };
    return colors[color];
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((filter) => {
        const isActive = currentFilter === filter.id;
        return (
          <motion.button
            key={filter.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFilterChange(filter.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${getColorClasses(
              filter.color,
              isActive
            )} ${isActive ? 'shadow-lg' : 'glass glass-border'}`}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </div>
  );
};

export default FilterBar;