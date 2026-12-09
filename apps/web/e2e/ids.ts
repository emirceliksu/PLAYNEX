import { randomBytes } from 'node:crypto';

// Tests run in parallel, so a timestamp alone can repeat between two of them.
export function uniqueId(): string {
  return `${Date.now().toString(36).slice(-5)}${randomBytes(2).toString('hex')}`;
}
