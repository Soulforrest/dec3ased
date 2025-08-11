import { GameObject } from "../Core/GameObject";
import { Vector2 } from "../Core/Vector2";
import { buildFrameMap } from "../Helpers/buildFrameMap";
import { setWalls } from "../Levels/level1";
import { Tile } from "../Objects/Tile/Tile";

export class GameMap {
    constructor(
        resource,
        id,
        tiles,
        map,
        cols,
        rows,
        tileWidth,
        tileHeight
    ) {
        this.resource = resource;
        this.id = id;
        this.cols = cols;
        this.rows = rows;
        this.mapArea = buildFrameMap(
            new Vector2(tileWidth,tileHeight),
            rows,
            cols,
            new Map()
        );
        this.completeMap = [];
        this.gameMap = this.createMap(tiles,map);
        this.gameMap.forEach((tile,i) => {
            if(this.mapArea.get(i) !== undefined){
                const tileObject = new GameObject({
                    position: tile.position
                });
                tileObject.addChild(tile);
                this.completeMap.push(tileObject);
                if(!tile.canTraverse) {
                    setWalls({position: this.mapArea.get(i)});
                }
            }
        });
    }

    createMap(tiles,map) {
        let _tiles = {};
        for(const tile of tiles) {
            _tiles[tile.char] = tile;
        }
        const explodedMap = map.split(',');
        let completeMap = explodedMap.map((id,i) => {
            if(id !== ','){
                return _tiles[id];
            }
        });
        return completeMap;
    }
}