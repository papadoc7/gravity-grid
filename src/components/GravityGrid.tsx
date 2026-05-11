/**
 * Main Gravity Grid application component
 */

import React from "react";
import { Header } from "./Header";
import { Grid } from "./Grid";
import { Controls } from "./Controls";
import { useGravityGrid } from "../hooks/useGravityGrid";
import { ANIMATION_DURATION } from "../constants/config";

/**
 * Root component for the Gravity Grid game
 */
export const GravityGrid: React.FC = () => {
  const { grid, applyGravity, reset, isAnimating } = useGravityGrid();

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <Header />
        <Grid grid={grid} />
        <Controls
          onApplyGravity={applyGravity}
          onReset={reset}
          isAnimating={isAnimating}
        />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Space+Mono:wght@400;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --bg-primary: #0a0e27;
          --bg-secondary: #1a1f3a;
          --accent-primary: #00ff9f;
          --accent-secondary: #00d4ff;
          --accent-tertiary: #ff006e;
          --text-primary: #ffffff;
          --text-secondary: #a0aec0;
          --shadow-glow: 0 0 30px rgba(0, 255, 159, 0.3);
          --shadow-strong: 0 0 60px rgba(0, 255, 159, 0.6);
        }

        body {
          font-family: 'Space Mono', monospace;
          background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1729 100%);
          min-height: 100vh;
          color: var(--text-primary);
          overflow-x: hidden;
        }

        .app-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
        }

        .app-container::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(0, 255, 159, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(0, 212, 255, 0.03) 0%, transparent 50%);
          pointer-events: none;
        }

        .content-wrapper {
          max-width: 600px;
          width: 100%;
          position: relative;
          z-index: 1;
        }

        .header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .title {
          font-family: 'Orbitron', sans-serif;
          font-size: 3.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          filter: drop-shadow(0 0 20px rgba(0, 255, 159, 0.5));
        }

        .icon {
          width: 2.5rem;
          height: 2.5rem;
          color: var(--accent-primary);
          animation: sparkle 2s ease-in-out infinite;
        }

        @keyframes sparkle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.2); }
        }

        .subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.3em;
          font-weight: 700;
        }

        .grid-container {
          perspective: 1000px;
          margin-bottom: 2rem;
        }

        .grid {
          background: rgba(26, 31, 58, 0.4);
          border: 2px solid rgba(0, 255, 159, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          display: inline-block;
          width: 100%;
          box-shadow: 
            0 0 40px rgba(0, 255, 159, 0.1),
            inset 0 0 60px rgba(0, 212, 255, 0.05);
          backdrop-filter: blur(10px);
        }

        .grid-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .grid-row:last-child {
          margin-bottom: 0;
        }

        .cell {
          width: calc(25% - 0.75rem);
          aspect-ratio: 1;
          background: rgba(10, 14, 39, 0.6);
          border: 2px solid rgba(0, 255, 159, 0.1);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all ${ANIMATION_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1);
          overflow: hidden;
        }

        .cell::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 4px;
          height: 4px;
          background: rgba(0, 255, 159, 0.1);
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }

        .cell.filled {
          background: linear-gradient(135deg, 
            rgba(0, 255, 159, 0.2) 0%, 
            rgba(0, 212, 255, 0.2) 100%);
          border-color: var(--accent-primary);
          box-shadow: 
            0 0 20px rgba(0, 255, 159, 0.4),
            inset 0 0 20px rgba(0, 255, 159, 0.1);
        }

        .cell.filled.new {
          animation: cellSpawn ${ANIMATION_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes cellSpawn {
          0% {
            transform: scale(0) rotate(180deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.3) rotate(90deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        .cell-inner {
          width: 70%;
          height: 70%;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          border-radius: 6px;
          position: relative;
          animation: pulse 2s ease-in-out infinite;
          box-shadow: 0 0 15px rgba(0, 255, 159, 0.6);
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 15px rgba(0, 255, 159, 0.6);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 25px rgba(0, 255, 159, 0.8);
          }
        }

        .cell-glow {
          position: absolute;
          top: 10%;
          left: 10%;
          width: 40%;
          height: 40%;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          filter: blur(4px);
        }

        .controls {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        .btn {
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          padding: 1rem 2rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          position: relative;
          overflow: hidden;
        }

        .btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .btn:hover::before {
          width: 300px;
          height: 300px;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          color: var(--bg-primary);
          box-shadow: 0 4px 20px rgba(0, 255, 159, 0.4);
        }

        .btn-primary:hover:not(:disabled) {
          box-shadow: 0 6px 30px rgba(0, 255, 159, 0.6);
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: rgba(26, 31, 58, 0.8);
          color: var(--accent-primary);
          border: 2px solid var(--accent-primary);
          box-shadow: 0 4px 20px rgba(0, 255, 159, 0.2);
        }

        .btn-secondary:hover:not(:disabled) {
          background: rgba(0, 255, 159, 0.1);
          box-shadow: 0 6px 30px rgba(0, 255, 159, 0.3);
          transform: translateY(-2px);
        }

        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .btn:active:not(:disabled) {
          transform: translateY(0);
        }

        @media (max-width: 640px) {
          .title {
            font-size: 2rem;
          }

          .icon {
            width: 1.5rem;
            height: 1.5rem;
          }

          .grid {
            padding: 1rem;
          }

          .grid-row {
            gap: 0.5rem;
            margin-bottom: 0.5rem;
          }

          .cell {
            width: calc(25% - 0.375rem);
          }

          .controls {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default GravityGrid;
