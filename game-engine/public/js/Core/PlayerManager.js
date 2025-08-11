import { Vector2 } from "./GameManager";
import { Player } from "./Player";

export class PlayerManager {
    constructor(x,y,width = 32, height = 64) {
        this.position = new Vector2(x,y);
        this.width = width;
        this.height = height;
        this.player = new Player(this.position.x,this.position.y,width,height);
    }

    addPlayerToScene() {
        const {sceneManager} = gameSettings.gameManager;
        sceneManager.addToScene(this.player);
    }
 
    update(ctx) {
        // if(this.player) {
        //     this.player.update(ctx);
        // }
    }

    render(ctx) {
        // if(this.player) {
        //     this.player.render(ctx);
        // }
    }
}