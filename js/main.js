import { CONFIG } from "./config.js";
import { advanceGame, createGameState } from "./state.js";
import { bindInput } from "./input.js";
import { renderGame } from "./renderer.js";

// ! ------ LOOP PRINCIPAL CON TICK FIJO ------
const state = createGameState();
const difficulty = document.getElementById("difficulty");
state.difficulty = difficulty.value;
let previousTime = 0;
let elapsed = 0;

function draw() { renderGame(state); }

function frame(now) {
    if (!previousTime) previousTime = now;
    elapsed += Math.min(now - previousTime, 100);
    previousTime = now;
    const tick = CONFIG.tickMs[state.difficulty] || CONFIG.tickMs.normal;
    if (state.status === "playing" && elapsed >= tick) {
        elapsed %= tick;
        advanceGame(state);
        draw();
    }
    requestAnimationFrame(frame);
}

bindInput(state, () => { elapsed = 0; draw(); });
draw();
requestAnimationFrame(frame);
