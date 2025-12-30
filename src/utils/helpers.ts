/**
 * Regular utility functions
 * These are imported with named exports and bundle correctly on all platforms
 */

export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export function add(a: number, b: number): number {
  return a + b;
}

export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

