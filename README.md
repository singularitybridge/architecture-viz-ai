# AI Architecture Visualizer 🎨

An elegant 3D visualization system for AI agents and system architecture built with Next.js 15, React Three Fiber, and TypeScript.

## 🌟 Features

- **Interactive 3D Visualization**: Explore AI agent architectures in immersive 3D space
- **Real-time Interactions**: Click nodes to select, hover for highlights, orbit camera controls
- **Multiple Node Types**: AI Agents, Web Apps, Mobile Apps, APIs, Databases, CRM, Analytics
- **Animated Connections**: Curved connection lines with flow animations
- **Details Panel**: View comprehensive node information and metrics
- **Sidebar Controls**: Toggle grid, labels, and view statistics
- **Clean Design**: Modern, flat aesthetic following shadcn/ui patterns

## 🚀 Tech Stack

- **Next.js 15.1.1** - React framework with App Router
- **React Three Fiber 8.15** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Three.js 0.161** - 3D graphics library
- **Zustand 5.0** - Lightweight state management
- **Tailwind CSS 3.4** - Utility-first styling
- **TypeScript 5.7** - Type safety

## 📁 Project Structure

```
architecture-viz-ai/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page with 3D scene
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── Scene3D.tsx         # Main 3D canvas
│   ├── SceneNode.tsx       # Individual node component
│   ├── ConnectionLine.tsx  # Connection lines between nodes
│   ├── SceneLighting.tsx   # Three-point lighting setup
│   ├── Header.tsx          # Top header bar
│   ├── Sidebar.tsx         # Left sidebar with controls
│   └── DetailsPanel.tsx    # Floating node details panel
├── store/
│   └── use-scene-store.ts  # Zustand store for scene state
├── types/
│   └── index.ts            # TypeScript type definitions
├── lib/
│   ├── utils.ts            # Utility functions (cn)
│   └── demo-data.ts        # Sample scene configuration
└── public/                 # Static assets
```

## 🎮 Controls

### Mouse
- **Left Click + Drag**: Orbit camera around scene
- **Right Click + Drag**: Pan camera horizontally/vertically
- **Scroll**: Zoom in/out
- **Click Node**: Select node and show details panel
- **Click Empty Space**: Deselect node

### UI
- **Show/Hide Grid**: Toggle grid plane visibility
- **Show/Hide Labels**: Toggle node label visibility
- **Node Selection**: Click connected nodes in details panel to navigate

## 🎨 Design System

### Color Palette

**Node Types:**
- **AI Agents**: `#3b82f6` (blue-500) - Icosahedron shape with glow
- **Web Apps**: `#8b5cf6` (violet-500)
- **Mobile Apps**: `#ec4899` (pink-500)
- **APIs**: `#06b6d4` (cyan-500)
- **Databases**: `#10b981` (emerald-500)
- **CRM**: `#f59e0b` (amber-500)
- **Analytics**: `#6366f1` (indigo-500)

**UI Colors:**
- Background: `#0f172a` (slate-950)
- Panels: `#1e293b` (slate-900)
- Borders: `#334155` (slate-700)
- Text: `#f1f5f9` (slate-100)

### 3D Scene

**Lighting:**
- Key light from top-right
- Fill light from left to soften shadows
- Rim light from behind for edge definition
- Ambient light for base visibility
- Linear fog for depth perception

**Geometry:**
- **AI Agents**: Icosahedron (20-sided) with wireframe overlay and floating animation
- **Systems**: Rounded boxes with solid colors
- **Connections**: Curved bezier tubes with optional flow animation

## 🛠️ Development

### Prerequisites
- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📊 Scene Configuration

Scenes are defined using a JSON configuration format:

```typescript
interface SceneConfig {
  nodes: Node[];
  connections: Connection[];
}

interface Node {
  id: string;
  label: string;
  type: 'ai-agent' | 'web-app' | 'mobile-app' | 'api' | 'database' | 'crm' | 'analytics' | 'custom';
  position: { x: number; y: number; z: number };
  connections: string[];
  metadata?: {
    status?: 'online' | 'offline' | 'idle';
    description?: string;
    metrics?: Record<string, any>;
  };
}
```

### Example Configuration

See `lib/demo-data.ts` for a complete example showing:
- 2 AI agents (Customer Support, Analytics)
- 6 connected systems (Web, Mobile, API, Database, CRM, Analytics Platform)
- 10 connections with bidirectional data flow

## 🎯 Use Cases

- **AI Integration Demos**: Visualize how AI agents integrate into existing systems
- **System Architecture Presentations**: Present technical architecture to stakeholders
- **Customer Onboarding**: Show potential customers how AI will fit into their stack
- **Planning Sessions**: Explore different integration scenarios interactively
- **Documentation**: Generate visual architecture diagrams

## 🚀 Future Enhancements

- [ ] Custom node positioning via drag-and-drop
- [ ] Export scene as PNG/SVG
- [ ] Import/export scene configurations
- [ ] Animation timeline for data flow
- [ ] Performance metrics overlay
- [ ] Multiple scene presets
- [ ] Camera position bookmarks
- [ ] Auto-layout algorithms (force-directed, hierarchical)

## 📝 Implementation Details

### State Management
- **Zustand store** manages global scene state
- Node selection, hover states, and UI toggles
- Configuration loading and updates

### 3D Rendering
- **React Three Fiber** for declarative 3D
- **@react-three/drei** for helpers (OrbitControls, Grid, Text, Line)
- **Three.js** as the underlying WebGL engine

### Performance
- Instanced rendering ready for 100+ nodes
- Optimized animations using `useFrame` hook
- Efficient state updates with Zustand

## 📚 Related Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Manual](https://threejs.org/manual/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)

## 🤝 Contributing

This is a custom project for visualizing AI agent architectures. Feel free to fork and customize for your needs.

## 📄 License

MIT License - feel free to use this in your projects.

---

Built with ❤️ using Next.js, React Three Fiber, and modern web technologies.
