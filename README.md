<div align="center">
  <img src="/public/logo.png" alt="QuizFlow Logo" width="100" />

  # 🌐 QuizFlow Landing Page
  **The official web portal for the QuizFlow mobile application.**

  [![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&style=for-the-badge)](https://vitejs.dev/)
  [![React](https://img.shields.io/badge/React-18.0-61DAFB?logo=react&style=for-the-badge)](https://react.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&style=for-the-badge)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.0-0055FF?logo=framer&style=for-the-badge)](https://www.framer.com/motion/)

  [Features](#-features) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [Live Demo](#)
</div>

---

## 🚀 Overview

The **QuizFlow Landing Page** is a high-performance, animated marketing site designed to convert visitors into app users. It features a modern, dark-themed UI with glassmorphism effects, interactive 3D elements, and smooth scroll animations.

## ✨ Key Features

### 💻 Animated Hero Section
- **Dynamic Code Terminal**: A custom typewriter effect simulating a developer's environment (JS, Python, Swift).
- **Responsive Layout**: Adapts from mobile to full-screen desktop experiences (`100vh`).

### 📱 Interactive Showcase
- **3D Coverflow**: Powered by `Swiper.js`, displaying app screenshots in a premium carousel.
- **Autoplay**: Automatically cycles through the app's key screens.

### 🎨 Modern UI/UX
- **Glassmorphism**: Navbar and cards feature blurred backgrounds for depth.
- **Smooth Navigation**: One-click smooth scrolling to all sections.
- **Global Loader**: A seamless "Uploading Knowledge..." initial loading state.

### ⚡ Performance Optimized
- **Lazy Loading**: Non-critical sections (Showcase, Reviews) are code-split using `React.lazy`.
- **Image Optimization**: `loading="lazy"` attributes on heavy media assets.

## 🛠 Tech Stack

- **Framework**: Vite + React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Carousel**: Swiper.js
- **Icons**: Lucide React

## ⚡ Installation

Run the landing page locally in seconds.

1. **Navigate to the directory**
   ```bash
   cd landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
landing-page/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── CodeTerminal.jsx # Animated typing effect
│   │   ├── Hero.jsx      # Main landing section
│   │   ├── Showcase.jsx  # Swiper carousel
│   │   └── ...
│   ├── App.jsx           # Main layout & Lazy loading logic
│   └── main.jsx          # Entry point
├── public/               # Static assets
└── vite.config.js        # Vite configuration
```

---

<div align="center">
  <p>Part of the <a href="../README.md">QuizFlow Ecosystem</a></p>
  <p>Made with ❤️ by <a href="https://github.com/imtiaz0307">Imtiaz</a></p>
</div>
