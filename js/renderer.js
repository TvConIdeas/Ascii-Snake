import { CONFIG } from "./config.js";

// ! ------ PINTADO DEL TABLERO ------
const DOM = {
    board: document.getElementById("game-board"), score: document.getElementById("score"),
    bestScore: document.getElementById("best-score"), status: document.getElementById("game-status"),
    overlay: document.getElementById("game-overlay"), overlayKicker: document.getElementById("overlay-kicker"),
    overlayTitle: document.getElementById("overlay-title"), overlayMessage: document.getElementById("overlay-message"),
    overlayAction: document.getElementById("overlay-action"), pauseButton: document.getElementById("pause-button")
};

export function renderGame(state) {
    const { columns, rows } = CONFIG.boardSizes[state.boardSize];
    const { glyphs } = CONFIG;
    const grid = Array.from({ length: rows }, () => Array(columns).fill(glyphs.empty));
    if (state.food) grid[state.food.y][state.food.x] = glyphs.food;
    state.snake.forEach((part, index) => { grid[part.y][part.x] = index === 0 ? CONFIG.directions[state.direction].glyph : glyphs.body; });

    const lines = [`${glyphs.corner}${glyphs.horizontal.repeat(columns)}${glyphs.corner}`];
    grid.forEach((row) => lines.push(`${glyphs.vertical}${row.join("")}${glyphs.vertical}`));
    lines.push(`${glyphs.corner}${glyphs.horizontal.repeat(columns)}${glyphs.corner}`);
    DOM.board.replaceChildren();
    lines.forEach((line, lineIndex) => {
        if (lineIndex > 0) DOM.board.append(document.createTextNode("\n"));
        for (const char of line) {
            const marker = document.createElement("span");
            marker.textContent = char;
            if (char === glyphs.food) marker.className = "food";
            else if ((char === "@" || Object.values(CONFIG.directions).some((direction) => direction.glyph === char)) && lineIndex > 0 && lineIndex < rows + 1) marker.className = "snake-head";
            else if (char === glyphs.body) marker.className = "snake-body";
            DOM.board.append(marker);
        }
    });

    DOM.score.textContent = String(state.score).padStart(4, "0");
    DOM.bestScore.textContent = String(state.bestScore).padStart(4, "0");
    lastScore = DOM.score.textContent;
    updateStatus(state.status);
}

function updateStatus(status) {
    const labels = { playing: "EN JUEGO", paused: "EN PAUSA", over: "FIN DE PARTIDA", won: "¡GANASTE!" };
    DOM.status.textContent = labels[status];
    DOM.status.dataset.state = status;
    DOM.pauseButton.disabled = status === "over" || status === "won";
    DOM.pauseButton.innerHTML = status === "paused" ? "▶ <span>Continuar</span>" : "Ⅱ <span>Pausar</span>";
    DOM.overlay.hidden = status === "playing";
    DOM.overlay.dataset.state = status;
    if (status === "paused") {
        DOM.overlayKicker.textContent = "PAUSA";
        DOM.overlayTitle.textContent = "Partida pausada";
        DOM.overlayMessage.textContent = "Presiona P o el botón para continuar.";
        DOM.overlayAction.textContent = "Continuar";
    } else if (status === "over" || status === "won") {
        DOM.overlayKicker.textContent = status === "won" ? "TABLERO COMPLETADO" : "FIN DE PARTIDA";
        DOM.overlayTitle.textContent = status === "won" ? "¡Victoria!" : "¡Game over!";
        DOM.overlayMessage.textContent = `Puntaje: ${stateScoreText()} · Presiona R o el botón para jugar otra vez.`;
        DOM.overlayAction.textContent = "Jugar otra vez";
    }
}

let lastScore = "0000";
function stateScoreText() { return lastScore; }

