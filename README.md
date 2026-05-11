# 🌌 Gravity Grid

An interactive 4x4 grid game where filled cells obey gravity, falling to the bottom of their columns, while new cells spawn randomly with each action.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18.3-61dafb)

## ✨ Features

- **Physics Simulation**: Cells fall to the bottom of their column when gravity is applied
- **Random Generation**: New cells spawn in random empty positions
- **Smooth Animations**: 600ms transitions with easing functions
- **Cyberpunk Aesthetic**: Neon-themed UI with glowing effects
- **Responsive Design**: Works on desktop and mobile devices
- **Type-Safe**: Built with TypeScript for reliability
- **Modular Architecture**: Clean separation of concerns

## 🎮 How It Works

1. **Initial State**: Grid starts with 3-7 randomly placed filled cells
2. **Apply Gravity**: Click the button to make cells fall to the bottom
3. **New Cell Spawns**: A new filled cell appears in a random empty position
4. **Repeat**: Continue applying gravity and watch the grid evolve
5. **Reset**: Start over with a new random configuration

## 🏗️ Architecture

### Project Structure

```
gravity-grid/
├── src/
│   ├── components/
│   │   ├── GravityGrid.tsx    # Main app component
│   │   ├── Grid.tsx            # Grid container
│   │   ├── GridCell.tsx        # Individual cell
│   │   ├── Header.tsx          # Title and subtitle
│   │   └── Controls.tsx        # Action buttons
│   ├── hooks/
│   │   └── useGravityGrid.ts   # Core game logic
│   ├── types/
│   │   └── grid.ts       # TypeScript definitions
│   ├── utils/
│   │   └── gridUtils.ts        # Helper functions
│   ├── constants/
│   │   └── config.ts           # App constants
│   └── main.tsx                # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Key Components

#### `useGravityGrid` Hook
The brain of the application. Manages:
- Grid state (4x4 matrix of cells)
- Gravity application logic
- Random cell spawning
- Animation state tracking

#### `GridCell` Component
Presentational component for individual cells:
- Shows filled/empty state
- Displays glow effects
- Handles spawn animations

#### Utility Functions
- `createEmptyGrid()`: Initialize empty 4x4 grid
- `initializeGrid()`: Create grid with random filled cells
- `findEmptyCells()`: Locate available positions
- `getFilledCellsInColumn()`: Extract filled cells per column

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd gravity-grid

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Type-check
npm run type-check

# Build
npm run build

# Preview production build
npm run preview
```

## 🎨 Design Philosophy

### Aesthetic: Cyberpunk/Neon
- **Colors**: Electric green (#00ff9f), cyan (#00d4ff), dark navy backgrounds
- **Typography**: Orbitron (display), Space Mono (body)
- **Animations**: Smooth cubic-bezier easing with spring effects
- **Effects**: Glowing borders, pulsing fills, spawn explosions

### Why This Design?
- **Memorable**: Distinctive visual identity
- **Functional**: Clear state visualization (filled vs empty)
- **Engaging**: Satisfying animations and interactions
- **Modern**: Contemporary web aesthetics

## 🔧 Customization

### Change Grid Size

Edit `constants/config.ts`:
```typescript
export const GRID_SIZE = 6; // 6x6 grid
```

### Adjust Animation Speed

```typescript
export const ANIMATION_DURATION = 400; // Faster (ms)
```

### Modify Colors

Update CSS custom properties in `GravityGrid.tsx`:
```css
:root {
  --accent-primary: #ff00ff; /* Purple */
  --accent-secondary: #00ffff; /* Cyan */
}
```

## 🧪 Testing Ideas

### Unit Tests
```typescript
// gridUtils.test.ts
describe('gridUtils', () => {
  it('creates empty 4x4 grid', () => {
    const grid = createEmptyGrid();
    expect(grid).toHaveLength(4);
    expect(grid[0]).toHaveLength(4);
  });
});
```

### Integration Tests
```typescript
// useGravityGrid.test.ts
it('applies gravity correctly', () => {
  const { result } = renderHook(() => useGravityGrid());
  
  act(() => {
    result.current.applyGravity();
  });
  
  // Assert cells fell to bottom
});
```

## 📈 Future Enhancements

- [ ] Score tracking system
- [ ] Game over state (grid full)
- [ ] Multiple grid sizes (5x5, 6x6)
- [ ] Color-coded cell types
- [ ] Sound effects
- [ ] Undo/Redo functionality
- [ ] Local storage persistence
- [ ] Multiplayer mode
- [ ] Power-ups and special cells
- [ ] Leaderboard

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project however you'd like!

## 🙏 Acknowledgments

- Design inspired by retro-futuristic aesthetics
- Built with modern React patterns
- Powered by Vite for lightning-fast development

---

**Made with ⚡**

*Enjoy watching the cells fall!*