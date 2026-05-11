# Gravity Grid - Project Structure

## Overview
A React-based interactive grid game where filled cells fall to the bottom due to "gravity" and new cells spawn randomly.

## Architecture

### Component Hierarchy
```
GravityGrid (Main App)
├── Header
│   ├── Title with Icon
│   └── Subtitle
├── GridContainer
│   └── Grid
│       └── GridCell (16 instances - 4x4)
└── Controls
    ├── Apply Gravity Button
    └── Reset Button
```

## Core Files

### `/src/components/`

#### `GravityGrid.tsx` (Main Component)
- **Purpose**: Root component, orchestrates entire app
- **Responsibilities**: 
  - Manages overall layout and styling
  - Integrates hooks and child components
  - Handles global animations and theme

#### `GridCell.tsx` (Presentational Component)
- **Purpose**: Renders individual cell
- **Props**: `cell: Cell`
- **Responsibilities**:
  - Visual representation of cell state
  - Animation for filled/empty states
  - Glow effects for filled cells

---

### `/src/hooks/`

#### `useGravityGrid.ts`
- **Purpose**: Core game logic hook
- **Returns**: 
  ```typescript
  {
    grid: Grid;
    applyGravity: () => void;
    reset: () => void;
    isAnimating: boolean;
  }
  ```
- **Responsibilities**:
  - Grid state management
  - Gravity physics simulation
  - Random cell generation
  - Animation state tracking

---

### `/src/types/`

#### `grid.types.ts`
```typescript
interface Cell {
  id: string;          // Unique identifier "row-col"
  filled: boolean;     // Whether cell contains a block
  row: number;         // Row position (0-3)
  col: number;         // Column position (0-3)
  isNew?: boolean;     // Flag for spawn animation
}

type Grid = Cell[][];  // 4x4 matrix of cells
```

---

### `/src/utils/`

#### `gridUtils.ts`
- **Functions**:
  - `createEmptyGrid()`: Initialize 4x4 grid with empty cells
  - `initializeGrid()`: Create grid with random filled cells
  - `getRandomInt(max: number)`: Generate random integer

---

### `/src/constants/`

#### `config.ts`
```typescript
export const GRID_SIZE = 4;
export const ANIMATION_DURATION = 600; // milliseconds
export const MIN_INITIAL_CELLS = 3;
export const MAX_INITIAL_CELLS = 7;
```

---

## State Management

### Grid State
- **Location**: `useGravityGrid` hook
- **Type**: `Grid` (4x4 Cell matrix)
- **Updates**: Immutable state updates using spread operators

### Animation State
- **Location**: `useGravityGrid` hook
- **Type**: `boolean`
- **Purpose**: Prevents overlapping gravity operations

---

## Key Algorithms

### Gravity Algorithm
1. **Column-wise processing**: Each column independently
2. **Collect filled cells**: Scan top to bottom
3. **Stack at bottom**: Place filled cells starting from bottom row
4. **Spawn new cell**: Random empty position after gravity applied

```typescript
// Pseudocode
for each column:
  filledCells = collect all filled cells in column
  bottomRow = GRID_SIZE - 1
  
  for each filledCell (bottom to top):
    place cell at bottomRow
    bottomRow--
  
emptyCells = find all empty positions
randomEmpty = pick random from emptyCells
mark randomEmpty as filled and new
```

---

## Styling Approach

### Theme
- **Aesthetic**: Cyberpunk/Neon with dark background
- **Colors**:
  - Primary Accent: `#00ff9f` (Neon Green)
  - Secondary Accent: `#00d4ff` (Cyan)
  - Tertiary Accent: `#ff006e` (Pink)
  - Background: Dark navy gradients
  
### Typography
- **Display**: Orbitron (900) - Futuristic headers
- **Body**: Space Mono (400, 700) - Technical monospace

### Animations
- **Cell Fall**: 600ms cubic-bezier(0.34, 1.56, 0.64, 1)
- **Cell Spawn**: Scale + rotation entrance
- **Pulse**: Continuous glow animation on filled cells

---

## Component Separation (Recommended for larger app)

If you want to split into multiple files:

```
src/
├── components/
│   ├── GravityGrid.tsx       # Main app
│   ├── GridCell.tsx           # Individual cell
│   ├── Grid.tsx               # Grid container
│   ├── Header.tsx             # Title section
│   └── Controls.tsx           # Button controls
├── hooks/
│   └── useGravityGrid.ts      # Game logic
├── types/
│   └── grid.types.ts          # TypeScript interfaces
├── utils/
│   └── gridUtils.ts           # Helper functions
├── constants/
│   └── config.ts              # App constants
└── styles/
    └── theme.ts               # CSS variables/theme
```

---

## Future Enhancements

### Potential Features
1. **Score tracking**: Count successful gravity applications
2. **Combo system**: Bonus for multiple cells falling
3. **Game over**: When grid fills completely
4. **Difficulty levels**: Different grid sizes (5x5, 6x6)
5. **Color variants**: Different colors for different cell "types"
6. **Sound effects**: Audio feedback for actions
7. **Undo/Redo**: History management
8. **Local storage**: Save/load game state

### Performance Optimizations
- `React.memo()` for GridCell component
- `useMemo()` for expensive grid calculations
- Virtual scrolling for larger grids
- Web Workers for complex physics simulations

---

## Testing Strategy

### Unit Tests
- `gridUtils.ts`: Pure functions
- `useGravityGrid.ts`: Hook logic with React Testing Library

### Integration Tests
- User interactions (button clicks)
- Animation completion
- State updates

### E2E Tests
- Complete game flow
- Edge cases (full grid, empty grid)

---

## Development Workflow

1. **Start**: Clone and `npm install`
2. **Run**: `npm run dev`
3. **Build**: `npm run build`
4. **Test**: `npm test`
5. **Lint**: `npm run lint`

---

## Dependencies

### Core
- `react` ^18.0.0
- `react-dom` ^18.0.0

### UI
- `lucide-react` - Icon library

### Dev Dependencies
- `typescript` ^5.0.0
- `vite` - Build tool
- `@types/react`
- `@types/react-dom`

---

## Browser Compatibility
- Chrome/Edge: 90+
- Firefox: 88+
- Safari: 14+
- Mobile: iOS 14+, Android Chrome 90+