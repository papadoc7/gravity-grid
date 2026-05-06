import React from "react";
import type { Cell as CellType } from "../types/grid";

export const Cell: React.FC<{ cell: CellType }> = ({ cell }) => {
  return (
    <div
      style={{
        width: 70,
        height: 70,
        border: "1px solid #333",
        backgroundColor: cell.filled ? "#2563eb" : "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
      }}
    />
  );
};
