import { Canvas, settings } from './Core/Canvas.js';
import { GameLoop } from './Core/GameLoop.js';
import { GameMapManager } from './Managers/GameMapManager.js';
import { TileManager } from './Managers/TileManager.js';
import { Input } from './Core/Input.js';
import { Camera } from './Core/Camera.js';
import { Vector2 } from './Core/Vector2.js';
import { Player } from './Core/Player.js';
import { gridCells } from './Helpers/grid.js';
import { Resources } from './Helpers/Resources.js';

window.addEventListener('DOMContentLoaded', () => {
    const resources = new Resources();
    const canvas = new Canvas({
        height: 180,
        width: 320,
        screenWidth: window.innerWidth,
        screenHeight: window.innerHeight,
        canvasId: 'game-canvas'
    });
    const cols = settings.cols = Math.round(settings.width / 16);
    const rows = settings.rows = Math.round(settings.height / 16);
    const ctx = settings.ctx = document.getElementById(settings.canvasId).getContext("2d");
    const tileManager = settings.tileManger = new TileManager();
    const input = settings.input = new Input();
    const camera = settings.camera = new Camera();
    const player = new Player({
        resource: resources.images.new,
        position: new Vector2(0,0)
    });
    player.destinationPosition = new Vector2(0,0);
    settings.player = player;
    const gameMapManager = settings.gameMapManager = new GameMapManager({
        cols: cols,
        rows: rows-2,
        resource: tileManager.resource,
        tiles: tileManager.tiles,
        tileWidth: tileManager.tileWidth,
        tileHeight: tileManager.tileHeight
    });
    settings.startingX = 0;
    settings.startingY = 0;
    settings.timeComplete = 0;
    settings.timeToComplete = 100;
    settings.currentTile = new Vector2(0,0);
    settings.mapSpeed = new Vector2(0,0);
    settings.mainScene.destinationPosition = new Vector2(gridCells(0),gridCells(0));
    settings.gameMap = gameMapManager.gameMap;  
    settings.screenLocked = false;
    settings.halfWayScreenX = Math.round(settings.gameMapManager.cols / 2);
    settings.halfWayScreenY = Math.round(settings.gameMapManager.rows / 2);  
    settings.halfWayMapX = Math.round(settings.gameMapManager.mapCols / 2);
    settings.halfWayMapY = Math.round(settings.gameMapManager.mapRows / 2);      
    const loop = new GameLoop(
        (delta)=> canvas.update(delta),
        () => canvas.render(ctx,0,0)
    );
    loop.start();
});