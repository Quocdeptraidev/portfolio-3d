export const HTML_TAGS = {
  INPUT: 'INPUT',
  TEXTAREA: 'TEXTAREA',
  SELECT: 'SELECT',
  BUTTON: 'BUTTON',
  ANCHOR: 'A',
} as const;

export const TYPING_TAGS: ReadonlySet<string> = new Set([
  HTML_TAGS.INPUT,
  HTML_TAGS.TEXTAREA,
  HTML_TAGS.SELECT,
]);

export const INTERACTIVE_TAGS: ReadonlySet<string> = new Set([
  HTML_TAGS.BUTTON,
  HTML_TAGS.ANCHOR,
]);
