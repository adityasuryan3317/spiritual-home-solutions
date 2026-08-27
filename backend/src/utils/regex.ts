/**
 * Safely escapes special regular expression characters in user input strings
 * to prevent ReDoS and regex syntax errors when creating dynamic RegExp objects.
 */
export function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
