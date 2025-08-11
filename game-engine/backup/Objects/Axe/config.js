import { Vector2 } from "../../Core/Vector2";
import { gridCells } from "../../Helpers/grid.js";
import { Resources } from "../../Helpers/Resources.js";

export const WIDTH = 16;
export const HEIGHT = 16;

export function resource() {
    const resources = new Resources();
    return resources.images.axe;
}

export let startingPosition = new Vector2(gridCells(2),gridCells(2));