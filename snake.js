// =======================
// DOM Elements Selection
// =======================
const board = document.querySelector('.board'); // Game board container
const startButton = document.querySelector('.btn-start'); // Start button
const modal = document.querySelector('.modal'); // Main modal
const startGameModal = document.querySelector('.start-game'); // Start game modal
const gameOverModal = document.querySelector('.game-over'); // Game over modal
const restartButton = document.querySelector('.btn-restart'); // Restart button
const highScoreElement = document.querySelector('#high-score'); // High score display
const scoreElement = document.querySelector('#score'); // Current score display
const timeElement = document.querySelector('#time'); // Time display

// =======================
// Game Configuration
// =======================
const blockHeight = 50; // Height of each block
const blockWidth = 50;  // Width of each block

let highScore = localStorage.getItem('highScore') || 0; // Get high score from storage
let score = 0; // Current score
let time = `00:00`; // Initial time

highScoreElement.innerText = highScore; // Show high score

// Calculate number of columns and rows
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null; // Game loop interval
let timerIntervalId = null; // Timer interval

// Random food position
let food = {
     x: Math.floor(Math.random() * rows),
     y: Math.floor(Math.random() * cols)
};

const blocks = []; // Store all board blocks

// Initial snake position
let snake = [
     { x: 4, y: 14 }
];

let direction = 'right'; // Initial direction

// =======================
// Create Board Grid
// =======================
for (let row = 0; row < rows; row++) {
     for (let col = 0; col < cols; col++) {
          const block = document.createElement('div');
          block.classList.add('block');
          board.appendChild(block);

         // block.innerText = `${row},${col}`; // Show coordinates (for debugging)

          blocks[`${row},${col}`] = block; // Store block reference
     }
}

// =======================
// Render Function
// =======================
function render() {

     let head = null;

     // Show food
     blocks[`${food.x},${food.y}`].classList.add('food');

     // Direction logic
     if (direction === 'right') {
          head = { x: snake[0].x, y: snake[0].y + 1 };
     }
     else if (direction === 'left') {
          head = { x: snake[0].x, y: snake[0].y - 1 };
     }
     else if (direction === 'down') {
          head = { x: snake[0].x + 1, y: snake[0].y };
     }
     else if (direction === 'up') {
          head = { x: snake[0].x - 1, y: snake[0].y };
     }

     // =======================
     // Wall Collision Logic
     // =======================
     if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {

          clearInterval(intervalId); // Stop game loop

          modal.style.display = 'flex';
          startGameModal.style.display = 'none';
          gameOverModal.style.display = 'flex';

          return;
     }

     // =======================
     // Food Consuming Logic
     // =======================
     if (head.x === food.x && head.y === food.y) {

          blocks[`${food.x},${food.y}`].classList.remove('food');

          // Generate new food
          food = {
               x: Math.floor(Math.random() * rows),
               y: Math.floor(Math.random() * cols)
          };

          blocks[`${food.x},${food.y}`].classList.add('food');

          snake.unshift(head); // Increase snake size

          score += 10; // Increase score
          scoreElement.innerText = score;

          // Update high score
          if (score > highScore) {
               highScore = score;
               localStorage.setItem('highScore', highScore.toString());
          }
     }

     // Remove previous snake fill
     snake.forEach(segment => {
          blocks[`${segment.x},${segment.y}`].classList.remove('fill');
     });

     // Move snake
     snake.unshift(head);
     snake.pop();

     // Add fill class to new snake position
     snake.forEach(segment => {
          blocks[`${segment.x},${segment.y}`].classList.add('fill');
     });
}

// =======================
// Start Game
// =======================
startButton.addEventListener('click', () => {

     modal.style.display = 'none';

     // Start game loop
     intervalId = setInterval(() => {
          render();
     }, 300);

     // Start timer
     timerIntervalId = setInterval(() => {

          let [min, sec] = time.split(':').map(Number);

          if (sec == 59) {
               min++;
               sec = 0;
          } else {
               sec += 1;
          }

          time = `${min}:${sec}`;
          timeElement.innerText = time;

     }, 1000);
});

// =======================
// Restart Game
// =======================
restartButton.addEventListener('click', restartGame);

function restartGame() {

     // Remove food
     blocks[`${food.x},${food.y}`].classList.remove('food');

     // Remove snake from board
     snake.forEach(segment => {
          blocks[`${segment.x},${segment.y}`].classList.remove('fill');
     });

     // Reset values
     score = 0;
     time = `00:00`;

     scoreElement.innerText = score;
     timeElement.innerText = time;
     highScoreElement.innerText = highScore;

     modal.style.display = 'none';

     direction = 'right';

     snake = [
          { x: 1, y: 3 }
     ];

     // New food position
     food = {
          x: Math.floor(Math.random() * rows),
          y: Math.floor(Math.random() * cols)
     };

     // Restart game loop
     intervalId = setInterval(() => {
          render();
     }, 300);
}

// =======================
// Keyboard Controls
// =======================
addEventListener('keydown', (event) => {

     if (event.key === "ArrowRight") {
          direction = 'right';
     }
     else if (event.key === "ArrowLeft") {
          direction = 'left';
     }
     else if (event.key === "ArrowDown") {
          direction = 'down';
     }
     else if (event.key === "ArrowUp") {
          direction = 'up';
     }

});
