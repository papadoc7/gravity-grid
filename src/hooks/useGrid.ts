import { useState } from "react";
import type { Grid } from "../types/grid";


const SIZE = 4;

const createEmptyGrid = (): Grid =>
  Array.from({ length: SIZE }, (_, row) =>
    Array.from({ length: SIZE }, (_, col) => ({
      id: `${row}-${col}`,
      filled: false,
    })),
  );

const getRandomEmptyCell = (grid: Grid) => {
  const emptyCells = grid.flat().filter((c) => !c.filled);
  if (!emptyCells.length) return null;
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
};

const cloneGrid = (grid: Grid): Grid =>
  grid.map((row) => row.map((c) => ({ ...c })));

export const useGrid = () => {
  const [grid, setGrid] = useState<Grid>(() => {
    const g = createEmptyGrid();

    // initialize with random filled cells
    for (let i = 0; i < 4; i++) {
      const cell = getRandomEmptyCell(g);
      if (cell) cell.filled = true;
    }

    return g;
  });

  const applyGravity = () => {
    setGrid((prev) => {
      const newGrid = createEmptyGrid();

      for (let col = 0; col < SIZE; col++) {
        let pointer = SIZE - 1;

        for (let row = SIZE - 1; row >= 0; row--) {
          if (prev[row][col].filled) {
            newGrid[pointer][col].filled = true;
            pointer--;
          }
        }
      }

      const randomCell = getRandomEmptyCell(newGrid);
      if (randomCell) randomCell.filled = true;

      return cloneGrid(newGrid);
    });
  };

  return { grid, applyGravity };
};
