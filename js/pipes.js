// ==========================================
// PIPES LOGIC
// ==========================================

const pipes = [];

class Pipe {
    constructor() {
        let diffConfig = difficulties[state.difficulty] || difficulties['medium'];
        
        let minHeight = 50;
        let maxHeight = canvas.height - diffConfig.PIPE_GAP - 50;
        
        if (pipes.length > 0) {
            let lastTop = pipes[pipes.length - 1].top;
            let variation = 80;
            let minTop = Math.max(minHeight, lastTop - variation);
            let maxTop = Math.min(maxHeight, lastTop + variation);
            this.top = minTop + (Math.random() * (maxTop - minTop));
        } else {
            this.top = (Math.random() * (canvas.height / 2)) + 20;
        }
        
        this.bottom = this.top + diffConfig.PIPE_GAP;
        this.x = canvas.width;
        this.width = config.PIPE_WIDTH;
        this.passed = false;
    }
    
    draw() {
        ctx.fillStyle = '#2ecc71';
        // Obere Röhre
        ctx.fillRect(this.x, 0, this.width, this.top);
        // Untere Röhre
        ctx.fillRect(this.x, this.bottom, this.width, canvas.height - this.bottom);
        
        // Röhren-Ränder
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(this.x - 2, this.top - 20, this.width + 4, 20);
        ctx.fillRect(this.x - 2, this.bottom, this.width + 4, 20);
    }
    
    update() {
        let diffConfig = difficulties[state.difficulty] || difficulties['medium'];
        this.x -= diffConfig.SCROLL_SPEED;
        
        // Punktestand aktualisieren
        if (!this.passed && this.x + this.width < hippo.x) {
            state.score++;
            elements.score.innerText = state.score;
            
            // In höheren Schwierigkeitsgraden mehr Münzen sammeln
            let multiplier = state.difficulty === 'hard' ? 2 : (state.difficulty === 'medium' ? 1 : 0.5);
            
            if (state.score > state.highScore) {
                state.highScore = state.score;
                elements.highScore.innerText = state.highScore;
            }
            if (state.score >= 20 && state.level === 1) {
                state.level = 2;
                localStorage.setItem('flappyHippoLevel', state.level);
                elements.level.innerText = state.level;
            }
            this.passed = true;
        }
        
        // Kollisionserkennung
        if (hippo.x < this.x + this.width &&
            hippo.x + hippo.width > this.x &&
            (hippo.y < this.top || hippo.y + hippo.height > this.bottom)) {
            gameOver();
        }
    }
}

function updatePipes() {
    if (!state.gameStarted) return;
    
    let diffConfig = difficulties[state.difficulty] || difficulties['medium'];
    if (state.frames % diffConfig.SPAWN_RATE === 0) {
        pipes.push(new Pipe());
    }
    
    for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].update();
        
        // Röhren entfernen, die aus dem Bild sind
        if (pipes[i].x + pipes[i].width < 0) {
            pipes.splice(i, 1);
        }
    }
}

function drawPipes() {
    for (let i = 0; i < pipes.length; i++) {
        pipes[i].draw();
    }
}