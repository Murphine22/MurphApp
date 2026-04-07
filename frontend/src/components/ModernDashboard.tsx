'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChartBarIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  BellIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  CreditCardIcon,
  BanknotesIcon,
  WalletIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  LanguageIcon,
  QrCodeIcon,
  FingerPrintIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

interface ModernDashboardProps {
  onNavigate: (page: string) => void;
}

const ModernDashboard: React.FC<ModernDashboardProps> = ({ onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [notifications, setNotifications] = useState(3);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const cards = [
    {
      id: 1,
      type: 'Debit',
      balance: 15420.50,
      number: '**** 1234',
      brand: 'Visa',
      color: 'from-[#D4A574] to-[#C4A484]',
      icon: CreditCardIcon
    },
    {
      id: 2,
      type: 'Credit',
      balance: 8500.00,
      number: '**** 5678',
      brand: 'Mastercard',
      color: 'from-[#8B9A7B] to-[#9CAF88]',
      icon: CreditCardIcon
    },
    {
      id: 3,
      type: 'Virtual',
      balance: 3200.75,
      number: '**** 9012',
      brand: 'Virtual',
      color: 'from-[#A89476] to-[#8B7A5A]',
      icon: DevicePhoneMobileIcon
    }
  ];

  const quickActions = [
    {
      id: 1,
      title: 'Transfer Money',
      description: 'Send money instantly',
      icon: BanknotesIcon,
      color: 'bg-[#D4A574]',
      action: 'transfer'
    },
    {
      id: 2,
      title: 'Pay Bills',
      description: 'Manage your payments',
      icon: DocumentTextIcon,
      color: 'bg-[#8B9A7B]',
      action: 'bills'
    },
    {
      id: 3,
      title: 'Analytics',
      description: 'View insights',
      icon: ChartBarIcon,
      color: 'bg-[#A89476]',
      action: 'analytics'
    },
    {
      id: 4,
      title: 'Crypto',
      description: 'Trade cryptocurrency',
      icon: CurrencyDollarIcon,
      color: 'bg-[#D4C4A8]',
      action: 'crypto'
    }
  ];

  const menuItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'accounts', label: 'Accounts', icon: BanknotesIcon },
    { id: 'cards', label: 'Cards', icon: CreditCardIcon },
    { id: 'analytics', label: 'Analytics', icon: ChartBarIcon },
    { id: 'crypto', label: 'Crypto', icon: CurrencyDollarIcon },
    { id: 'international', label: 'International', icon: GlobeAltIcon },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg lg:hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="h-8 w-8 bg-[#D4A574] rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">MA</span>
                  </div>
                  <span className="ml-2 text-xl font-semibold text-[#6B5D45] dark:text-white">MurphApp</span>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              <nav className="p-4">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setSidebarOpen(false);
                    }}
                    className="flex items-center w-full p-3 mb-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 lg:hidden"
                >
                  <Bars3Icon className="h-6 w-6" />
                </button>
                <div className="flex items-center ml-4 lg:ml-0">
                  <div className="h-8 w-8 bg-[#D4A574] rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">MA</span>
                  </div>
                  <span className="ml-2 text-xl font-semibold text-[#6B5D45] dark:text-white">MurphApp</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  {darkMode ? 'Light' : 'Dark'}
                </button>
                
                <button className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  <BellIcon className="h-5 w-5" />
                  {notifications > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
                  )}
                </button>
                
                <button className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  <LanguageIcon className="h-5 w-5" />
                </button>
                
                <button className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  <QrCodeIcon className="h-5 w-5" />
                </button>
                
                <button className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  <FingerPrintIcon className="h-5 w-5" />
                </button>
                
                <div className="flex items-center space-x-2">
                  <UserCircleIcon className="h-8 w-8 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:block">
                    John Doe
                  </span>
                </div>
                
                <button className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  <ArrowRightOnRectangleIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Welcome Section */}
            <motion.div variants={itemVariants} className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Welcome back, John! 
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Here's your financial overview
              </p>
            </motion.div>

            {/* Balance Cards */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cards.map((card, index) => (
                <motion.div
                  key={card.id}
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative overflow-hidden rounded-2xl p-6 text-white cursor-pointer ${
                    selectedCard === card.id ? 'ring-4 ring-white ring-opacity-50' : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${card.color.split(' ')[0].replace('from-', '')}, ${card.color.split(' ')[1].replace('to-', '')})`
                  }}
                  onClick={() => setSelectedCard(card.id === selectedCard ? null : card.id)}
                >
                  <div className="absolute top-4 right-4">
                    <card.icon className="h-8 w-8 text-white opacity-50" />
                  </div>
                  <div className="mb-8">
                    <p className="text-sm opacity-80">{card.type} Card</p>
                    <p className="text-2xl font-bold mt-1">
                      {showBalance ? `$${card.balance.toLocaleString()}` : '****'}
                    </p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm opacity-80">{card.brand}</p>
                      <p className="text-lg font-mono">{card.number}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowBalance(!showBalance);
                      }}
                      className="p-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30"
                    >
                      {showBalance ? (
                        <EyeSlashIcon className="h-4 w-4" />
                      ) : (
                        <EyeIcon className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {quickActions.map((action) => (
                  <motion.button
                    key={action.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onNavigate(action.action)}
                    className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
                  >
                    <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                      <action.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{action.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Features Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-linear-to-br from-[#D4A574] to-[#C4A484] rounded-xl text-white"
              >
                <SparklesIcon className="h-8 w-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">AI Insights</h3>
                <p className="text-[#FAF7F0]">Get personalized financial recommendations powered by AI</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-linear-to-br from-[#8B9A7B] to-[#9CAF88] rounded-xl text-white"
              >
                <ShieldCheckIcon className="h-8 w-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Advanced Security</h3>
                <p className="text-[#FAF7F0]">Bank-level security with biometric authentication</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-linear-to-br from-[#A89476] to-[#8B7A5A] rounded-xl text-white"
              >
                <GlobeAltIcon className="h-8 w-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Global Access</h3>
                <p className="text-[#FAF7F0]">Multi-currency accounts and international transfers</p>
              </motion.div>
            </motion.div>

            {/* Stats Overview */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-[#EDE4D3] dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#A89476] dark:text-gray-400">Net Worth</p>
                    <p className="text-2xl font-bold text-[#6B5D45] dark:text-white mt-1">$45,230</p>
                    <p className="text-sm text-[#8B9A7B] dark:text-green-400 mt-1">+12.5%</p>
                  </div>
                  <div className="p-3 bg-[#F5F0E6] dark:bg-[#2D2D2D] rounded-lg">
                    <BanknotesIcon className="h-6 w-6 text-[#D4A574] dark:text-[#D4A574]" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-[#EDE4D3] dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#A89476] dark:text-gray-400">Monthly Savings</p>
                    <p className="text-2xl font-bold text-[#6B5D45] dark:text-white mt-1">$2,850</p>
                    <p className="text-sm text-[#8B9A7B] dark:text-green-400 mt-1">+8.2%</p>
                  </div>
                  <div className="p-3 bg-[#F5F0E6] dark:bg-[#2D2D2D] rounded-lg">
                    <WalletIcon className="h-6 w-6 text-[#8B9A7B] dark:text-[#9CAF88]" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-[#EDE4D3] dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#A89476] dark:text-gray-400">Investment Returns</p>
                    <p className="text-2xl font-bold text-[#6B5D45] dark:text-white mt-1">+15.3%</p>
                    <p className="text-sm text-[#8B9A7B] dark:text-green-400 mt-1">+3.1%</p>
                  </div>
                  <div className="p-3 bg-[#F5F0E6] dark:bg-[#2D2D2D] rounded-lg">
                    <ArrowTrendingUpIcon className="h-6 w-6 text-[#A89476] dark:text-[#A89476]" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-[#EDE4D3] dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#A89476] dark:text-gray-400">Credit Score</p>
                    <p className="text-2xl font-bold text-[#6B5D45] dark:text-white mt-1">742</p>
                    <p className="text-sm text-[#8B9A7B] dark:text-green-400 mt-1">+5</p>
                  </div>
                  <div className="p-3 bg-[#F5F0E6] dark:bg-[#2D2D2D] rounded-lg">
                    <CreditCardIcon className="h-6 w-6 text-[#C4A484] dark:text-[#C4A484]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default ModernDashboard;
