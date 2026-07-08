import * as THREE from 'three';

// 1. Scene Setup
const scene = new THREE.Scene();

// 2. Camera Setup (Perspective Camera)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 10); // Position camera up and backward
camera.lookAt(0, 0, 0); // Point camera to the center of the scene

// 3. Renderer Setup with Shadow Support
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // Enable shadows in the world
document.body.appendChild(renderer.domElement);

// 4. Ground Plane
const groundGeometry = new THREE.PlaneGeometry(20, 50);
const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2; // Rotate to make it flat
ground.receiveShadow = true; // Ground can show shadows
scene.add(ground);

// 5. Player Character (Red Cube)
const playerGeometry = new THREE.BoxGeometry(1, 1, 1);
const playerMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const player = new THREE.Mesh(playerGeometry, playerMaterial);
player.position.y = 0.5; // Put the cube exactly on top of the ground
player.castShadow = true; // Player can make shadows
scene.add(player);

// 6. Lighting (Ambient + Directional Light)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Soft global light
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8); // Sun-like light
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true; // This light creates shadows
scene.add(directionalLight);

// 7. Keyboard Input Tracking
const keys = { w: false, a: false, s: false, d: false };

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key in keys) keys[key] = true; // Key is pressed
});

window.addEventListener('keyup', (event) => {
  const key = event.key.toLowerCase();
  if (key in keys) keys[key] = false; // Key is released
});

// 8. 2D HTML UI Overlay Elements Creation
// Score UI
const scoreElement = document.createElement('div');
scoreElement.style.position = 'absolute';
scoreElement.style.top = '20px';
scoreElement.style.left = '20px';
scoreElement.style.color = '#ffffff';
scoreElement.style.fontFamily = 'sans-serif';
scoreElement.style.fontSize = '24px';
scoreElement.style.fontWeight = 'bold';
scoreElement.innerHTML = 'Score: 0';
document.body.appendChild(scoreElement);

// Game Over Menu UI (Hidden by default)
const gameOverElement = document.createElement('div');
gameOverElement.style.position = 'absolute';
gameOverElement.style.top = '50%';
gameOverElement.style.left = '50%';
gameOverElement.style.transform = 'translate(-50%, -50%)';
gameOverElement.style.color = '#ff0000';
gameOverElement.style.fontFamily = 'sans-serif';
gameOverElement.style.textAlign = 'center';
gameOverElement.style.display = 'none'; // Hidden initially
gameOverElement.innerHTML = `
  <h1 style="font-size: 48px; margin-bottom: 10px;">GAME OVER</h1>
  <p style="color: #fff; font-size: 18px; margin-bottom: 20px;">Press 'R' or Click the Button to Restart</p>
  <button id="restartBtn" style="padding: 10px 20px; font-size: 16px; font-weight: bold; cursor: pointer; border: none; background: #fff; color: #000; border-radius: 5px;">Restart Game</button>
`;
document.body.appendChild(gameOverElement);

// 9. Obstacles and Game State Configuration
let obstacles = []; // Array to store all obstacle meshes
const obstacleSpeed = 0.2; // How fast obstacles move towards the player
let spawnTimer = 0; // Counter to track when to create a new obstacle
let isGameOver = false; // Flag to check if the game is over
let score = 0; // Current score counter

// Create invisible 3D bounding boxes for collision checks
const playerBox = new THREE.Box3();
const obstacleBox = new THREE.Box3();

// Function to create a single obstacle
function spawnObstacle() {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0x0000ff }); // Blue obstacles
  const obstacle = new THREE.Mesh(geometry, material);
  
  // Choose a random horizontal position between -9 and 9
  obstacle.position.x = (Math.random() - 0.5) * 18;
  obstacle.position.y = 0.5; // Put on top of the ground
  obstacle.position.z = -25; // Start far away at the back of the road
  
  obstacle.castShadow = true; // Obstacle creates shadow
  scene.add(obstacle); // Add to 3D scene
  obstacles.push(obstacle); // Add to memory list
}

// Function to reset the game data (Restart Mechanism)
function restartGame() {
  isGameOver = false;
  score = 0;
  spawnTimer = 0;
  scoreElement.innerHTML = 'Score: 0';
  gameOverElement.style.display = 'none'; // Hide game over menu
  player.material.color.setHex(0xff0000); // Reset player color to Red
  player.position.set(0, 0.5, 0); // Reset player position to center

  // Remove all active obstacles from the 3D scene
  obstacles.forEach(obs => scene.remove(obs));
  obstacles = []; // Empty the memory array
}

// Attach event listeners for the restart action
document.body.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'restartBtn') restartGame();
});
window.addEventListener('keydown', (e) => {
  if (isGameOver && e.key.toLowerCase() === 'r') restartGame();
});

// 10. Main Game Loop
const playerSpeed = 0.15;

function animate() {
  requestAnimationFrame(animate);

  // Run game mechanics only if the game is ACTIVE
  if (!isGameOver) {
    // Increment score smoothly based on time survival
    score++;
    scoreElement.innerHTML = 'Score: ' + score;

    // Move player based on active keys
    if (keys.w) player.position.z -= playerSpeed; // Move Forward
    if (keys.s) player.position.z += playerSpeed; // Move Backward
    if (keys.a) player.position.x -= playerSpeed; // Move Left
    if (keys.d) player.position.x += playerSpeed; // Move Right

    // Collision boundaries (Keep player inside the ground area)
    if (player.position.x < -9.5) player.position.x = -9.5;
    if (player.position.x > 9.5) player.position.x = 9.5;
    if (player.position.z < -24.5) player.position.z = -24.5;
    if (player.position.z > 24.5) player.position.z = 24.5;

    // Handle Obstacles Spawning (Every 60 frames)
    spawnTimer++;
    if (spawnTimer >= 60) {
      spawnObstacle();
      spawnTimer = 0; // Reset counter
    }

    // Update the player's invisible bounding box position
    playerBox.setFromObject(player);

    // Update and move active obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
      obstacles[i].position.z += obstacleSpeed; // Move obstacle forward

      // Update current obstacle's invisible bounding box position
      obstacleBox.setFromObject(obstacles[i]);

      // Check if player's box hits the obstacle's box
      if (playerBox.intersectsBox(obstacleBox)) {
        isGameOver = true; // Stop the game mechanics
        player.material.color.setHex(0xffff00); // Change player color to Yellow
        gameOverElement.style.display = 'block'; // Show Game Over HTML menu
        console.log("Collision Detected! Game Over.");
      }

      // Clean up if obstacle goes off-screen behind the camera
      if (obstacles[i].position.z > 15) {
        scene.remove(obstacles[i]); // Remove from 3D world
        obstacles.splice(i, 1); // Remove from code list
      }
    }
  }

  // Render the scene again
  renderer.render(scene, camera);
}
animate();

// 11. Handle Window Resize automatically
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});