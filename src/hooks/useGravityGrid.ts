/**
 * Custom hook for managing gravity grid game logic
 */

import { useState, useCallback } from "react";
import type { Grid, UseGravityGridReturn } from "../types/grid";
import {
  createEmptyGrid,
  initializeGrid,
  getRandomInt,
  findEmptyCells,
  getFilledCellsInColumn,
} from "../utils/gridUtils";
import { GRID_SIZE, ANIMATION_DURATION } from "../constants/config";

/**
 * Hook that manages the gravity grid state and operations
 *
 * @returns Object containing grid state, actions, and animation status
 */
export const useGravityGrid = (): UseGravityGridReturn => {
  const [grid, setGrid] = useState<Grid>(initializeGrid);
  const [isAnimating, setIsAnimating] = useState(false);

  /**
   * Apply gravity to all cells and spawn a new random cell
   * Cells fall to the bottom of their column
   */
  const applyGravity = useCallback(() => {
    // Prevent overlapping animations
    if (isAnimating) return;

    setIsAnimating(true);

    setGrid((prevGrid) => {
      const newGrid = createEmptyGrid();

      // Process each column independently
      for (let col = 0; col < GRID_SIZE; col++) {
        // Get all filled cells in this column
        const filledCells = getFilledCellsInColumn(prevGrid, col);

        // Place filled cells at the bottom, working upward
        let bottomRow = GRID_SIZE - 1;
        for (let i = filledCells.length - 1; i >= 0; i--) {
          newGrid[bottomRow][col] = {
            ...filledCells[i],
            row: bottomRow,
            filled: true,
            isNew: false,
          };
          bottomRow--;
        }
      }

      // Find all empty cells after gravity is applied
      const emptyCells = findEmptyCells(newGrid);

      // Spawn a new filled cell in a random empty position
      if (emptyCells.length > 0) {
        const randomIndex = getRandomInt(emptyCells.length);
        const { row, col } = emptyCells[randomIndex];
        newGrid[row][col].filled = true;
        newGrid[row][col].isNew = true; // Flag for spawn animation
      }

      return newGrid;
    });

    // Reset animation state after animation completes
    setTimeout(() => {
      setIsAnimating(false);

      // Clear the isNew flag after spawn animation finishes
      setGrid((prevGrid) =>
        prevGrid.map((row) => row.map((cell) => ({ ...cell, isNew: false }))),
      );
    }, ANIMATION_DURATION);
  }, [isAnimating]);

  /**
   * Reset the grid to a new random initial state
   */
  const reset = useCallback(() => {
    // Prevent reset during animation
    if (isAnimating) return;

    setGrid(initializeGrid());
  }, [isAnimating]);

  return {
    grid,
    applyGravity,
    reset,
    isAnimating,
  };
};
