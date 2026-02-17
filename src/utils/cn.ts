/**
 * Utility function to combine class names
 * Simple implementation for Tailwind CSS classes
 */

export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
