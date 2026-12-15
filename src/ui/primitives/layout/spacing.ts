export const SPACING_TOKENS = {
  none: "0",
  xs: "1",
  sm: "2",
  md: "4",
  lg: "6",
  xl: "8",
  "2xl": "10",
  "3xl": "12",
  "4xl": "16",
} as const;

export type SpacingToken = keyof typeof SPACING_TOKENS;

export const spacingValue = (value: SpacingToken): string => `var(--spacing-${SPACING_TOKENS[value]})`;
