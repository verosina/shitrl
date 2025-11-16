# Verdura – The Green Citadel of Tomorrow

A futuristic 3D interactive presentation showcasing Verdura, a smart city project integrating AI, renewables, and eco-tech.

## Team
- Avreen
- Khushal
- Rohan
- Nabonita
- Avrosina

## Project Link
https://joinlaunchpad.com/#/projects/6223/green-citadel-of-tomorrow

## Features

### 🎨 Interactive 3D Presentation
- **11 Slides** covering the complete Verdura vision
- **Real-time 3D Graphics** using Three.js and React Three Fiber
- **Dynamic Scene Changes** - Each slide features unique 3D visualizations:
  - Slide 1: Futuristic city flyover with buildings and greenery
  - Slide 2: Animated globe showing climate impact
  - Slide 3: Molecular structures representing nanotechnology
  - Slide 4-5: Tech icons for integrated systems
  - Slide 6-8: City models with sustainability features
  - Slide 9-10: Collaboration and roadmap visualizations
  - Slide 11: Final vision with global impact

### 🎮 Interactive Controls
- **Play/Pause** - Auto-advance through slides with timed transitions
- **Navigation** - Previous/Next buttons for manual control
- **3D Interaction** - Orbit, zoom, and pan the 3D scenes
- **Progress Tracking** - Visual progress bar showing presentation status

### 🎨 Design Features
- **Futuristic Aesthetic** - Dark gradient backgrounds with glowing elements
- **Color Palette**: 
  - Verdura Green (#10b981) - Primary eco theme
  - Blue (#3b82f6) - Technology and water
  - Gold (#f59e0b) - Energy and innovation
  - Purple (#8b5cf6) - Advanced materials
- **Smooth Animations** - Transitions, floating effects, and auto-rotation
- **Responsive Design** - Works on all screen sizes
- **Glass Morphism** - Modern backdrop blur effects

## Technology Stack

- **React** - UI framework
- **Three.js** - 3D graphics engine
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Tailwind CSS** - Utility-first styling
- **Google Fonts (Inter)** - Modern typography

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Usage

1. **Start the presentation**: Click the "Play" button to auto-advance through slides
2. **Manual navigation**: Use Previous/Next buttons to control the flow
3. **Interact with 3D**: Click and drag to rotate, scroll to zoom, right-click to pan
4. **Pause anytime**: Click "Pause" to stop auto-advancement

## Slide Structure

Each slide includes:
- **Title** - Main heading
- **Subtitle** - Supporting context
- **Content** - Detailed narration (30-60 seconds)
- **3D Visualization** - Unique scene matching the content
- **Duration** - Auto-advance timing

## Presentation Flow (8 minutes total)

1. **Intro** (30s) - City flyover introducing Verdura
2. **Problem** (45s) - Urban sustainability crisis visualization
3. **Background** (50s) - Scientific research and technology
4. **Hypothesis** (40s) - Integrated solution approach
5. **Methods** (35s) - Research methodology
6. **Results** (45s) - Key findings and validation
7. **Solution** (60s) - Five core technologies
8. **Sustainability** (50s) - Community and environmental impact
9. **Reflections** (40s) - Team learnings
10. **Next Steps** (45s) - Implementation roadmap
11. **Closing** (30s) - Call to action

## Customization

### Modify Slide Content
Edit the `slides` array in `src/App.js`:

```javascript
const slides = [
  {
    title: "Your Title",
    subtitle: "Your Subtitle",
    content: "Your content here...",
    duration: "30s"
  },
  // Add more slides...
];
```

### Change 3D Scenes
Modify the `sceneComponents` object in the `Scene3D` component:

```javascript
const sceneComponents = {
  0: <YourCustomComponent />,
  // Map slide index to 3D component
};
```

### Adjust Colors
Update `tailwind.config.js`:

```javascript
colors: {
  verdura: {
    green: '#10b981',
    blue: '#3b82f6',
    gold: '#f59e0b',
    purple: '#8b5cf6',
  }
}
```

## Performance Tips

- The 3D scenes use optimized geometries and materials
- Auto-rotation speed is set to 0.5 for smooth performance
- Stars are limited to 5000 for balance between beauty and performance
- Suspense boundaries prevent loading issues

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires WebGL support for 3D rendering.

## License

This project is part of the Launchpad initiative.

## Contact

For questions or collaboration:
- Project Page: https://joinlaunchpad.com/#/projects/6223/green-citadel-of-tomorrow

---

**Built with 💚 by the Verdura Team**
