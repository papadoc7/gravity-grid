/**
 * Control buttons component
 */

import React from "react";
import type { ControlsProps } from "../types/grid";

/**
 * Buttons for controlling the game (Apply Gravity and Reset)
 */
export const Controls: React.FC<ControlsProps> = ({
  onApplyGravity,
  onReset,
  isAnimating,
}) => {
  return (
    <div className="controls">
      <button
        onClick={onApplyGravity}
        disabled={isAnimating}
        className="btn btn-primary"
      >
        {isAnimating ? "Falling..." : "Apply Gravity"}
      </button>
      <button
        onClick={onReset}
        disabled={isAnimating}
        className="btn btn-secondary"
      >
        Reset
      </button>
    </div>
  );
};
