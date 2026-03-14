// ==========================================
// SHOP LOGIC
// ==========================================

const shopData = {
    unlockedColors: JSON.parse(localStorage.getItem('hippoColors')) || ['default'],
    equippedColor: localStorage.getItem('hippoEquippedColor') || 'default',
    unlockedWings: JSON.parse(localStorage.getItem('hippoWings')) || ['default'],
    equippedWing: localStorage.getItem('hippoEquippedWing') || 'default'
};

// Zombie-Erstattung (falls bereits gekauft)
if (shopData.unlockedColors.includes('zombie')) {
    shopData.unlockedColors = shopData.unlockedColors.filter(c => c !== 'zombie');
    if (shopData.equippedColor === 'zombie') {
        shopData.equippedColor = 'default';
    }
    state.totalCoins += 150;
    localStorage.setItem('flappyHippoCoins', state.totalCoins);
    elements.coins.innerText = state.totalCoins;
    
    // Speichern, damit Erstattung nur einmal passiert
    localStorage.setItem('hippoColors', JSON.stringify(shopData.unlockedColors));
    localStorage.setItem('hippoEquippedColor', shopData.equippedColor);
}

const PRODUCTS = {
    colors: {
        'default': { name: 'Lila (Standard)', cost: 0, body: '#8e44ad', dark: '#732d91', snout: '#9b59b6' },
        'green': { name: 'Grün', cost: 35, body: '#2ecc71', dark: '#27ae60', snout: '#55efc4' },
        'blue': { name: 'Blau', cost: 35, body: '#3498db', dark: '#2980b9', snout: '#74b9ff' },
        'pink': { name: 'Pink', cost: 35, body: '#fd79a8', dark: '#d63031', snout: '#ff9ff3' },
        'red': { name: 'Rot', cost: 35, body: '#e74c3c', dark: '#c0392b', snout: '#ff7675' },
        'yellow': { name: 'Gelb', cost: 35, body: '#f1c40f', dark: '#f39c12', snout: '#ffeaa7' },
        'orange': { name: 'Orange', cost: 35, body: '#e67e22', dark: '#d35400', snout: '#fab1a0' },
        'gold': { name: 'Pure Gold', cost: 200, body: '#f1c40f', dark: '#d35400', snout: '#f39c12' }
    },
    wings: {
        'default': { name: 'Standard', cost: 0, fill: '#ecf0f1', stroke: '#bdc3c7' },
        'green': { name: 'Grüne Flügel', cost: 35, fill: '#2ecc71', stroke: '#27ae60' },
        'blue': { name: 'Blaue Flügel', cost: 35, fill: '#3498db', stroke: '#2980b9' },
        'purple': { name: 'Lila Flügel', cost: 35, fill: '#9b59b6', stroke: '#8e44ad' },
        'red': { name: 'Rote Flügel', cost: 35, fill: '#e74c3c', stroke: '#c0392b' },
        'yellow': { name: 'Gelbe Flügel', cost: 35, fill: '#f1c40f', stroke: '#f39c12' },
        'orange': { name: 'Orange Flügel', cost: 35, fill: '#e67e22', stroke: '#d35400' },
        'pink': { name: 'Pinke Flügel', cost: 35, fill: '#fd79a8', stroke: '#d63031' },
        'fairy': { name: 'Feenflügel', cost: 100, fill: 'rgba(162, 155, 254, 0.8)', stroke: '#6c5ce7' },
        'bat': { name: 'Fledermaus', cost: 150, fill: '#2d3436', stroke: '#000000' },
        'gold': { name: 'Goldflügel', cost: 250, fill: '#f1c40f', stroke: '#f39c12' }
    }
};

function saveShopData() {
    localStorage.setItem('hippoColors', JSON.stringify(shopData.unlockedColors));
    localStorage.setItem('hippoWings', JSON.stringify(shopData.unlockedWings));
    localStorage.setItem('hippoEquippedColor', shopData.equippedColor);
    localStorage.setItem('hippoEquippedWing', shopData.equippedWing);
}

function buyItem(category, id) {
    const item = PRODUCTS[category][id];
    if (state.totalCoins >= item.cost) {
        state.totalCoins -= item.cost;
        localStorage.setItem('flappyHippoCoins', state.totalCoins);
        elements.coins.innerText = state.totalCoins;
        elements.shopCoinAmount.innerText = state.totalCoins;
        
        if (category === 'colors') shopData.unlockedColors.push(id);
        if (category === 'wings') shopData.unlockedWings.push(id);
        
        saveShopData();
        renderShop();
    } else {
        alert('Nicht genug Münzen!');
    }
}

function equipItem(category, id) {
    if (category === 'colors') shopData.equippedColor = id;
    if (category === 'wings') shopData.equippedWing = id;
    saveShopData();
    renderShop();
}

function renderCategory(category, containerEl) {
    containerEl.innerHTML = '';
    
    // Items generieren und nach Preis sortieren
    const items = Object.entries(PRODUCTS[category])
        .sort((a, b) => a[1].cost - b[1].cost);
        
    const unlockedList = category === 'colors' ? shopData.unlockedColors : shopData.unlockedWings;
    const equippedId = category === 'colors' ? shopData.equippedColor : shopData.equippedWing;
    
    for (const [id, itemData] of items) {
        const div = document.createElement('div');
        div.className = 'shop-item';
        
        // Preview Canvas erstellen
        const previewCanvas = document.createElement('canvas');
        previewCanvas.width = 60;
        previewCanvas.height = 40;
        previewCanvas.className = 'preview-canvas';
        const pCtx = previewCanvas.getContext('2d');
        
        // Vorschaubild zeichnen
        const col = category === 'colors' ? itemData : PRODUCTS.colors[shopData.equippedColor] || PRODUCTS.colors['default'];
        const wing = category === 'wings' ? itemData : PRODUCTS.wings[shopData.equippedWing] || PRODUCTS.wings['default'];
        
        // Hippo in die Mitte des kleinen Canvas zeichnen (x=6, y=2)
        drawHippoSprite(pCtx, 6, 2, col, wing, false);
        
        const nameEl = document.createElement('span');
        nameEl.innerText = `${itemData.name} (${itemData.cost} Münzen)`;
        
        const btn = document.createElement('button');
        const isUnlocked = unlockedList.includes(id);
        const isEquipped = (equippedId === id);
        
        if (isEquipped) {
            btn.innerText = 'Ausgerüstet';
            btn.className = 'equipped';
            btn.disabled = true;
        } else if (isUnlocked) {
            btn.innerText = 'Ausrüsten';
            btn.className = 'bought';
            btn.onclick = () => equipItem(category, id);
        } else {
            btn.innerText = 'Kaufen';
            btn.onclick = () => buyItem(category, id);
        }
        
        div.appendChild(previewCanvas);
        div.appendChild(nameEl);
        div.appendChild(btn);
        containerEl.appendChild(div);
    }
}

function renderShop() {
    elements.shopCoinAmount.innerText = state.totalCoins;
    renderCategory('colors', elements.shopColors);
    renderCategory('wings', elements.shopWings);
}

// Event Listeners for Shop UI
elements.shopBtn.addEventListener('click', () => {
    elements.shopScreen.classList.remove('hidden');
    renderShop();
});

elements.closeShopTopBtn.addEventListener('click', () => {
    elements.shopScreen.classList.add('hidden');
});