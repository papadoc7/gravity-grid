import React from "react";

export const Controls: React.FC<{ onStep: () => void }> = ({ onStep }) => {
  return (
    <button
      onClick={onStep}
      style={{
        marginTop: 20,
        padding: "10px 16px",
        backgroundColor: "black",
        color: "white",
        border: "none",
        borderRadius: 6,
        cursor: "pointer",
      }}
    >
      Apply Gravity
    </button>
  );
};
