# 🎨 Festivity - Creative Design Studio

<div align="center">

![Festivity Logo](https://img.shields.io/badge/Festivity-Creative%20Studio-E31C25?style=for-the-badge&logo=adobe&logoColor=white)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A premium, visually stunning creative agency website showcasing cutting-edge web design, animations, and 3D graphics.**

[Live Demo](#) • [Features](#-features) • [Installation](#-installation) • [Technologies](#-technologies) • [Architecture](#-architecture)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Technologies](#-technologies)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Customization](#-customization)
- [Browser Support](#-browser-support)
- [Performance](#-performance)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**Festivity** is a premium creative design studio website that demonstrates modern web development techniques including:

- **3D Graphics** - Interactive Three.js sphere collisions with physics
- **Advanced Animations** - GSAP-powered smooth transitions and scroll effects
- **Custom Cursor** - Magnetic cursor effects with image previews
- **Responsive Design** - Fully optimized for all devices
- **Image Trail Effects** - Interactive cursor-following image galleries

This project serves as a portfolio showcase and demonstrates capabilities in:
- Brand Identity Design
- Motion Graphics
- 3D Design & Visualization
- UI/UX Design
- Web Development

---

## 📸 Screenshots

### Desktop View
```
┌────────────────────────────────────────────────────────────┐
│  ┌─────┐                                        [ ≡ ]     │
│  │ F   │  Festivity                                       │
│  └─────┘                                                  │
│                                                           │
│           ╭──────────────────────────────╮                │
│           │    ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯     │                │
│           │      ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯       │  3D Spheres    │
│           │    ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯     │  Interactive   │
│           │      ◯ ◯ ◯ ◯ ◯ ◯ ◯ ◯       │                │
│           ╰──────────────────────────────╯                │
│                                                           │
│     X      Dynamic Collisions                      01     │
│  Pink &                                          Connect  │
│  Rose Gold                                                │
└────────────────────────────────────────────────────────────┘
```

### Mobile View
```
┌──────────────────────┐
│  Festivity      [ ≡ ]│
│                      │
│    ╭────────────╮    │
│    │  ◯ ◯ ◯ ◯   │    │
│    │   ◯ ◯ ◯    │    │
│    │  ◯ ◯ ◯ ◯   │    │
│    ╰────────────╯    │
│                      │
│  Dynamic Collisions  │
│                      │
│    ◯ ◯ ◯ ◯          │
│    Social Links      │
└──────────────────────┘
```

---

## ✨ Features

### 🎭 Visual Effects

| Feature | Description |
|---------|-------------|
| **Preloader** | Animated character-by-character text reveal with progress counter |
| **3D Scene** | 100+ metallic spheres with physics-based collisions using Three.js |
| **Custom Cursor** | Magnetic cursor with smooth following animation |
| **Image Trail** | Cursor-following image gallery effect |
| **Parallax Scrolling** | Multi-layer depth effects on scroll |

### 🖥️ Sections

| Section | Description |
|---------|-------------|
| **Hero Banner** | 3D interactive sphere display with drag controls |
| **About Section** | Typography animation with scroll-triggered reveals |
| **Image Trail** | Interactive "Animate Anything" showcase |
| **Statement** | Word-hover image preview effect |
| **Portfolio** | Professional project showcase with cursor-follow previews |
| **Footer** | Gradient effects with newsletter signup |

### 📱 Mobile Optimizations

- Touch-optimized interactions
- Haptic feedback on supported devices
- Swipe-to-preview image modal
- Responsive typography scaling
- Performance-optimized animations

---

## 🛠️ Technologies

### Core Technologies

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND STACK                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────┐    ┌─────────┐    ┌─────────┐                │
│   │  HTML5  │    │  CSS3   │    │   JS    │                │
│   │  ████   │    │  ████   │    │  ES6+   │                │
│   └─────────┘    └─────────┘    └─────────┘                │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                      LIBRARIES                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐      │
│   │  Three.js   │   │    GSAP     │   │ Font        │      │
│   │  r128       │   │   3.12.2    │   │ Awesome 6   │      │
│   │  3D Engine  │   │  Animation  │   │   Icons     │      │
│   └─────────────┘   └─────────────┘   └─────────────┘      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Detailed Tech Stack

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **3D Graphics** | Three.js | r128 | WebGL-based 3D rendering |
| **Animations** | GSAP | 3.12.2 | High-performance animations |
| **Scroll Effects** | ScrollTrigger | 3.12.2 | Scroll-based animations |
| **Icons** | Font Awesome | 6.5.1 | UI icons and symbols |
| **Fonts** | Google Fonts | - | Typography (Oswald, Space Grotesk, Playfair Display, Cormorant Garamond) |

---

## 🏗️ Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           FESTIVITY WEBSITE                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │                        PRESENTATION LAYER                       │     │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │     │
│  │  │ Preloader│  │  Header  │  │ Sections │  │  Footer  │       │     │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘       │     │
│  └───────┼─────────────┼─────────────┼─────────────┼──────────────┘     │
│          │             │             │             │                     │
│  ┌───────▼─────────────▼─────────────▼─────────────▼──────────────┐     │
│  │                        STYLING LAYER (CSS)                      │     │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │     │
│  │  │Variables │  │Animations│  │Responsive│  │  Themes  │       │     │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                    │                                     │
│  ┌─────────────────────────────────▼──────────────────────────────┐     │
│  │                      INTERACTION LAYER (JS)                     │     │
│  │                                                                  │     │
│  │  ┌─────────────────┐    ┌─────────────────┐                    │     │
│  │  │  Three.js Scene │    │  GSAP Animations │                    │     │
│  │  │  ┌───────────┐  │    │  ┌───────────┐  │                    │     │
│  │  │  │  Camera   │  │    │  │ Timeline  │  │                    │     │
│  │  │  │  Lights   │  │    │  │ScrollTrig │  │                    │     │
│  │  │  │  Spheres  │  │    │  │ Tweens    │  │                    │     │
│  │  │  │  Controls │  │    │  └───────────┘  │                    │     │
│  │  │  └───────────┘  │    └─────────────────┘                    │     │
│  │  └─────────────────┘                                            │     │
│  │                                                                  │     │
│  │  ┌─────────────────┐    ┌─────────────────┐                    │     │
│  │  │  Event Handlers │    │   Managers       │                    │     │
│  │  │  ┌───────────┐  │    │  ┌───────────┐  │                    │     │
│  │  │  │  Mouse    │  │    │  │ Portfolio │  │                    │     │
│  │  │  │  Scroll   │  │    │  │ Navigation│  │                    │     │
│  │  │  │  Touch    │  │    │  │ ImageTrail│  │                    │     │
│  │  │  │  Resize   │  │    │  └───────────┘  │                    │     │
│  │  │  └───────────┘  │    └─────────────────┘                    │     │
│  │  └─────────────────┘                                            │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### Component Flow Diagram

```
                    ┌──────────────┐
                    │   User Load  │
                    └──────┬───────┘
                           │
                           ▼
                    ┌──────────────┐
                    │  Preloader   │
                    │  Animation   │
                    └──────┬───────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ▼               ▼               ▼
    ┌────────────┐  ┌────────────┐  ┌────────────┐
    │  Three.js  │  │   GSAP     │  │  Custom    │
    │   Scene    │  │  Timeline  │  │  Cursor    │
    │   Init     │  │   Start    │  │   Init     │
    └─────┬──────┘  └─────┬──────┘  └─────┬──────┘
          │               │               │
          ▼               ▼               ▼
    ┌────────────┐  ┌────────────┐  ┌────────────┐
    │   Render   │  │   Scroll   │  │   Mouse    │
    │   Loop     │  │  Triggers  │  │   Events   │
    └─────┬──────┘  └─────┬──────┘  └─────┬──────┘
          │               │               │
          └───────────────┼───────────────┘
                          │
                          ▼
                   ┌─────────────┐
                   │  Animation  │
                   │    Loop     │
                   └─────────────┘
```

### 3D Scene Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     THREE.JS SCENE                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   CAMERA (PerspectiveCamera)                                │
│   ├── FOV: 25°                                              │
│   ├── Position: z = 24                                      │
│   └── Controls: OrbitControls (drag to rotate)              │
│                                                             │
│   LIGHTING                                                  │
│   ├── DirectionalLight (Key Light)                          │
│   │   └── Position: (5, 10, 7) | Intensity: 2               │
│   ├── DirectionalLight (Back Light)                         │
│   │   └── Position: (-5, -5, -5) | Rose Gold tint           │
│   ├── PointLights (6x)                                      │
│   │   └── Positioned on each axis (+/- x, y, z)             │
│   └── AmbientLight                                          │
│       └── Intensity: 0.8                                    │
│                                                             │
│   OBJECTS                                                   │
│   └── Spheres (100+)                                        │
│       ├── Geometry: SphereGeometry (varying radii)          │
│       ├── Material: MeshStandardMaterial (metallic)         │
│       ├── Colors: Pink (#ffb6c1), Rose (#d4a5a5)           │
│       └── Physics: Custom collision detection               │
│                                                             │
│   ENVIRONMENT                                               │
│   └── EnvironmentMap: PMREM Generator (white)               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
festivity/
├── 📄 index.html              # Main HTML document
├── 📄 mian.html               # Secondary HTML page
├── 🎨 style.css               # Main stylesheet (5000+ lines)
├── ⚡ script.js               # JavaScript logic (1800+ lines)
├── 📖 README.md               # Project documentation
│
├── 🖼️ Images/
│   ├── download.jfif          # Team collaboration image
│   ├── download (1).jfif      # Strategy sessions image
│   ├── download (3).jfif      # Design studio image
│   ├── download(4).jfif       # Additional image
│   └── download(5).jfif       # Team photo
│
└── 📦 External Dependencies/
    ├── Three.js (CDN)
    ├── GSAP (CDN)
    ├── ScrollTrigger (CDN)
    ├── Font Awesome (CDN)
    └── Google Fonts (CDN)
```

### File Details

| File | Size | Description |
|------|------|-------------|
| `index.html` | ~40KB | Main page structure with all sections |
| `style.css` | ~80KB | Complete styling including animations |
| `script.js` | ~50KB | Interactive functionality and 3D scene |

---

## 🚀 Installation

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)
- Git (for cloning)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/MuhammadAbuBakar69/Festivity.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd Festivity
   ```

3. **Open in browser**
   - Simply open `index.html` in your browser, OR
   - Use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using VS Code Live Server extension
   # Right-click index.html → "Open with Live Server"
   ```

4. **View the website**
   ```
   http://localhost:8000
   ```

---

## 💻 Usage

### Navigation

| Action | Desktop | Mobile |
|--------|---------|--------|
| Open Menu | Click hamburger icon | Tap hamburger icon |
| Rotate 3D Scene | Click and drag | Touch and drag |
| View Project Preview | Hover over project | Tap project item |
| Close Preview | Move cursor away | Tap close button |

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Escape` | Close navigation menu |
| `Scroll` | Navigate through sections |

---

## 🎨 Customization

### Color Variables

Edit the CSS custom properties in `style.css`:

```css
:root {
  --black-color: #0a0a0a;      /* Primary dark color */
  --white-color: #fafafa;      /* Primary light color */
  --red-color: #e31c25;        /* Accent red */
  --accent-color: #c7a5a5;     /* Rose gold accent */
  --accent-dark: #a88585;      /* Dark rose gold */
  --gradient-1: #fbfaff;       /* Background gradient start */
  --gradient-2: #f5f0f0;       /* Background gradient middle */
  --gradient-3: #efe8e8;       /* Background gradient end */
}
```

### Fonts

Current fonts used:
- **Oswald** - Primary sans-serif (headings)
- **Space Grotesk** - Secondary sans-serif (body)
- **Playfair Display** - Serif (portfolio titles)
- **Cormorant Garamond** - Serif (elegant accents)

### 3D Scene Customization

In `script.js`, modify sphere properties:

```javascript
// Sphere colors
const colors = [
  0xffb6c1,  // Light pink
  0xffc0cb,  // Pink
  0xffd1dc,  // Pale pink
  0xd4a5a5,  // Rose gold
  0xc9a0a0   // Dusty rose
];

// Metalness and roughness
material.metalness = 0.95;
material.roughness = 0.1;
```

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Edge | ✅ Full Support |
| Opera | ✅ Full Support |
| IE 11 | ❌ Not Supported |

### Required Features
- WebGL 2.0
- ES6+ JavaScript
- CSS Grid & Flexbox
- CSS Custom Properties
- Intersection Observer API

---

## ⚡ Performance

### Optimization Techniques

1. **Image Optimization**
   - Lazy loading for off-screen images
   - WebP format support
   - Responsive image sizes

2. **JavaScript**
   - RequestAnimationFrame for smooth animations
   - Throttled scroll events
   - Efficient DOM queries (cached references)

3. **CSS**
   - Hardware-accelerated transforms
   - `will-change` for animated elements
   - Minimal repaints/reflows

4. **3D Scene**
   - Pixel ratio limiting (`Math.min(devicePixelRatio, 2)`)
   - Efficient geometry sharing
   - Frustum culling

### Lighthouse Scores

| Metric | Score |
|--------|-------|
| Performance | 85+ |
| Accessibility | 90+ |
| Best Practices | 95+ |
| SEO | 90+ |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use meaningful variable names
- Comment complex logic
- Follow existing code patterns
- Test on multiple browsers

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Festivity Studio

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 👤 Author

**Muhammad Abu Bakar**

- GitHub: [@MuhammadAbuBakar69](https://github.com/MuhammadAbuBakar69)

---

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) - 3D Graphics Library
- [GSAP](https://greensock.com/gsap/) - Animation Platform
- [Font Awesome](https://fontawesome.com/) - Icon Library
- [Google Fonts](https://fonts.google.com/) - Typography
- [Unsplash](https://unsplash.com/) - Stock Photography

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

Made with ❤️ by Festivity Studio

</div>
