// ==========================================
// MAIN GAME LOGIC
// ==========================================

// Steuerung
function flapEvent(e) {
    // Falls Klick auf Shop Button war, nicht ausführen
    if (e.target.tagName.toLowerCase() === 'button') return;
    
    if (e.type !== 'mousedown') e.preventDefault();
    
    if (state.gameActive) {
        if (!state.gameStarted) {
            state.gameStarted = true;
        }
        hippo.flap();
    }
}

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        flapEvent(e);
    }
});

canvas.addEventListener('mousedown', flapEvent);
canvas.addEventListener('touchstart', flapEvent, {passive: false});

elements.restartBtn.addEventListener('click', resetGame);

function gameOver() {
    state.gameActive = false;
    
    let coinsToEarn = state.score;
    let brokeHighScore = false;
    
    // Highscore speichern
    if (state.score > state.roundStartHighScore) {
        brokeHighScore = true;
        state.highScore = state.score;
        localStorage.setItem('flappyHippoHighScore', state.highScore);
    }
    
    // Bedingung für dreifache Münzen
    let tripleThreshold = state.roundStartHighScore > 35 
        ? state.roundStartHighScore / 2 
        : state.roundStartHighScore * (2 / 3);
        
    let multiplier = state.difficulty === 'hard' ? 2 : (state.difficulty === 'medium' ? 1 : 0.5);
    coinsToEarn = Math.floor(coinsToEarn * multiplier);
        
    if (state.score >= tripleThreshold && state.score > 0) {
        coinsToEarn *= 3; 
    }
    
    // Münzen aktualisieren
    state.totalCoins += coinsToEarn;
    localStorage.setItem('flappyHippoCoins', state.totalCoins);
    elements.coins.innerText = state.totalCoins;
    
    // UI aktualisieren
    if (brokeHighScore) {
        elements.newHighScoreMsg.classList.remove('hidden');
    } else {
        elements.newHighScoreMsg.classList.add('hidden');
    }
    
    elements.gameOverScreen.classList.remove('hidden');
    elements.finalScore.innerText = state.score;
    elements.finalHighScore.innerText = state.highScore;
    elements.earnedCoins.innerText = coinsToEarn;
}

function resetGame() {
    hippo.y = 145;
    hippo.velocity = 0;
    pipes.length = 0;
    state.score = 0;
    state.plateauX = 20;
    state.roundStartHighScore = state.highScore;
    
    elements.score.innerText = state.score;
    elements.level.innerText = state.level;
    state.frames = 0;
    state.gameActive = true;
    state.gameStarted = false;
    
    elements.gameOverScreen.classList.add('hidden');
    elements.newHighScoreMsg.classList.add('hidden');
    
        lastRenderTime = 0;
        logicAccumulator = 0;
        requestAnimationFrame(gameLoop);
    if (state.level === 1) {
        ctx.fillStyle = '#70c5ce';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#ded895';
        ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
        ctx.fillStyle = '#73bf2e';
        ctx.fillRect(0, canvas.height - 25, canvas.width, 5);
    } else {
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.arc(260, 60, 25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#34495e';
        ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
        ctx.fillStyle = '#16a085';
        ctx.fillRect(0, canvas.height - 25, canvas.width, 5);
    }
}

function drawPlateau() {
    if (state.plateauX + 90 < 0) return;
    
    ctx.fillStyle = '#7f8c8d';
    ctx.fillRect(state.plateauX, 177, 80, canvas.height - 177 - 20);
    
    ctx.fillStyle = '#27ae60';
    ctx.fillRect(state.plateauX - 5, 170, 90, 15);
}

let lastRenderTime = 0;
let logicAccumulator = 0;
const TIME_STEP = 1000 / 120; // Garantiert 120 Logik-Updates pro Sekunde (wie auf deinem Mac lokal)

function gameLoop(timestamp) {
    if (!state.gameActive) return;
    requestAnimationFrame(gameLoop);

    if (!lastRenderTime) {
        lastRenderTime = timestamp;
        return; // Im ersten Frame nur Zeit initialisieren
    }

    let deltaTime = timestamp - lastRenderTime;
    lastRenderTime = timestamp;

    // Verhindern, dass nach Tab-Wechsel riesige Zeitsprünge passieren
    if (deltaTime > 100) deltaTime = 100;

    logicAccumulator += deltaTime;

    // Fixed Timestep Loop (Entkoppelt Physik von der Framerate des Monitors)
    while (logicAccumulator >= TIME_STEP) {
        if (!state.gameActive) break;

        if (state.gameStarted) {
            state.frames++;
            // Plateau auf Basis der Schwierigkeit mitbewegen
            let diffConfig = difficulties[state.difficulty] || difficulties['medium'];
            if (state.plateauX + 90 >= 0) {
                state.plateauX -= diffConfig.SCROLL_SPEED;
            }
        }
        hippo.update();
        updatePipes();
        
        logicAccumulator -= TIME_STEP;
    }

    // Rendern nach der Logik
    if (state.gameActive) {
        drawBackground();
        drawPlateau();
        drawPipes();
        hippo.draw();
    }
}

// Set difficulty right before game starts if user changed it
elements.difficultySelect.addEventListener('change', (e) => {
    state.difficulty = e.target.value;
    localStorage.setItem('flappyHippoDifficulty', state.difficulty);
});

// Spiel automatisch starten beim ersten Aufruf
requestAnimationFrame(gameLoop);