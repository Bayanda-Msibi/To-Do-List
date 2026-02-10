import { CheckCircle2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';  // Remove the leading slash
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass glass-border sticky top-0 z-50 backdrop-blur-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Todo Master
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Stay organized, stay productive
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
};

export default Header;