import React from "react";
import { useGrid } from "../hooks/useGrid";
import { Grid } from "./Grid";
import { Controls } from "./Controls";

export const GridLayout: React.FC = () => {
  const { grid, applyGravity } = useGrid();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>Gravity Grid</h1>
      <Grid grid={grid} />
      <Controls onStep={applyGravity} />
    </div>
  );
};
