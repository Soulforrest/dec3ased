import { Vector2 } from "../Core/Vector2";
import { buildFrameMap } from "../Helpers/buildFrameMap";
import { Tile } from "../Objects/Tile/Tile";
import { H_FRAMES, resource, TILE_HEIGHT, TILE_WIDTH, tileSet, V_FRAMES } from "../Objects/Tile/tileSet";

export class TileManager {
    constructor() {
        this.tileWidth = TILE_WIDTH;
        this.tileHeight = TILE_HEIGHT;
        this.resource = resource();
        this.hFrames = H_FRAMES;
        this.vFrames = V_FRAMES;
        this.frameSize = new Vector2(this.tileWidth,this.tileHeight);
        this.tiles = tileSet;
        this.frameMap = buildFrameMap(
            this.frameSize, 
            this.vFrames, 
            this.hFrames, 
            new Map()
        );
        this.tiles.forEach((tile, i) => {
            const tileObject = new Tile({
                id: tile.id,
                tileId: tile.tileId,
                resource: this.resource,
                frameSize: this.frameSize,
                position: this.frameMap.get(i),
                width: this.tileWidth,
                height: this.tileHeight,
                hFrames: this.hFrames,
                vFrames: this.vFrames,
                frame: i
            });
            tile.sprite = tileObject.sprite;
        });
    }
}