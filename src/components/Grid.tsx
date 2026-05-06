import React from "react";
import type { Grid as GridType } from "../types/grid";
import { Cell } from "./Cell";

export const Grid: React.FC<{ grid: GridType }> = ({ grid }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 70px)",
        gap: 8,
        background: "#e5e7eb",
        padding: 10,
        borderRadius: 8,
      }}
    >
      {grid.map((row, rIdx) =>
        row.map((cell, cIdx) => <Cell key={`${rIdx}-${cIdx}`} cell={cell} />),
      )}
    </div>
  );
};
