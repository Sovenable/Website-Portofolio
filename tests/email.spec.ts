import { test, expect } from '@playwright/test';
import { assembleEmail } from '../src/scripts/email';

test.describe('assembleEmail', () => {
  test('assembleEmail("a", "b.com") === "a@b.com"', () => {
    expect(assembleEmail('a', 'b.com')).toBe('a@b.com');
  });

  test('menggabungkan bagian nama dan domain Fakhri menjadi alamat yang benar', () => {
    expect(assembleEmail('fakhrinur16', 'gmail.com')).toBe('fakhrinur16@gmail.com');
  });
});
