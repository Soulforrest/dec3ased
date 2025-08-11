import { gridCells } from "../Helpers/grid";

export const walls = new Set();

export function setWalls({ position }) {
    walls.add(`${position.x},${position.y}`);
}

export function removeWalls({ position }) {
    walls.delete(`${position.x},${position.y}`)
}

