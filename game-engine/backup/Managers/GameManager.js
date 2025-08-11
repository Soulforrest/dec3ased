import { GameLoop } from '../Core/GameLoop.js';
import { gridCells } from '../Helpers/grid.js';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../Helpers/Helper.js';
import { ObjectManager } from './ObjectManager.js';

export class GameManager {
    constructor(gameManager = {}) {
        const objectManager = new ObjectManager();
        this.ctx = gameManager.helper.getCtx();
        gameManager.gameMapManager.gameMap.forEach((gM) => gameManager.mainScene.addChild(gM));
        gameManager.mainScene.addChild(gameManager.player);
        objectManager.mapObjects.forEach((object) => gameManager.mainScene.addChild(object));
        gameManager.camera.position = gameManager.player.character.position;
        gameManager.mainScene.addChild(gameManager.camera);
        this.input = gameManager.input;
        this.gameManager = gameManager;
    }
    run() {
        const gameLoop = new GameLoop(
            (delta) => { this.gameManager.mainScene.stepEntry(delta, this) },
            () => {
                this.ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
                this.ctx.save();
                if(this.gameManager.camera.active)
                    this.ctx.translate(this.gameManager.camera.position.x, this.gameManager.camera.position.y); 
                this.gameManager.mainScene.render(this.ctx,0,0);
                this.ctx.restore();
                this.ctx.fillStyle = "sandybrown";
                this.ctx.lineWidth = "1";
                this.ctx.fillRect(
                    gridCells(19) - 10,
                    gridCells(3),
                    16,
                    5 * 16
                )
                this.ctx.stroke();
                this.ctx.closePath();
                this.ctx.strokeStyle = "brown";
                this.ctx.rect(
                    gridCells(19) - 10,
                    gridCells(3),
                    16,
                    5 * 16
                )
                this.ctx.stroke();
                this.ctx.closePath();
                this.gameManager.inventory.children.forEach((item) => {
                    this.ctx.drawImage(
                        item.resource.image,
                        item.position.x,
                        item.position.y
                    )
                });                
            }
        )
        gameLoop.start();
    }
}