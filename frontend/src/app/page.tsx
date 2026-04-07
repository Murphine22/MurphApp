'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import Login from '@/components/Login';
import Dashboard from '@/components/Dashboard';
import ModernDashboard from '@/components/ModernDashboard';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import CryptoDashboard from '@/components/CryptoDashboard';
import InternationalBanking from '@/components/InternationalBanking';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('modern');
  const [viewMode, setViewMode] = useState('modern'); // 'modern' or 'classic'

  const renderContent = () => {
    if (!isAuthenticated) {
      return <Login />;
    }

    const views = {
      modern: <ModernDashboard onNavigate={setCurrentView} />,
      classic: <Dashboard />,
      analytics: <AnalyticsDashboard />,
      crypto: <CryptoDashboard />,
      international: <InternationalBanking />
    };

    return views[currentView as keyof typeof views] || views.modern;
  };

  const navigationItems = [
    { id: 'modern', label: 'Modern Dashboard', icon: 'home' },
    { id: 'classic', label: 'Classic Dashboard', icon: 'chart' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics' },
    { id: 'crypto', label: 'Cryptocurrency', icon: 'crypto' },
    { id: 'international', label: 'International Banking', icon: 'global' }
  ];

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-[#D4A574] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">MA</span>
                </div>
                <span className="ml-2 text-xl font-semibold text-[#6B5D45] dark:text-white">MurphApp</span>
              </div>
              
              <nav className="hidden md:flex space-x-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'bg-[#F5F0E6] text-[#6B5D45] dark:bg-[#2D2D2D] dark:text-[#D4A574]'
                        : 'text-[#A89476] hover:text-[#6B5D45] dark:text-gray-400 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setViewMode(viewMode === 'modern' ? 'classic' : 'modern')}
                className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300"
              >
                {viewMode === 'modern' ? 'Classic' : 'Modern'}
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {user?.firstName?.[0] || 'U'}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user?.firstName} {user?.lastName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {/* Feature Highlights */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 max-w-xs">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">New Features</h3>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>Advanced Analytics Dashboard</li>
            <li>Cryptocurrency Trading</li>
            <li>International Banking</li>
            <li>Multi-language Support</li>
            <li>Mobile App Development</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
