# Monis Interactive Workspace

An interactive workspace configurator built for **monis.rent** — allowing users to visually build and customize their ideal workspace setup before renting it.

Instead of browsing a traditional product catalog, users can create a personalized workspace by adding desks, chairs, monitors, lamps, plants, and more directly onto a visual canvas.

---

# Live Demo

https://interactive-workspace-gamma.vercel.app/

---

# GitHub Repository

https://github.com/agusnovi/interactive-workspace

---

# Tech Stack

- Next.js 16
- React
- TypeScript
- TailwindCSS
- Zustand
- Framer Motion
- Vercel

---

# Features

- Interactive workspace canvas
- Drag & drop workspace items
- Resize / scale items
- Multiple items support
- Layered PNG rendering system
- Responsive desktop & mobile experience
- Mobile bottom sheet customization
- Workspace summary & grouped cart
- Smooth animations & transitions
- Glassmorphism UI

---

# Overall Approach

The main goal of this project was to create a workspace rental experience that feels playful, visual, and interactive instead of behaving like a traditional ecommerce catalog.

I decided to use a layered 2D rendering approach using transparent PNG assets. This allowed for:

- Faster rendering performance
- Better responsiveness on mobile devices
- Simpler interaction handling
- Easier positioning and animation management

The workspace is built using a deterministic layer system where every object category (desk, chair, monitor, lamp, plant) has its own positioning and rendering configuration.

State management is handled using Zustand, supporting:
- multiple item instances
- drag interactions
- scaling
- grouped cart summaries
- selection state

Animations were implemented with Framer Motion.

---

# Architecture Decisions

## Layer-Based Rendering

Each workspace item is rendered as an independent draggable layer on top of the base room scene.

This made it possible to:
- support multiple items
- dynamically reorder layers
- scale objects individually and delete objects

---

## Responsive UX

The application uses different interaction patterns for desktop and mobile:

### Desktop
- persistent sidebar
- floating workspace summary

### Mobile
- bottom sheet customization panel
- compact floating action bar
- touch-friendly controls

---

## Performance Considerations

To keep interactions smooth:
- assets are optimized PNG layers
- rendering logic is lightweight
- animations are GPU-friendly

---

# Local Development

Install dependencies:

```bash
npm install