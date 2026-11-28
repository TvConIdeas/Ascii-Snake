import { CONFIG } from "./config.js";

// ! ------ ESTADO Y REGLAS ------
const makePoint = (x, y) => ({ x, y });
const samePoint = (a, b) => a.x === b.x && a.y === b.y;

function readBestScore() {
    try { return Number(localStorage.getItem(CONFIG.storageKey)) || 0; }
    catch { return 0; }
}

function saveBestScore(score) {
    try { localStorage.setItem(CONFIG.storageKey, String(score)); }
    catch { // * El juego sigue funcionando aunque el navegador bloquee el almacenamiento.
        return;
    }
}

export function createGameState() {
    const state = {
        snake: [], direction: "right", directionQueue: [], food: null,
        score: 0, bestScore: readBestScore(), status: "playing", difficulty: "normal", boardSize: "standard"
    };
    resetGame(state);
    return state;
}

export function resetGame(state) {
    const boardSize = CONFIG.boardSizes[state.boardSize];
    const centerX = Math.floor(boardSize.columns / 2);
    const centerY = Math.floor(boardSize.rows / 2);
    state.snake = [makePoint(centerX, centerY), makePoint(centerX - 1, centerY), makePoint(centerX - 2, centerY)];
    state.direction = "right";
    state.directionQueue = [];
    state.score = 0;
    state.status = "playing";
    state.food = placeFood(state.snake, state.boardSize);
}

export function queueDirection(state, nextDirection) {
    if (state.status !== "playing" || !CONFIG.directions[nextDirection] || state.directionQueue.length >= 2) return false;
    const lastDirection = state.directionQueue.at(-1) || state.direction;
    if (CONFIG.directions[lastDirection].opposite === nextDirection || lastDirection === nextDirection) return false;
    state.directionQueue.push(nextDirection);
    return true;
}

export function togglePause(state) {
    if (state.status === "playing") state.status = "paused";
    else if (state.status === "paused") state.status = "playing";
    else return false;
    return true;
}

function placeFood(snake, boardSizeKey) {
    const available = [];
    const boardSize = CONFIG.boardSizes[boardSizeKey];
    for (let y = 0; y < boardSize.rows; y += 1) {
        for (let x = 0; x < boardSize.columns; x += 1) {
            if (!snake.some((segment) => segment.x === x && segment.y === y)) available.push(makePoint(x, y));
        }
    }
    return available.length ? available[Math.floor(Math.random() * available.length)] : null;
}

export function advanceGame(state) {
    if (state.status !== "playing") return;
    const boardSize = CONFIG.boardSizes[state.boardSize];
    if (state.directionQueue.length) state.direction = state.directionQueue.shift();
    const vector = CONFIG.directions[state.direction];
    const head = state.snake[0];
    const nextHead = makePoint(head.x + vector.x, head.y + vector.y);
    const eating = state.food && samePoint(nextHead, state.food);
    const bodyToCheck = eating ? state.snake : state.snake.slice(0, -1);

    if (nextHead.x < 0 || nextHead.x >= boardSize.columns || nextHead.y < 0 || nextHead.y >= boardSize.rows || bodyToCheck.some((part) => samePoint(part, nextHead))) {
        state.status = "over";
        return;
    }

    state.snake.unshift(nextHead);
    if (eating) {
        state.score += CONFIG.pointsPerFood;
        if (state.score > state.bestScore) {
            state.bestScore = state.score;
            saveBestScore(state.bestScore);
        }
        state.food = placeFood(state.snake, state.boardSize);
        if (!state.food) state.status = "won";
    } else state.snake.pop();
}
