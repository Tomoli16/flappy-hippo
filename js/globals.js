// ==========================================
// GLOBALS & STATE
// ==========================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game Constants
const config = {
    GRAVITY: 0.15,
    FLAP_SPEED: -4.5,
    SPAWN_RATE: 90,
    PIPE_WIDTH: 50,
    PIPE_GAP: 130,
    SCROLL_SPEED: 2
};

// Difficulty Settings
const difficulties = {
    easy: { PIPE_GAP: 150, SCROLL_SPEED: 1.5, SPAWN_RATE: 100 },
    medium: { PIPE_GAP: 130, SCROLL_SPEED: 2, SPAWN_RATE: 90 },
    hard: { PIPE_GAP: 100, SCROLL_SPEED: 3, SPAWN_RATE: 75 }
};

// Game State
const state = {
    frames: 0,
    score: 0,
    highScore: parseInt(localStorage.getItem('flappyHippoHighScore')) || 0,
    totalCoins: parseInt(localStorage.getItem('flappyHippoCoins')) || 0,
    level: parseInt(localStorage.getItem('flappyHippoLevel')) || 1,
    difficulty: localStorage.getItem('flappyHippoDifficulty') || 'medium',

    gameActive: true,
    gameStarted: false,
    plateauX: 20,
    roundStartHighScore: parseInt(localStorage.getItem('flappyHippoHighScore')) || 0
};

// DOM Elements
const elements = {
    score: document.getElementById('score'),
    highScore: document.getElementById('highScore'),
    coins: document.getElementById('coins'),
    level: document.getElementById('level'),
    gameOverScreen: document.getElementById('gameOverScreen'),
    finalScore: document.getElementById('finalScore'),
    finalHighScore: document.getElementById('finalHighScore'),
    earnedCoins: document.getElementById('earnedCoins'),
    newHighScoreMsg: document.getElementById('newHighScoreMsg'),
    restartBtn: document.getElementById('restartBtn'),
    shopBtn: document.getElementById('shopBtn'),
    shopScreen: document.getElementById('shopScreen'),
    closeShopTopBtn: document.getElementById('closeShopTopBtn'),
    shopCoinAmount: document.getElementById('shopCoinAmount'),
    shopColors: document.getElementById('shopColors'),
    shopWings: document.getElementById('shopWings'),
    difficultySelect: document.getElementById('difficultySelect')
};

// Initialize UI
elements.highScore.innerText = state.highScore;
elements.coins.innerText = state.totalCoins;
elements.level.innerText = state.level;
if(elements.difficultySelect) elements.difficultySelect.value = state.difficulty;
