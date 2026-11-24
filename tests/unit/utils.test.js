const { isValidEmail, round } = require('../../src/utils');

describe('utils', () => {
  test('arrondit à deux décimales', () => {
    expect(round(1.005)).toBe(1);
    expect(round(1.239)).toBe(1.24);
  });

  test('valide une adresse email', () => {
    expect(isValidEmail('ada@example.test')).toBe(true);
    expect(isValidEmail('nope')).toBe(false);
    expect(isValidEmail(null)).toBe(false);
  });
});
