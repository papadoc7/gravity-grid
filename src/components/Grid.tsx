/**
 * Grid container component
 */

import React from "react";
import { GridCell } from "./GridCell";
import type { GridProps } from "../types/grid";

/**
 * Renders the 4x4 grid of cells
 */
export const Grid: React.FC<GridProps> = ({ grid }) => {
  return (
    <div className="grid-container">
      <div className="grid">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="grid-row">
            {row.map((cell) => (
              <GridCell key={cell.id} cell={cell} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
