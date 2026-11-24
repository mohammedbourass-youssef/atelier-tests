const round = (value) => Math.round(value * 100) / 100;

const isValidEmail = (email) =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

module.exports = { round, isValidEmail };
