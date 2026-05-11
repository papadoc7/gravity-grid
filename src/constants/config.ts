/**
 * Application-wide constants
 */

/** Size of the grid (4x4) */
export const GRID_SIZE = 4;

/** Animation duration in milliseconds */
export const ANIMATION_DURATION = 600;

/** Minimum number of initially filled cells */
export const MIN_INITIAL_CELLS = 3;

/** Maximum number of initially filled cells */
export const MAX_INITIAL_CELLS = 7;

/** CSS custom properties for theming */
export const THEME = {
  colors: {
    bgPrimary: "#0a0e27",
    bgSecondary: "#1a1f3a",
    accentPrimary: "#00ff9f",
    accentSecondary: "#00d4ff",
    accentTertiary: "#ff006e",
    textPrimary: "#ffffff",
    textSecondary: "#a0aec0",
  },
  fonts: {
    display: "'Orbitron', sans-serif",
    body: "'Space Mono', monospace",
  },
} as const;
