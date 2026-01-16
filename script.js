// ========== GAME STATE ==========
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const gridSize = 20;
let tileCount;
let gameSpeed = 100;
let gameMode = 'classic';
let gameLoop;
let isPaused = false;

let snake = [];
let apple = { x: 0, y: 0 };
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };

let score = 0;
let applesEaten = 0;
let startTime;
let highScores = JSON.parse(localStorage.getItem('snakeHighScores')) || [];

// ========== SETUP CANVAS ==========
function setupCanvas() {
    canvas.width = 600;
    canvas.height = 600;
    tileCount = canvas.width / gridSize;
}
setupCanvas();

// ========== DOM ELEMENTS ==========
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const startBtn = document.getElementById('startBtn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const modeBtns = document.querySelectorAll('.mode-btn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const quitBtn = document.getElementById('quitBtn');
const replayBtn = document.getElementById('replayBtn');
const menuBtn = document.getElementById('menuBtn');
const clearScoresBtn = document.getElementById('clearScoresBtn');

// Mobile controls
const btnUp = document.getElementById('btnUp');
const btnDown = document.getElementById('btnDown');
const btnLeft = document.getElementById('btnLeft');
const btnRight = document.getElementById('btnRight');

// ========== DIFFICULTY SELECTION ==========
difficultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        difficultyBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameSpeed = parseInt(btn.dataset.speed);
    });
});

// ========== MODE SELECTION ==========
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameMode = btn.dataset.mode;
        
        const desc = gameMode === 'classic' 
            ? 'Classic: Frape miray = game over'
            : 'Borderless: Travèse miray pou parèt lòt bò';
        document.getElementById('modeDescription').textContent = desc;
    });
});

// ========== START GAME ==========
startBtn.addEventListener('click', startGame);
replayBtn.addEventListener('click', startGame);

function startGame() {
    // Reset game state
    snake = [
        { x: Math.floor(tileCount / 2), y: Math.floor(tileCount / 2) },
        { x: Math.floor(tileCount / 2) - 1, y: Math.floor(tileCount / 2) },
        { x: Math.floor(tileCount / 2) - 2, y: Math.floor(tileCount / 2) }
    ];
    
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    applesEaten = 0;
    isPaused = false;
    startTime = Date.now();
    
    spawnApple();
    updateScore();
    showScreen('game');
    
    // Start game loop
    clearInterval(gameLoop);
    gameLoop = setInterval(update, gameSpeed);
}

// ========== GAME LOOP ==========
function update() {
    if (isPaused) return;
    
    // Update direction
    direction = { ...nextDirection };
    
    // Move snake
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    
    // Check boundaries
    if (gameMode === 'classic') {
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            gameOver();
            return;
        }
    } else {
        // Borderless mode
        if (head.x < 0) head.x = tileCount - 1;
        if (head.x >= tileCount) head.x = 0;
        if (head.y < 0) head.y = tileCount - 1;
        if (head.y >= tileCount) head.y = 0;
    }
    
    // Check self collision
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    snake.unshift(head);
    
    // Check apple collision
    if (head.x === apple.x && head.y === apple.y) {
        score += 10;
        applesEaten++;
        updateScore();
        spawnApple();
    } else {
        snake.pop();
    }
    
    draw();
}

// ========== DRAW ==========
function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    ctx.strokeStyle = '#2a2a2a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * gridSize, 0);
        ctx.lineTo(i * gridSize, canvas.height);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i * gridSize);
        ctx.lineTo(canvas.width, i * gridSize);
        ctx.stroke();
    }
    
    // Draw apple
    ctx.fillStyle = '#ff4444';
    ctx.beginPath();
    ctx.arc(
        apple.x * gridSize + gridSize / 2,
        apple.y * gridSize + gridSize / 2,
        gridSize / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // Draw snake
    snake.forEach((segment, index) => {
        const gradient = ctx.createLinearGradient(
            segment.x * gridSize,
            segment.y * gridSize,
            segment.x * gridSize + gridSize,
            segment.y * gridSize + gridSize
        );
        
        if (index === 0) {
            gradient.addColorStop(0, '#4caf50');
            gradient.addColorStop(1, '#45a049');
        } else {
            const alpha = 1 - (index / snake.length) * 0.5;
            gradient.addColorStop(0, `rgba(76, 175, 80, ${alpha})`);
            gradient.addColorStop(1, `rgba(69, 160, 73, ${alpha})`);
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(
            segment.x * gridSize + 1,
            segment.y * gridSize + 1,
            gridSize - 2,
            gridSize - 2
        );
        
        // Draw eyes on head
        if (index === 0) {
            ctx.fillStyle = '#fff';
            const eyeSize = 3;
            const eyeOffset = 5;
            
            if (direction.x === 1) { // Right
                ctx.fillRect(segment.x * gridSize + gridSize - eyeOffset, segment.y * gridSize + eyeOffset, eyeSize, eyeSize);
                ctx.fillRect(segment.x * gridSize + gridSize - eyeOffset, segment.y * gridSize + gridSize - eyeOffset - eyeSize, eyeSize, eyeSize);
            } else if (direction.x === -1) { // Left
                ctx.fillRect(segment.x * gridSize + eyeOffset - eyeSize, segment.y * gridSize + eyeOffset, eyeSize, eyeSize);
                ctx.fillRect(segment.x * gridSize + eyeOffset - eyeSize, segment.y * gridSize + gridSize - eyeOffset - eyeSize, eyeSize, eyeSize);
            } else if (direction.y === -1) { // Up
                ctx.fillRect(segment.x * gridSize + eyeOffset, segment.y * gridSize + eyeOffset - eyeSize, eyeSize, eyeSize);
                ctx.fillRect(segment.x * gridSize + gridSize - eyeOffset - eyeSize, segment.y * gridSize + eyeOffset - eyeSize, eyeSize, eyeSize);
            } else { // Down
                ctx.fillRect(segment.x * gridSize + eyeOffset, segment.y * gridSize + gridSize - eyeOffset, eyeSize, eyeSize);
                ctx.fillRect(segment.x * gridSize + gridSize - eyeOffset - eyeSize, segment.y * gridSize + gridSize - eyeOffset, eyeSize, eyeSize);
            }
        }
    });
}

// ========== SPAWN APPLE ==========
function spawnApple() {
    do {
        apple = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
    } while (snake.some(segment => segment.x === apple.x && segment.y === apple.y));
}

// ========== CONTROLS ==========
document.addEventListener('keydown', handleKeyPress);

function handleKeyPress(e) {
    const key = e.key;
    
    // Pause
    if (key === ' ') {
        e.preventDefault();
        togglePause();
        return;
    }
    
    if (isPaused) return;
    
    // Direction controls
    if ((key === 'ArrowUp' || key === 'w' || key === 'W') && direction.y === 0) {
        nextDirection = { x: 0, y: -1 };
    } else if ((key === 'ArrowDown' || key === 's' || key === 'S') && direction.y === 0) {
        nextDirection = { x: 0, y: 1 };
    } else if ((key === 'ArrowLeft' || key === 'a' || key === 'A') && direction.x === 0) {
        nextDirection = { x: -1, y: 0 };
    } else if ((key === 'ArrowRight' || key === 'd' || key === 'D') && direction.x === 0) {
        nextDirection = { x: 1, y: 0 };
    }
}

// Mobile controls
btnUp.addEventListener('click', () => {
    if (direction.y === 0) nextDirection = { x: 0, y: -1 };
});
btnDown.addEventListener('click', () => {
    if (direction.y === 0) nextDirection = { x: 0, y: 1 };
});
btnLeft.addEventListener('click', () => {
    if (direction.x === 0) nextDirection = { x: -1, y: 0 };
});
btnRight.addEventListener('click', () => {
    if (direction.x === 0) nextDirection = { x: 1, y: 0 };
});

// ========== PAUSE ==========
pauseBtn.addEventListener('click', togglePause);
resumeBtn.addEventListener('click', togglePause);
document.getElementById('pauseOverlay').addEventListener('click', togglePause);

function togglePause() {
    isPaused = !isPaused;
    document.getElementById('pauseOverlay').classList.toggle('hidden', !isPaused);
}

quitBtn.addEventListener('click', () => {
    clearInterval(gameLoop);
    showScreen('start');
});

// ========== GAME OVER ==========
function gameOver() {
    clearInterval(gameLoop);
    
    const timePlayed = Math.floor((Date.now() - startTime) / 1000);
    
    // Update display
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalLength').textContent = snake.length;
    document.getElementById('applesEaten').textContent = applesEaten;
    document.getElementById('timePlayed').textContent = timePlayed + 's';
    
    // Check high score
    const isNewRecord = highScores.length === 0 || score > highScores[0].score;
    document.getElementById('newRecord').classList.toggle('hidden', !isNewRecord);
    
    // Save score
    saveScore(score, snake.length, applesEaten, timePlayed);
    
    showScreen('gameover');
}

// ========== SCORING ==========
function updateScore() {
    document.getElementById('currentScore').textContent = score;
    document.getElementById('snakeLength').textContent = snake.length;
    document.getElementById('highScore').textContent = highScores[0]?.score || 0;
}

function saveScore(score, length, apples, time) {
    highScores.push({ score, length, apples, time, date: new Date().toISOString() });
    highScores.sort((a, b) => b.score - a.score);
    highScores = highScores.slice(0, 5);
    localStorage.setItem('snakeHighScores', JSON.stringify(highScores));
    displayLeaderboard();
}

function displayLeaderboard() {
    const leaderboard = document.getElementById('leaderboard');
    
    if (highScores.length === 0) {
        leaderboard.innerHTML = '<div class="no-scores">Pa gen score ankò</div>';
        return;
    }
    
    leaderboard.innerHTML = highScores.map((s, i) => `
        <div class="leaderboard-item top-${i + 1}">
            <span class="rank">#${i + 1}</span>
            <span class="score">${s.score}</span>
        </div>
    `).join('');
}

clearScoresBtn.addEventListener('click', () => {
    if (confirm('Efase tout high scores?')) {
        highScores = [];
        localStorage.removeItem('snakeHighScores');
        displayLeaderboard();
        updateScore();
    }
});

// ========== SCREEN MANAGEMENT ==========
menuBtn.addEventListener('click', () => showScreen('start'));

function showScreen(screen) {
    startScreen.classList.add('hidden');
    gameScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    
    if (screen === 'start') {
        startScreen.classList.remove('hidden');
        displayLeaderboard();
    } else if (screen === 'game') {
        gameScreen.classList.remove('hidden');
    } else if (screen === 'gameover') {
        gameOverScreen.classList.remove('hidden');
    }
}

// ========== INIT ==========
displayLeaderboard();
updateScore();