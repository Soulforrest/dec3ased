import { Vector2 } from "../Core/GameManager";

export class Grid {
    constructor(id,rows,cols,starti,startj) {
        this.id = id;
        this.rows = rows;
        this.cols = cols;
        this.grid = new Map();
        this.walls = new Set();
        this.ref = 0;
        this.i = starti;
        this.j = startj;
        this.activeGrid = [];
        this.center = {
            x: 0,
            y: 0,
            id: 0
        }
        this.createGrid();
    }

    createGrid() {
        const {logger} = gameSettings;
        const {gridManager} = gameSettings.gameManager;
        let tileId = 0;
        for(let x=0; x<this.cols; x++) {
            tileId = x;
            for(let y=0; y<this.rows; y++) {
                this.grid.set(
                    this.ref,
                    {
                        position: new Vector2(
                            gridManager.gridCells(y),
                            gridManager.gridCells(x)
                        ),
                        id: this.ref++ 
                    }
                )
            }
        }
        logger.success('Grid has been added.');
    }

    addWall(id,collision) {
        const {logger} = gameSettings;
        this.walls.add(`"id":${id},"collisionBox":{"left":${collision.left},"right":${collision.right},"up":${collision.up},"down":${collision.down}}`);
        logger.success(`${id} has wall.`);
    }

    removeWall(x,y) {
        this.walls.delete(`${x},${y}`);
    }

    isSpaceFree(x,y) {
        return this.walls.has(`(${x},${y})`);
    }

    update() {
        // const {cameraManager} = gameSettings.gameManager;
        // if(this.id !== '' && cameraManager) {
        //     this.i = Math.abs(camera.i);
        //     this.j = Math.abs(camera.j);
        // }     
    }

    render(ctx) {
        // const {cameraManager} = gameSettings.gameManager;
        // const {gridManager} = gameSettings.gameManager;
        // const cols = gridManager.cols;
        // const rows = gridManager.rows;
        // const tileWidth = gameSettings.tileSize.width;
        // const tileHeight = gameSettings.tileSize.height;
        // let tileId = 0;
        // let camX = 0;
        // let camY = 0;
        // if(cameraManager) {
        //     camX = camera.position.x;
        //     camY = camera.position.y;
        // }
        // let $i = this.i;
        // let $j = this.cols * this.j;
        // ctx.beginPath();
        // for(let i=0; i<cols + 1; i++) {
        //     tileId = ($i++) + $j;
        //     for(let j=0; j<rows + 1; j++) {
        //         // const id = this.grid.get(tileId).id;
        //         // const x = this.grid.get(tileId).position.x + camera.gridPosition.current.x - tileWidth;
        //         // const y = this.grid.get(tileId).position.y + camera.gridPosition.current.y - tileHeight;
        //         //ctx.rect(x,y,tileWidth,tileHeight);
        //         // const len = tileId.toString().length;
        //         // const letterDistance = len === 1 ? (tileWidth / 2) - 4 : len === 2 ? (tileWidth / 2) - 4 : len === 3 ? (tileWidth / 2) - 6 : 0; 
        //         // ctx.font = "8px serif";
        //         // ctx.fillStyle= "lime";
        //         // ctx.fillText(`${id}`,x+letterDistance, y+12);
                
        //     tileId+=this.cols;
        //     }
        // }
           
        // ctx.stroke();
        // ctx.closePath();
    }
}