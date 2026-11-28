// ! ------ CONFIGURACIÓN DEL JUEGO ------
export const CONFIG = {
    boardSizes: {
        small: { columns: 10, rows: 9 },
        standard: { columns: 17, rows: 15 },
        large: { columns: 24, rows: 21 }
    },
    pointsPerFood: 10,
    storageKey: "tvci_ascii_snake_best_score",
    tickMs: { slow: 190, normal: 135, fast: 90 },
    glyphs: { empty: "·", head: "@", body: "o", food: "*", horizontal: "-", vertical: "|", corner: "+" },
    directions: {
        up: { x: 0, y: -1, opposite: "down", glyph: "^" },
        down: { x: 0, y: 1, opposite: "up", glyph: "v" },
        left: { x: -1, y: 0, opposite: "right", glyph: "<" },
        right: { x: 1, y: 0, opposite: "left", glyph: ">" }
    }
};

export const DIFFICULTIES = Object.keys(CONFIG.tickMs);
