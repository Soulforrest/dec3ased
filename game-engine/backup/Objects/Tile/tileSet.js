import { Resources } from "../../Helpers/Resources";
export const H_FRAMES = 3;
export const V_FRAMES = 3;
export const TILE_WIDTH = 16;
export const TILE_HEIGHT = 16;
export const tileSet = [
            {
                id: 'longGrass',
                tileId: 0,
                canTraverse: true,
                char: 'a'
            },
            {
                id: 'sand',
                tileId: 1,
                canTraverse: true,
                char: 'b'
            },
            {
                id: 'shallowWater',
                tileId: 2,
                canTraverse: false,
                char: 'c'
            },
            {
                id: 'mud',
                tileId: 3,
                canTraverse: true,
                char: 'd'
            },
            {
                id: 'path',
                tileId: 4,
                canTraverse: true,
                char: 'e'
            },
            {
                id: 'deepWater',
                tileId: 5,
                canTraverse: false,
                char: 'f'
            },
            {
                id: 'darkWood',
                tileId: 6,
                canTraverse: true,
                char: 'g'
            },
            {
                id: 'meadow',
                tileId: 7,
                canTraverse: true,
                char: 'h'
            },
            {
                id: 'lightWood',
                tileId: 8,
                canTraverse: true,
                char: 'i'
            }
        ];

export function resource() {
    const  resources = new Resources();
    return resources.images.tiles;
}
