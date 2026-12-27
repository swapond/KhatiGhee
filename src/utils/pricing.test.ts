import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderTotal,
  calculateSubtotal,
  clampQuantity,
  createOrderReference,
  formatBdt,
  formatBdtCompact,
  isValidBangladeshPhone,
  normalizeDigits,
  toBanglaDigits,
  validateOrderForm,
} from './pricing';

test('converts English and Bangla digits cleanly', () => {
  assert.equal(toBanglaDigits('1550'), '১৫৫০');
  assert.equal(normalizeDigits('০১৭১২৩৪৫৬৭৮'), '01712345678');
});

test('formats BDT amounts using Bangla numerals and comma grouping', () => {
  assert.equal(formatBdt(420), '৳ ৪২০');
  assert.equal(formatBdt(1550), '৳ ১,৫৫০');
  assert.equal(formatBdt(-50), '৳ ০');
  assert.equal(formatBdtCompact(850), '৳৮৫০');
  assert.equal(formatBdtCompact(1670), '৳১,৬৭০');
});

test('clamps quantity between 1 and 20', () => {
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(-4), 1);
  assert.equal(clampQuantity(3), 3);
  assert.equal(clampQuantity(99), 20);
});

test('calculates subtotal and order total accurately', () => {
  assert.equal(calculateSubtotal(790, 2), 1580);
  assert.equal(calculateOrderTotal(790, 2, 120), 1700);
  assert.equal(calculateOrderTotal(420, 1, 60), 480);
});

test('validates Bangladeshi phone numbers in both Bangla and English digits', () => {
  assert.equal(isValidBangladeshPhone('01712345678'), true);
  assert.equal(isValidBangladeshPhone('০১৯৮৭৬৫৪৩২১'), true);
  assert.equal(isValidBangladeshPhone('+880 1812-345678'), true);
  assert.equal(isValidBangladeshPhone('01112345678'), false);
  assert.equal(isValidBangladeshPhone('0171234'), false);
});

test('validates required order form fields and returns Bengali errors', () => {
  const emptyErrors = validateOrderForm({ customerName: '', phone: '', address: '' });
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.address);

  const validErrors = validateOrderForm({
    customerName: 'তানভীর আহমেদ',
    phone: '০১৭১২৩৪৫৬৭৮',
    address: 'বাসা ১২, রোড ৪, ধানমন্ডি, ঢাকা',
  });
  assert.deepEqual(validErrors, {});
});

test('generates readable KG order reference', () => {
  assert.equal(createOrderReference(1798207822983), 'KG-822983');
});
