import assert from 'node:assert/strict';
import test from 'node:test';
import { contactSchema } from './contact.ts';

const message = {
  firstName: ' Ada ',
  email: 'ada@example.org',
  message: 'Hello',
};

test('A visitor can send a message without a phone or surname', () => {
  assert.equal(contactSchema.parse(message).firstName, 'Ada');
});

test('Invalid addresses, empty required fields and oversized messages are rejected', () => {
  for (const change of [
    { email: 'invalid' },
    { firstName: '  ' },
    { message: '  ' },
    { message: 'a'.repeat(5001) },
  ]) {
    assert.equal(
      contactSchema.safeParse({ ...message, ...change }).success,
      false,
    );
  }
});
