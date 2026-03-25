const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Set canvas size
canvas.width = 800;
canvas.height = 400;

// Paddle settings
const paddleWidth = 10;
const paddleHeight = 80;

// Player paddle
const player = {
    x: 10,
    y: canvas.height / 2 - paddleHeight / 2,
    dy: 0,
    speed: 5
};

// AI paddle
const ai = {
    x: canvas.width - 20,
    y: canvas.height / 2 - paddleHeight / 2,
    speed: 4
};

// Ball
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 8,
    dx: 4,
    dy: 4
};

// Scores
let playerScore = 0;
let aiScore = 0;

// Update scoreboard
function updateScore() {
    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("ai-score").textContent = aiScore;
}

// Draw rectangle
function drawRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

// Draw ball
function drawBall() {
    ctx.fillStyle = "#00ff88";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
    ctx.fill();
}

// Reset ball
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx *= -1;
    ball.dy = 4 * (Math.random() > 0.5 ? 1 : -1);
}

// Game loop
function update() {
    // Move player
    player.y += player.dy;

    // Prevent going out
    if (player.y < 0) player.y = 0;
    if (player.y + paddleHeight > canvas.height)
        player.y = canvas.height - paddleHeight;

    // AI movement (simple follow)
    if (ai.y + paddleHeight / 2 < ball.y) {
        ai.y += ai.speed;
    } else {
        ai.y -= ai.speed;
    }

    // Move ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Wall collision
    if (ball.y < 0 || ball.y > canvas.height) {
        ball.dy *= -1;
    }

    // Paddle collision (player)
    if (
        ball.x < player.x + paddleWidth &&
        ball.y > player.y &&
        ball.y < player.y + paddleHeight
    ) {
        ball.dx *= -1;
    }

    // Paddle collision (AI)
    if (
        ball.x > ai.x &&
        ball.y > ai.y &&
        ball.y < ai.y + paddleHeight
    ) {
        ball.dx *= -1;
    }

    // Score
    if (ball.x < 0) {
        aiScore++;
        updateScore();
        resetBall();
    }

    if (ball.x > canvas.width) {
        playerScore++;
        updateScore();
        resetBall();
    }
}

// Draw everything
function draw() {
    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Middle line
    for (let i = 0; i < canvas.height; i += 20) {
        drawRect(canvas.width / 2 - 1, i, 2, 10, "#fff");
    }

    // Draw paddles
    drawRect(player.x, player.y, paddleWidth, paddleHeight, "#00ff88");
    drawRect(ai.x, ai.y, paddleWidth, paddleHeight, "#00ff88");

    // Draw ball
    drawBall();
}

// Game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        player.dy = -player.speed;
    } else if (e.key === "ArrowDown") {
        player.dy = player.speed;
    }
});

document.addEventListener("keyup", () => {
    player.dy = 0;
});

// Start game
updateScore();
gameLoop();