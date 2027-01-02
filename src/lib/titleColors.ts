/** Class names for the title colour picked in the admin (shades live in globals.css). */
export function titleColorClass(color?: string, onMedia = false): string {
  if (!color || color === 'default') return '';
  return `title-tint title-${color}${onMedia ? ' on-media' : ''}`;
}
