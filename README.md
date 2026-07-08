# i2i-Academy-ThreeJsReactThreeFiberGameDevelopment-12
A 3D interactive obstacle-avoider game built using Vanilla Three.js and Vite for the i2i Academy Internship Program (Project 12).

# 3D Endless Obstacle Avoider Game

An interactive, performance-optimized 3D endless obstacle avoider game running natively in the browser. This project is built using **Vanilla JavaScript** and **Three.js** over a modern **Vite** build pipeline as part of the i2i Academy Internship Program.

---

## 🎯 Project Overview
The core objective of this application is to demonstrate how low-level WebGL graphics can be abstracted using Three.js to build a fully functional, responsive, and interactive 3D rendering ecosystem. The game challenges players to steer a character across an endless plane while avoiding randomly generated incoming obstacles.

---

## 🏗️ Technical Architecture & Code Breakdown

The entire game logic is consolidated into a clean, modular single-file execution blueprint inside `src/main.js`. Below is the structural narrative of how the application operates under the hood:

### 1. Scene & Environment Infrastructure
* **The Stage (`THREE.Scene`):** Acts as the global 3D container where all virtual objects, lights, and cameras are managed.
* **The Lens (`THREE.PerspectiveCamera`):** Mimics the human eye with a 75-degree Field of View (FOV). It is strategically positioned at coordinates `(0, 5, 10)` and angled downward toward the center using `.lookAt(0,0,0)` to provide an optimal third-person tactical overview.
* **The Core Motor (`THREE.WebGLRenderer`):** Utilizes hardware acceleration via the user's GPU to render the mathematical 3D mathematical space into 2D screen pixels sanke saniyede 60 times. Antialiasing is explicitly enabled for smooth geometric edges, and shadow maps are activated globally.

### 2. Lighting & Dynamic Shadows
* **`THREE.AmbientLight`:** Injects a soft, non-directional light source with an intensity of `0.5` across the entire space to prevent pitch-black unlit faces.
* **`THREE.DirectionalLight`:** Acts as a singular solar source positioned at `(5, 10, 5)` with shadow-casting enabled (`castShadow = true`). 
* **The Interaction:** The endless road mesh is marked with `receiveShadow = true`, while the player and incoming obstacles are configured with `castShadow = true`, creating real-time depth-perceiving visual indicators.

### 3. Reactive Player Mechanics
* **Geometry:** The player is physically represented by a standard $1 \times 1 \times 1$ `BoxGeometry` mesh wrapped in a distinct bright red material.
* **Input System:** An event-driven keystroke tracker captures continuous `keydown` and `keyup` actions for the `W, A, S, D` mapping matrix. 
* **Bounding Matrix:** To prevent the player from flying off the edge of the virtual road, strict mathematical boundary locks prevent the mesh coordinates from exceeding the lane thresholds (clamped precisely between `-9.5` and `9.5` on the horizontal axis).

### 4. Procedural Obstacle System & Game Loop
* **The Pulse (`requestAnimationFrame`):** Drives the infinite animation loop, acting as the centralized brain of the application.
* **Procedural Spawning:** An internal framework counting delta frames triggers the instantiation of a new obstacle mesh every 60 iterations (approx. every 1 second). Each obstacle is spawned at the far horizon (`z = -25`) with a procedurally randomized X-coordinate across the road layout.
* **Garbage Collection:** Obstacles move forward along the positive Z-axis at a constant velocity rate. Once an obstacle clears the player and passes behind the active camera frustum (`z > 15`), it is dynamically stripped from the 3D scene and spliced from the tracking array to avoid critical browser memory leaks.

### 5. Mathematical Bounding Volume Collisions
* Rather than utilizing costly physics engines, the collision layer implements ultra-fast, native **AABB (Axis-Aligned Bounding Box)** algorithms via `THREE.Box3` structures.
* On every individual execution frame, the bounding boxes of both the player and active obstacles are updated to fit their current world space meshes. The method `playerBox.intersectsBox(obstacleBox)` checks if any spatial overlaps occur.
* If true, an intersection state is triggered: the loop flips the global `isGameOver` flag, halts object translations, alters the player cube's color profile to warning yellow, and prompts the UI overlay layer.

### 6. Shifting States & 2D HTML UI Overlay
* **HUD Architecture:** To minimize CPU draw calls, the score ticker and menus are built out of absolute-positioned 2D DOM elements rendered cleanly on top of the WebGL canvas wrapper.
* **Restart Sequence:** When the game loop encounters a terminal state, an interactive reset hook is exposed. Triggering the restart flush logic re-initializes player variables, clears the active obstacle arrays from active system memory, restores structural colors, and restarts the frame lifecycle cleanly.

---

## 🛠️ Technology Stack
* **Language:** Vanilla JavaScript (ECMAScript 2025+ Standards)
* **3D Engine:** Three.js (r160+)
* **Build Tooling:** Vite Asset Pipeline
* **Layout Design:** HTML5 canvas layered with contextual CSS3 styling sheets

---

## 💻 Local Quickstart Guide

### System Prerequisites
Ensure you have the latest **Node.js Environment (LTS)** loaded into your local operating machine before executing target build tasks.

### Step-by-Step Installation
1. Pull down the repository contents to your local work station folder:
   ```bash
   git clone [https://github.com/YOUR_GITHUB_USERNAME/i2i-Academy-ThreeJsReactThreeFiberGameDevelopment-12.git](https://github.com/YOUR_GITHUB_USERNAME/i2i-Academy-ThreeJsReactThreeFiberGameDevelopment-12.git)
