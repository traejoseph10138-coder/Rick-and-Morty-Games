const gameGrid = document.getElementById('game-grid');
const playerOverlay = document.getElementById('player-overlay');
const gameFrame = document.getElementById('game-frame');
const closeBtn = document.getElementById('close-btn');

// 1. Fetch data from JSON
async function loadGames() {
    try {
        const response = await fetch('games.json');
        const games = await response.json();
        renderGames(games);
    } catch (error) {
        console.error("Error loading games:", error);
    }
}

// 2. Display games as cards
function renderGames(games) {
    games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `<h3>${game.title}</h3>`;
        
        card.onclick = () => {
            gameFrame.src = game.url;
            playerOverlay.classList.remove('hidden');
        };
        
        gameGrid.appendChild(card);
    });
}

// 3. Close the player
closeBtn.onclick = () => {
    playerOverlay.classList.add('hidden');
    gameFrame.src = ""; // Stop the game audio/logic
};

loadGames();