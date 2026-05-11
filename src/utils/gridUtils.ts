/**
 * Utility functions for grid operations
 */

import type { Grid, Cell } from "../types/grid";
import {
  GRID_SIZE,
  MIN_INITIAL_CELLS,
  MAX_INITIAL_CELLS,
} from "../constants/config";

/**
 * Generate random integer between 0 (inclusive) and max (exclusive)
 */
export const getRandomInt = (max: number): number => {
  return Math.floor(Math.random() * max);
};

/**
 * Create an empty 4x4 grid with all cells unfilled
 */
export const createEmptyGrid = (): Grid => {
  return Array.from({ length: GRID_SIZE }, (_, row) =>
    Array.from({ length: GRID_SIZE }, (_, col) => ({
      id: `${row}-${col}`,
      filled: false,
      row,
      col,
    })),
  );
};

/**
 * Initialize grid with random filled cells
 * @returns Grid with 3-7 randomly positioned filled cells
 */
export const initializeGrid = (): Grid => {
  const grid = createEmptyGrid();

  // Determine number of initially filled cells
  const numFilledCells =
    getRandomInt(MAX_INITIAL_CELLS - MIN_INITIAL_CELLS + 1) + MIN_INITIAL_CELLS;

  // Generate unique random positions
  const positions = new Set<string>();
  while (positions.size < numFilledCells) {
    const row = getRandomInt(GRID_SIZE);
    const col = getRandomInt(GRID_SIZE);
    positions.add(`${row}-${col}`);
  }

  // Mark cells as filled
  positions.forEach((pos) => {
    const [row, col] = pos.split("-").map(Number);
    grid[row][col].filled = true;
  });

  return grid;
};

/**
 * Find all empty cells in the grid
 */
export const findEmptyCells = (
  grid: Grid,
): Array<{ row: number; col: number }> => {
  const emptyCells: Array<{ row: number; col: number }> = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (!grid[row][col].filled) {
        emptyCells.push({ row, col });
      }
    }
  }

  return emptyCells;
};

/**
 * Get all filled cells in a specific column
 */
export const getFilledCellsInColumn = (grid: Grid, col: number): Cell[] => {
  const filledCells: Cell[] = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    if (grid[row][col].filled) {
      filledCells.push({ ...grid[row][col] });
    }
  }

  return filledCells;
};

/**
 * Count total filled cells in grid
 */
export const countFilledCells = (grid: Grid): number => {
  return grid.flat().filter((cell) => cell.filled).length;
};

/**
 * Check if grid is completely full
 */
export const isGridFull = (grid: Grid): boolean => {
  return countFilledCells(grid) === GRID_SIZE * GRID_SIZE;
};
