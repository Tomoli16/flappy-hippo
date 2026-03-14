// ==========================================
// HIPPO OBJECT
// ==========================================

function drawHippoSprite(ctx, x, y, activeColor, activeWing, isFlapping) {
    // Hintere Beine
    ctx.fillStyle = activeColor.dark; 
    ctx.beginPath();
    ctx.ellipse(x + 14, y + 28, 4, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 28, y + 28, 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Körper
    ctx.fillStyle = activeColor.body;
    ctx.beginPath();
    ctx.ellipse(x + 20, y + 16, 18, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Vordere Beine
    ctx.fillStyle = activeColor.body;
    ctx.beginPath();
    ctx.ellipse(x + 10, y + 30, 4, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 24, y + 30, 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Kopf
    ctx.fillStyle = activeColor.body;
    ctx.beginPath();
    ctx.ellipse(x + 36, y + 12, 11, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Schnauze
    ctx.fillStyle = activeColor.snout;
    ctx.beginPath();
    ctx.ellipse(x + 44, y + 16, 10, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nasenlöcher
    ctx.fillStyle = activeColor.dark;
    ctx.beginPath();
    ctx.arc(x + 42, y + 13, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 48, y + 13, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Ohren
    ctx.fillStyle = activeColor.snout;
    ctx.beginPath();
    ctx.arc(x + 32, y + 2, 3, 0, Math.PI * 2);
    ctx.fill();

    // Auge
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x + 38, y + 8, 3.5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(x + 39, y + 8, 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    // ==========================================
    // Realistischere Flügel (korrekt animiert)
    // ==========================================
    ctx.save();
    
    // Wir setzen den Drehpunkt des Flügels auf die "Schulter" des Hippos
    ctx.translate(x + 22, y + 14); 
    
    // Die Rotation richtet sich danach, ob geflattert wird oder nicht
    // Wenn geflattert wird (Aufwärtsbewegung), geht der Flügel nach unten (-Winkel)
    // Beim Fallen geht der Flügel leicht nach oben/hinten (+Winkel)
    if (isFlapping) {
        ctx.rotate(-Math.PI / 4); // Stark nach unten gerichtet beim Flattern
    } else {
        ctx.rotate(Math.PI / 8);  // Leicht nach oben gerichtet im Gleitflug
    }
    
    ctx.fillStyle = activeWing.fill;
    ctx.strokeStyle = activeWing.stroke;
    ctx.lineWidth = 1.2;
    
    // Wir zeichnen eine tropfenartige Flügelform, die nach links hinten zeigt
    ctx.beginPath();
    // Start an der Schulter
    ctx.moveTo(0, 0); 
    // Äußerer oberer Rand des Flügels
    ctx.bezierCurveTo(-10, -10, -25, -5, -30, 2); 
    // Unterer Rand mit Federn-Andeutung
    ctx.bezierCurveTo(-20, 8, -10, 6, -5, 8); 
    // Zurück zur Schulter
    ctx.bezierCurveTo(-10, 4, -2, 4, 0, 0); 
    
    ctx.fill();
    ctx.stroke();

    // Kleine Linien für ein rudimentäres Feder-Muster am Flügel
    ctx.beginPath();
    ctx.moveTo(-18, 5);
    ctx.lineTo(-14, 0);
    ctx.moveTo(-10, 5);
    ctx.lineTo(-8, 0);
    ctx.stroke();

    ctx.restore();
}

const hippo = {
    x: 50,
    y: 145,
    width: 48,
    height: 32,
    velocity: 0,
    
    draw: function() {
        const activeColor = PRODUCTS.colors[shopData.equippedColor] || PRODUCTS.colors['default'];
        const activeWing = PRODUCTS.wings[shopData.equippedWing] || PRODUCTS.wings['default'];
        
        const isFlapping = state.gameStarted && (this.velocity < 0 || state.frames % 14 < 7);
        drawHippoSprite(ctx, this.x, this.y, activeColor, activeWing, isFlapping);
    },
    
    update: function() {
        if (!state.gameStarted) return;
        this.velocity += config.GRAVITY;
        this.y += this.velocity;
        
        // Boden-Kollision
        if (this.y + this.height >= canvas.height - 20) {
            this.y = canvas.height - 20 - this.height;
            gameOver();
        }
        
        // Decken-Kollision
        if (this.y < 0) {
            this.y = 0;
            this.velocity = 0;
        }
    },
    
    flap: function() {
        this.velocity = config.FLAP_SPEED;
    }
};