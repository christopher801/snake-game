# 🐍 Jwèt Snake Klasik

Yon vèsyon modèn ak neon style nan klasik jwèt Snake avèk plizyè nivo difikilte, 2 mod jwèt, ak leaderboard.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Style](https://img.shields.io/badge/style-Neon_Cyberpunk-ff0088)

## ✨ Karakteristik

### 🎮 Gameplay
- ✅ Classic snake mechanics
- ✅ Smooth movement
- ✅ Manje pòm pou grandi
- ✅ Pa frape tèt ou
- ✅ Snake ak je animated
- ✅ Gradient body effect
- ✅ Grid background

### 🎚️ 4 Nivo Difikilte

| Nivo | Speed | Deskripsyon |
|------|-------|-------------|
| 🟢 Fasil | 150ms | Perfect pou kòmanse |
| 🟡 Mwayen | 100ms | Classic speed |
| 🔴 Difisil | 60ms | Rapid movement |
| ⚫ Ekstrem | 30ms | Pou master sèlman! |

### 🌀 2 Mod Jwèt

**📦 Classic Mode**
- Frape miray = Game Over
- Traditional gameplay
- More challenging

**🌀 Borderless Mode**
- Travèse miray
- Parèt lòt bò
- Infinite field

### ⌨️ Controls

**Keyboard:**
- `↑ ↓ ← →` - Arrow keys
- `W A S D` - WASD keys
- `SPACE` - Pause/Resume

**Mobile:**
- 📱 On-screen D-Pad
- Touch controls

### 📊 Scoring System
- ✅ **+10 points** pou chak pòm
- ✅ High score tracking
- ✅ Top 5 leaderboard
- ✅ New record detection
- ✅ LocalStorage persistence

### 📈 Game Stats
- 📊 Final Score
- 📏 Snake Length
- 🍎 Apples Eaten
- ⏱️ Time Played
- 🏆 Personal Best

### 🎨 Design Features
- ✅ Neon cyberpunk aesthetic
- ✅ Glow effects
- ✅ Smooth animations
- ✅ Dark ocean gradient background
- ✅ Neon green & pink accents
- ✅ Responsive design

## 🛠️ Teknoloji Itilize

- **HTML5** - Estrikti
- **CSS3** - Neon design, animations, gradients
- **JavaScript (Vanilla)** - Game logic
- **Canvas API** - Rendering
- **LocalStorage** - Save high scores
- **RequestAnimationFrame** - Smooth gameplay (optional enhancement)

## 📁 Estrikti Pwojè

```
snake-game/
├── index.html          # Interface jwèt
├── style.css           # Neon cyberpunk design
├── script.js           # Game logic
└── README.md           # Dokumentasyon
```

## 🚀 Kòman pou Itilize

### Enstalasyon

```bash
# Clone repo a
git clone https://github.com/christopher801/snake-game.git

# Antre nan dosye pwojè a
cd snake-game

# Louvri nan navigatè ou
# Double-click sou index.html
```

### Kòmanse Jwe

#### 1. Chwazi Settings

**Difikilte:**
- Klike sou nivo ou vle
- 🟢 Fasil (rekòmande pou kòmanse)
- 🟡 Mwayen (standard)
- 🔴 Difisil (challenge)
- ⚫ Ekstrem (master)

**Mod:**
- 📦 Classic - Traditional
- 🌀 Borderless - Modern twist

#### 2. Kòmanse

1. Klike "▶️ Kòmanse Jwe"
2. Snake kòmanse deplase otomatikman
3. Itilize flèch pou dirije

#### 3. Gameplay

**Objektif:**
- Manje pòm wouj yo 🍎
- Grandi pi long posib
- Evite frape:
  - Tèt ou 💀
  - Miray (Classic mode)

**Tips:**
```
✅ Planifye chemen ou davans
✅ Pa fè tounen rapid
✅ Kenbe distans ak kò ou
✅ Itilize miray pou trap (Borderless)
❌ Pa pran risk si ou long
```

#### 4. Pause

- Peze `SPACE` pou poz
- Klike "⏸️ Poz" button
- Resume ak `SPACE` oswa "▶️ Kontinye"

#### 5. Game Over

**Ou pèdi si:**
- Ou frape tèt ou
- Ou frape miray (Classic mode)

**Stats afiche:**
- Final score
- Snake length
- Apples eaten
- Time played
- 🏆 New record (si applicable)

## 💡 Strategies & Tips

### Pou Beginners

**1. Start Slow**
```
- Use 🟢 Fasil mode
- Try 🌀 Borderless first
- Focus on control
```

**2. Plan Ahead**
```
- Look where apple is
- Plan safe path
- Don't corner yourself
```

**3. Use Space**
```
- Don't fill entire screen
- Keep open areas
- Use edges carefully
```

### Pou Advanced Players

**1. Pattern Movement**
```javascript
// Create repeating safe patterns
// Example: Spiral from outside to center
function spiral() {
    // Move in expanding circles
    // Maximize space efficiency
}
```

**2. Speed Techniques**
```
- Quick direction changes
- Anticipate apple spawn
- Optimize path length
```

**3. High Score Strategies**
```
✅ Stay alive longer > eat faster
✅ Control center of board
✅ Use systematic patterns
✅ Practice on 🔴 Difisil
```

## 🎯 Scoring Breakdown

### Point System
```
Each Apple = 10 points
Length × 10 = Potential Score

Example:
20 apples eaten = 200 points
Snake length = 23
```

### High Score Tips
1. **Survive Longer** - Each apple is guaranteed points
2. **Avoid Risks** - One mistake = game over
3. **Practice Patterns** - Consistent movements
4. **Use Borderless** - Easier for high scores

## 🏆 Leaderboard System

### How It Works
```javascript
// Top 5 scores saved
highScores = [
    { score: 450, length: 48, apples: 45, time: 180 },
    { score: 380, length: 41, apples: 38, time: 156 },
    // ... top 5 only
];
```

### Rankings
- 🥇 **#1** - Gold highlight
- 🥈 **#2** - Silver border
- 🥉 **#3** - Bronze border
- **#4-5** - Standard display

### Clear Scores
- Click "🗑️ Efase Scores"
- Confirmation required
- Permanent deletion

## 🎨 Design Philosophy

### Color Palette

**Primary:**
```css
Background: #0f2027 → #2c5364 (Dark ocean)
Primary Accent: #00ff88 (Neon green)
Secondary Accent: #ff0088 (Neon pink)
```

**Effects:**
```css
Glow: text-shadow, box-shadow with neon colors
Borders: 2px solid with neon colors
Gradients: Linear gradients for buttons
Backdrop: blur(10px) for depth
```

**Aesthetic:**
- Cyberpunk inspired
- Gaming aesthetic
- Neon lights
- Dark background
- High contrast

## 📱 Konpatibilite

### Desktop Browsers
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

### Mobile Browsers
- ✅ iOS Safari 14+
- ✅ Chrome Mobile
- ✅ Firefox Mobile
- ✅ Samsung Internet
- 📱 Touch controls included

### Features Support
- ✅ Canvas API
- ✅ LocalStorage
- ✅ CSS Animations
- ✅ Keyboard Events
- ✅ Touch Events

## 🔧 Customization

### Change Speed

Nan `script.js`:
```javascript
// Modify difficulty speeds
const speeds = {
    easy: 150,    // Change to 200 for slower
    medium: 100,
    hard: 60,
    extreme: 30   // Change to 20 for faster!
};
```

### Change Grid Size

```javascript
const gridSize = 20;  // Change to 15 for bigger tiles
                      // Change to 25 for smaller tiles
```

### Change Colors

Nan `style.css`:
```css
/* Change primary neon color */
--neon-primary: #00ff88;  /* Try #00ccff for blue */
--neon-secondary: #ff0088; /* Try #ff00ff for purple */

/* Change background */
background: linear-gradient(
    135deg, 
    #0f2027 0%,   /* Change first color */
    #2c5364 100%  /* Change second color */
);
```

### Add Power-ups (Enhancement)

```javascript
const powerUps = {
    slow: { duration: 5000, effect: () => gameSpeed *= 2 },
    fast: { duration: 3000, effect: () => gameSpeed /= 2 },
    invincible: { duration: 5000, effect: () => invincible = true }
};

function spawnPowerUp() {
    // Random position
    // Random type
    // Apply effect on collision
}
```

## 🐛 Known Issues & Solutions

### Snake Turns Too Fast?
```javascript
// Add direction queue
let directionQueue = [];

function queueDirection(newDir) {
    if (directionQueue.length < 2) {
        directionQueue.push(newDir);
    }
}
```

### Score Not Saving?
```javascript
// Check localStorage
console.log(localStorage.getItem('snakeHighScores'));

// Clear and reset
localStorage.removeItem('snakeHighScores');
```

### Performance Issues?
```javascript
// Reduce grid size
const gridSize = 25; // Fewer tiles = better performance

// Or use requestAnimationFrame
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}
```

## 🚧 Amelyorasyon Fiti

### Version 1.1
- [ ] Sound effects
- [ ] Background music
- [ ] Multiple apple types
- [ ] Obstacles
- [ ] Power-ups

### Version 2.0
- [ ] Multiplayer mode
- [ ] Online leaderboard
- [ ] Custom skins
- [ ] Level system
- [ ] Achievements

### Version 3.0
- [ ] AI opponent
- [ ] Tournament mode
- [ ] Custom maps
- [ ] Replay system
- [ ] Mobile app version

## 🎮 Advanced Features (Optional)

### Add Sound Effects

```javascript
// Create audio objects
const sounds = {
    eat: new Audio('sounds/eat.mp3'),
    gameOver: new Audio('sounds/gameover.mp3'),
    newRecord: new Audio('sounds/record.mp3')
};

// Play on events
function eatApple() {
    sounds.eat.play();
    // ... rest of code
}
```

### Add Obstacles

```javascript
let obstacles = [];

function spawnObstacle() {
    obstacles.push({
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    });
}

function checkObstacleCollision(head) {
    return obstacles.some(obs => 
        obs.x === head.x && obs.y === head.y
    );
}
```

## 🤝 Kontribitè

Kontribisyon yo akeyi! Tanpri:

1. Fork repo a
2. Kreye branch ou (`git checkout -b feature/PowerUps`)
3. Commit chanjman ou yo (`git commit -m 'Add power-ups'`)
4. Push nan branch la (`git push origin feature/PowerUps`)
5. Louvri yon Pull Request

## 📄 Lisans

MIT License - Gade [LICENSE](LICENSE) pou detay

## 🙏 Remèsiman

- Classic Snake game (Nokia inspiration)
- Canvas API documentation
- Neon design inspiration
- Gaming community

## 📊 Stats Pwojè

- **Lines of Code:** ~650
- **Files:** 3 (HTML, CSS, JS)
- **Dependencies:** None
- **Canvas Size:** 600×600px
- **Grid:** 30×30 tiles
- **Max Speed:** 30ms (33 FPS)

## 💬 FAQ

**Q: Poukisa snake pa deplase?**  
A: Game kòmanse otomatikman. Itilize flèch pou chanje direksyon.

**Q: Kijan pou mwen jwe pi rapid?**  
A: Chwazi 🔴 Difisil oswa ⚫ Ekstrem mode.

**Q: Èske mwen ka chanje koulè snake?**  
A: Wi, nan script.js, chanje gradient values.

**Q: Poukisa high score pa sove?**  
A: Verifye localStorage enabled. Pa itilize incognito mode.

**Q: Ki diferans ant Classic ak Borderless?**  
A: Classic = frape miray game over. Borderless = travèse miray.

**Q: Konbyen long snake ka vin?**  
A: Teoretikman 900 tiles (30×30 grid). Practically ~200-300.

**Q: Èske mwen ka jwe offline?**  
A: Wi, 100% offline apre premye chajman.

---

⭐ Si ou bat high score ou, bay repo a yon zetwal!

**Dat Kreyasyon:** Janvye 2026  
**Pwojè:** #16 - 30 Days 30 Projects Challenge  
**Status:** ✅ Production Ready

## 📸 Screenshots

*(Ajoute screenshot isit la)*

### Start Screen
![Start](screenshots/start.png)

### Gameplay
![Game](screenshots/game.png)

### Game Over
![Game Over](screenshots/gameover.png)

### Leaderboard
![Leaderboard](screenshots/leaderboard.png)

---

Made with 🐍 and ❤️ for classic gaming!