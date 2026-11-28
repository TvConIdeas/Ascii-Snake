// ! ------ ENTRADAS DE TECLADO Y TÁCTILES ------
import { queueDirection, resetGame, togglePause } from "./state.js";

export function bindInput(state, onChange) {
    const directionsByKey = {
        ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down",
        ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right"
    };
    document.addEventListener("keydown", (event) => {
        const direction = directionsByKey[event.key];
        if (direction) {
            event.preventDefault();
            queueDirection(state, direction);
            onChange();
        } else if (event.key.toLowerCase() === "p" || event.code === "Space") {
            event.preventDefault();
            if (togglePause(state)) onChange();
        } else if (event.key.toLowerCase() === "r" || (event.key === "Enter" && state.status !== "playing")) {
            event.preventDefault();
            resetGame(state);
            onChange();
        }
    });

    document.querySelectorAll("[data-direction]").forEach((button) => {
        button.addEventListener("click", () => { queueDirection(state, button.dataset.direction); onChange(); });
    });
    document.getElementById("pause-button").addEventListener("click", () => { if (togglePause(state)) onChange(); });
    document.getElementById("restart-button").addEventListener("click", () => { resetGame(state); onChange(); });
    document.getElementById("overlay-action").addEventListener("click", () => {
        if (state.status === "paused") togglePause(state);
        else resetGame(state);
        onChange();
    });
    document.getElementById("difficulty").addEventListener("change", (event) => { state.difficulty = event.target.value; onChange(); });

  document.getElementById("board-size").addEventListener("change", (event) => {
    state.boardSize = event.target.value;
    resetGame(state);
    onChange();
  });

    let pointerStart = null;
    const board = document.getElementById("game-board");
    board.addEventListener("pointerdown", (event) => { pointerStart = { x: event.clientX, y: event.clientY }; });
    board.addEventListener("pointerup", (event) => {
        if (!pointerStart) return;
        const dx = event.clientX - pointerStart.x;
        const dy = event.clientY - pointerStart.y;
        pointerStart = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        queueDirection(state, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
        onChange();
    });
    board.addEventListener("pointercancel", () => { pointerStart = null; });
}
