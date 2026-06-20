# DRISHTI - 3D Aircraft Health Twin

A modern React + Tailwind CSS application for visualizing and managing aircraft structural defects in a 3D environment.

## Overview

DRISHTI is a production-ready React application that converts a vanilla JavaScript 3D aircraft visualization tool into a modern, maintainable, and scalable web application. It features:

- **3D Aircraft Visualization** using Three.js with OrbitControls
- **Interactive Defect Markers** with severity-based styling
- **Real-time Filtering** by defect type
- **Raycasting & Interaction** for selecting and adding defects
- **Glassmorphic UI** with Tailwind CSS
- **State Management** using Zustand
- **TypeScript** for type safety

## Project Structure

```
src/
├── components/          # React components
│   ├── App.tsx         # Main application component
│   ├── ThreeCanvas.tsx # 3D canvas wrapper
│   ├── FilterPanel.tsx # Defect filter panel
│   ├── InfoCard.tsx    # Defect information display
│   ├── Badges.tsx      # UI badge components
│   └── Header.tsx      # Application header
├── hooks/              # Custom React hooks
│   └── useThreeScene.ts # Three.js scene initialization hook
├── store/              # State management (Zustand)
│   └── defectStore.ts  # Defect state store
├── types/              # TypeScript type definitions
│   └── defects.ts      # Defect-related types
├── utils/              # Utility functions
│   └── colors.ts       # Color and helper utilities
├── main.tsx            # Application entry point
└── index.css           # Global styles + Tailwind

public/
└── models/             # 3D models (GLB files)
    └── 747_lufthansa.glb

Configuration Files:
- vite.config.ts        # Vite build configuration
- tailwind.config.js    # Tailwind CSS configuration
- tsconfig.json         # TypeScript configuration
- package.json          # Project dependencies
```

## Features

### 1. 3D Scene Management
- Scene initialization with proper lighting and camera setup
- Automatic model loading and scaling
- OrbitControls for intuitive 3D navigation
- Auto-rotation with manual control override

### 2. Defect System
- **Defect Types**: Dent, Rupture, Fastener Damage
- **Severity Levels**: Low, Medium, High
- **Position Tracking**: X, Y, Z coordinates in 3D space
- **Metadata**: Name, description, detection date

### 3. UI Components
- **Filter Panel**: Filter defects by type with real-time counts
- **Info Card**: Display selected defect details with edit/remove options
- **Add Defect Dialog**: Create new defects via double-click + form
- **Header**: Branding and application title
- **Badges**: Visual indicators for defect types and severity

### 4. Styling
- Dark theme with glassmorphic effects
- Tailwind CSS utility classes
- Smooth animations and transitions
- Responsive design

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Place your 3D model:
   - Add `747_lufthansa.glb` to `public/models/`

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Configuration

### Tailwind CSS
Customize theme in `tailwind.config.js`. Extended colors and animations are defined for:
- Dark mode colors (`dark-bg`, `dark-card`, `dark-border`)
- Pulsing ring animation for defect markers

### Three.js Scene
Modify scene properties in `src/hooks/useThreeScene.ts`:
- Camera position and FOV
- Lighting setup
- Renderer settings
- Auto-rotation speed

### Defect Data
Update initial defects in `src/store/defectStore.ts`. The store uses Zustand for state management with the following methods:
- `addDefect()`: Add new defect
- `removeDefect()`: Remove defect by ID
- `setSelectedDefect()`: Select defect for viewing
- `setActiveFilter()`: Filter by type
- `getFilteredDefects()`: Get filtered list

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- RequestAnimationFrame for smooth 60 FPS rendering
- Efficient raycasting for object selection
- Lazy loading of 3D models
- CSS animations for UI elements

## Future Enhancements

- [ ] Defect editing and persistence
- [ ] Export/import defect data
- [ ] Advanced analytics dashboard
- [ ] Multi-aircraft support
- [ ] Real-time collaboration
- [ ] Mobile responsive touch controls
- [ ] VR support

## License

MIT

## Support

For issues or suggestions, please open an issue in the repository.
