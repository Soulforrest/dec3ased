import { GameMap } from "../Maps/GameMap";
import { map1, map1Cols, map1Id, map1Rows } from "../Maps/map1";

export class GameMapManager {
    constructor(options = {}) {
        this.resource = options.resource;
        this.tiles = options.tiles;
        this.tileWidth = options.tileWidth;
        this.tileHeight = options.tileHeight;
        this.gameMaps = [];
        this.currentMap = 0;
        this.cols = options.cols;
        this.rows = options.rows;
        this.createMaps();
        this.currentMapCols = map1Cols;
        this.currentMapRows = map1Rows;
    }

    get gameMap() {
        return this.gameMaps[this.currentMap].completeMap;
    }

    get mapCols() {
        return this.currentMapCols;
    }

    get mapRows() {
        return this.currentMapRows;
    }

    createMaps() {
        const firstMap = new GameMap(
            this.resource,
            map1Id,
            this.tiles,
            map1,
            map1Cols,
            map1Rows,
            this.tileWidth,
            this.tileHeight,
            this.cols,
            this.rows
        );
        this.gameMaps.push(firstMap);
    }
}