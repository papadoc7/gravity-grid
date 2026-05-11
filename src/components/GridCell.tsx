/**
 * Individual cell component for the gravity grid
 */

import React from "react";
import type { GridCellProps } from "../types/grid";

/**
 * Renders a single cell in the grid
 * Shows filled state with glow effects and animations
 */
export const GridCell: React.FC<GridCellProps> = ({ cell }) => {
  return (
    <div
      className={`cell ${cell.filled ? "filled" : "empty"} ${cell.isNew ? "new" : ""}`}
      data-row={cell.row}
      data-col={cell.col}
    >
      {cell.filled && (
        <div className="cell-inner">
          <div className="cell-glow" />
        </div>
      )}
    </div>
  );
};
