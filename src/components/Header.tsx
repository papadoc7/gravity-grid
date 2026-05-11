/**
 * Header component with title and subtitle
 */

import React from "react";
import { Sparkles } from "lucide-react";

/**
 * App header with animated icon and title
 */
export const Header: React.FC = () => {
  return (
    <header className="header">
      <h1 className="title">
        <Sparkles className="icon" />
        Gravity Grid
      </h1>
      <p className="subtitle">Watch cells fall and multiply</p>
    </header>
  );
};
