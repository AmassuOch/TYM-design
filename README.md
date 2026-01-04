# TYM - Typst Math Insert

A lightweight, high-performance Windows desktop application for inserting mathematical equations. Uses the Typst engine for near-instant rendering with modern syntax.

## Features

- **Live Preview**: Real-time equation rendering with 150ms debounce
- **Monaco Editor**: Professional code editor with Typst syntax highlighting
- **High-Quality Export**: Copies equations as high-DPI PNG to clipboard
- **Keynote-Inspired UI**: Clean, professional design

## Prerequisites

- [Rust](https://rustup.rs/) (latest stable)
- [Node.js](https://nodejs.org/) (v18+)
- [Tauri CLI](https://tauri.app/)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run in development mode:**
   ```bash
   npm run tauri dev
   ```

3. **Build for production:**
   ```bash
   npm run tauri build
   ```

## Usage

1. Type your Typst math code in the editor
2. See the live preview below
3. Click "Insert" (or press `Ctrl+Enter`) to copy to clipboard
4. Paste into PowerPoint, Word, Canva, etc.

## Typst Math Syntax Examples

```typst
// Quadratic formula
$x = (-b plus.minus sqrt(b^2 - 4 a c)) / (2a)$

// Integral
$integral_0^infinity e^(-x^2) dif x = sqrt(pi) / 2$

// Matrix
$mat(1, 2; 3, 4)$

// Summation
$sum_(i=1)^n i = (n(n+1)) / 2$
```

## Keyboard Shortcuts

- `Ctrl+Enter`: Insert equation to clipboard
- `Escape`: Close window

## Tech Stack

- **Tauri 2**: Rust backend with web frontend
- **Typst**: Modern typesetting engine
- **Monaco Editor**: VS Code's editor component
- **Vite**: Fast frontend build tool
