/**
 * Core type definitions for Gravity Grid
 */

/**
 * Represents a single cell in the grid
 */
export interface Cell {
  /** Unique identifier in format "row-col" */
  id: string;
  
  /** Whether this cell contains a filled block */
  filled: boolean;
  
  /** Row position in grid (0-indexed) */
  row: number;
  
  /** Column position in grid (0-indexed) */
  col: number;
  
  /** Flag indicating this cell was just created (for spawn animation) */
  isNew?: boolean;
}

/**
 * 2D grid of cells
 */
export type Grid = Cell[][];

/**
 * Return type for useGravityGrid hook
 */
export interface UseGravityGridReturn {
  /** Current grid state */
  grid: Grid;
  
  /** Apply gravity and spawn new cell */
  applyGravity: () => void;
  
  /** Reset grid to initial random state */
  reset: () => void;
  
  /** Whether gravity animation is in progress */
  isAnimating: boolean;
}

/**
 * Props for GridCell component
 */
export interface GridCellProps {
  cell: Cell;
}

/**
 * Props for Grid component
 */
export interface GridProps {
  grid: Grid;
}

/**
 * Props for Controls component
 */
export interface ControlsProps {
  onApplyGravity: () => void;
  onReset: () => void;
  isAnimating: boolean;
}