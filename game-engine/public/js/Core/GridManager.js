//GridManager class

import { Grid } from "../Grids/Grid";

/**
 * Allows use of a grid in 2d tile based game
 * Renders for test purposes only
 * @method addToGameManager //Add this manager to the game manager
 * @method gridCells //return euclidian position on grid * tile size
 * @method addGrid //add grid to use
 * @method update //update grid
 * @method render //render grid during testing
 */

export class GridManager {
    constructor() {
        const {
            windowSize,
            tileSize
        } = gameSettings;
        //dimensions for grid in viewport
        this.startingX = windowSize.offsetX + tileSize.width;
        this.startingY = windowSize.offsetY + tileSize.height;
        this.width = windowSize.width;
        this.height = windowSize.height;
        //tile size
        this.tileHeight = tileSize.height;
        this.tileWidth = tileSize.width;
        //current active grid
        this.activeGrid = 0;
        //number of rows and columns to use
        this.cols = Math.round(this.width / this.tileWidth);
        this.rows = Math.round(this.height / this.tileHeight);
        //an array of grids to be used in game
        this.grids = [];
        this.createBoundary();
    }

    gridCells(cell) {
        return cell * this.tileWidth; 
    }
    
    //Add a grid
    addGrid(id = '',rows = this.rows,cols = this.cols,starti = 0,startj = 0) { 
        this.grids.push(new Grid(id,rows,cols,starti,startj));
    }

    addWall(id,{collision}) {
        this.grids[1].addWall(id,collision);
    }

    isSpaceFree(collision) {
        return this.grids[1].isSpaceFree(collision);
    }

    addGridToScene() {
        const {sceneManager} = gameSettings.gameManager;
        const {logger} = gameSettings;
        sceneManager.addToScene(this.grids[1]);

        logger.success('Grid has been added to scene.');
    }

    createBoundary() {
        const {logger} = gameSettings;
    
        gameSettings['boundary'] = {
            x: this.gridCells(0),
            y: this.gridCells(0),
            up: this.gridCells(0),
            right: this.gridCells(this.cols),
            down: this.gridCells(this.rows),
            left: this.gridCells(0),
            width: this.gridCells(this.cols),
            height: this.gridCells(this.rows)
        };
        logger.success('Boundary has been created.');
    }

    //Update active grid
    update(delta) {
        if (this.grids.length > 1) {
            this.grids[1].update(delta);
        }
    }

    //Render active grid
    render(ctx) {
        if(gameSettings.testMode) {
            const {boundary} = gameSettings;
            
            ctx.strokeStyle = gameSettings.gridStrokeStyle;
            
            //Clear space
            ctx.clearRect(
                0,
                0,
                this.width,
                this.height
            );

            if(this.grids.length > 1) {
                this.grids[1].render(ctx);
            }
            
            //Perimiter
            if(boundary) {
                ctx.beginPath();
                ctx.lineWidth = "1";
                ctx.strokeStyle = '#F00';
                ctx.rect(
                    boundary.x,
                    boundary.y,
                    boundary.width,
                    boundary.height
                );
                ctx.stroke();
                ctx.closePath();
                ctx.lineWidth = "1";
            }
        }
    }
}