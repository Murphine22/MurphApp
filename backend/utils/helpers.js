const crypto = require('crypto');

const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

const generateRandomString = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

const generateAccountNumber = () => {
  return '1234567890'; // In production, use a proper account number generation system
};

const generateTransactionId = () => {
  return `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

const generateCardNumber = () => {
  // Generate a valid 16-digit card number (simplified for demo)
  let cardNumber = '';
  for (let i = 0; i < 16; i++) {
    if (i > 0 && i % 4 === 0) cardNumber += ' ';
    cardNumber += Math.floor(Math.random() * 10);
  }
  return cardNumber;
};

const generateCVV = () => {
  return Math.random().toString().substr(2, 3);
};

const maskCardNumber = (cardNumber) => {
  if (!cardNumber) return '';
  const cleaned = cardNumber.replace(/\s/g, '');
  return `**** **** **** ${cleaned.slice(-4)}`;
};

const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

const formatDate = (date, format = 'short') => {
  const options = format === 'short' 
    ? { year: 'numeric', month: 'short', day: 'numeric' }
    : { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  
  return new Date(date).toLocaleDateString('en-US', options);
};

const calculateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhone = (phone) => {
  const re = /^\+?[\d\s-()]+$/;
  return re.test(phone);
};

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

module.exports = {
  catchAsync,
  generateRandomString,
  generateAccountNumber,
  generateTransactionId,
  generateCardNumber,
  generateCVV,
  maskCardNumber,
  formatCurrency,
  formatDate,
  calculateAge,
  validateEmail,
  validatePhone,
  slugify
};
