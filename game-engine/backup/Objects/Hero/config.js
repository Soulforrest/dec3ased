import { Vector2 } from "../../Core/Vector2";
import { gridCells } from "../../Helpers/grid.js";
import { Resources } from "../../Helpers/Resources.js";

export const HERO_WIDTH = 16;
export const HERO_HEIGHT = 16;
export const HERO_VELOCITY = 1;
export const H_FRAMES = 4;
export const V_FRAMES = 5;
export const HERO_IDLE_DOWN = 0;
export const HERO_IDLE_UP = 4; 
export const HERO_IDLE_LEFT = 8;
export const HERO_IDLE_RIGHT = 12;
export const HERO_SCALE = 1;

export let startingPosition = new Vector2(gridCells(0),gridCells(2));
export let startingDestinationPosition = new Vector2(gridCells(0), gridCells(2));

export function resource() {
    const resources = new Resources();
    return resources.images.hero2;
}