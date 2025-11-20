// Product Data - 10 Adidas Products with Local Images
const products = [
    {
        emojis: "🎾 👟",
        name: "Stan Smith",
        image: "images/1.jpg"
    },
    {
        emojis: "⭐ 🐚 👟",
        name: "Superstar",
        image: "images/2.jpg"
    },
    {
        emojis: "🚀 ☁️ 👟",
        name: "Ultraboost",
        image: "images/3.jpg"
    },
    {
        emojis: "⚽ 🇧🇷 👟",
        name: "Samba",
        image: "images/4.jpg"
    },
    {
        emojis: "⚽ 🦖 👟",
        name: "Predator",
        image: "images/5.jpg"
    },
    {
        emojis: "🦌 🏃 👟",
        name: "Gazelle",
        image: "images/6.jpg"
    },
    {
        emojis: "🏙️ 🚊 👟",
        name: "NMD",
        image: "images/7.jpg"
    },
    {
        emojis: "⚽ 👖 3️⃣",
        name: "Tiro Training Pants",
        image: "images/8.jpg"
    },
    {
        emojis: "⛰️ 🥾 🌲",
        name: "Terrex",
        image: "images/9.jpg"
    },
    {
        emojis: "🏖️ 🩴 😎",
        name: "Adilette Slides",
        image: "images/10.jpg"
    }
];

// Game State
let currentIndex = 0;
let isFlipped = false;
let timeRemaining = 20;
let timerInterval = null;
let isTimeout = false;

// DOM Elements
const card = document.getElementById('card');
const emojiDisplay = document.getElementById('emojiDisplay');
const productName = document.getElementById('productName');
const productImage = document.getElementById('productImage');
const currentPosition = document.getElementById('currentPosition');
const totalProducts = document.getElementById('totalProducts');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const timerDisplay = document.getElementById('timerDisplay');

// Initialize Game
function initGame() {
    totalProducts.textContent = products.length;
    updateCard();
    updateNavigation();
    startTimer();
}

// Update Card Display
function updateCard() {
    const currentProduct = products[currentIndex];
    emojiDisplay.textContent = currentProduct.emojis;
    productName.textContent = currentProduct.name;
    productImage.src = currentProduct.image;
    productImage.alt = currentProduct.name;
    currentPosition.textContent = currentIndex + 1;

    // Reset flip state when changing cards
    if (isFlipped) {
        card.classList.remove('flipped');
        isFlipped = false;
    }
}

// Update Navigation Buttons
function updateNavigation() {
    // Disable Previous button on first card
    prevBtn.disabled = currentIndex === 0;

    // Disable Next button on last card
    nextBtn.disabled = currentIndex === products.length - 1;
}

// Timer Functions
function startTimer() {
    stopTimer(); // Clear any existing timer
    timeRemaining = 20;
    isTimeout = false;
    card.classList.remove('timeout');
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            stopTimer();
            handleTimeout();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    timerDisplay.textContent = timeRemaining;

    // Add warning style when time is running low
    if (timeRemaining <= 5 && timeRemaining > 0) {
        timerDisplay.classList.add('warning');
    } else {
        timerDisplay.classList.remove('warning');
    }

    // Add critical style when time is up
    if (timeRemaining <= 0) {
        timerDisplay.classList.add('critical');
    } else {
        timerDisplay.classList.remove('critical');
    }
}

function handleTimeout() {
    isTimeout = true;
    card.classList.add('timeout');
}

// Flip Card
function flipCard() {
    card.classList.toggle('flipped');
    isFlipped = !isFlipped;

    // Stop timer when card is flipped
    if (isFlipped) {
        stopTimer();
    }
}

// Navigate to Previous Card
function goToPrevious() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
        updateNavigation();
        startTimer();
    }
}

// Navigate to Next Card
function goToNext() {
    if (currentIndex < products.length - 1) {
        currentIndex++;
        updateCard();
        updateNavigation();
        startTimer();
    }
}

// Event Listeners
card.addEventListener('click', flipCard);
prevBtn.addEventListener('click', goToPrevious);
nextBtn.addEventListener('click', goToNext);

// Keyboard Support (Enhancement)
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowLeft':
            goToPrevious();
            break;
        case 'ArrowRight':
            goToNext();
            break;
        case ' ':
        case 'Enter':
            e.preventDefault(); // Prevent page scroll on spacebar
            flipCard();
            break;
    }
});

// Touch Support for Mobile (Swipe)
let touchStartX = 0;
let touchEndX = 0;

card.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

card.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - go to next
            goToNext();
        } else {
            // Swipe right - go to previous
            goToPrevious();
        }
    }
}

// Initialize the game when page loads
initGame();

// Console Easter Egg
console.log('%c🎯 Adidas Emoji Game 🎯', 'font-size: 20px; font-weight: bold; color: #000;');
console.log('%cBuilt with ❤️ for Adidas', 'font-size: 14px; color: #767676;');
console.log('%cKeyboard shortcuts: ← → (navigate) | Space/Enter (flip)', 'font-size: 12px; color: #00A85D;');
