import { Vector2 } from "../Core/GameManager";

export class Sprite {
    constructor(x,y,width,height,id) {
        const {resourceManager} = gameSettings.gameManager;
        this.position = new Vector2(x,y);
        this.width = width;
        this.height = height;
        this.id = id;
        this.image = resourceManager.images[id];
    }

    update(delta) {

    }

    render(ctx) {
        if(this.image) {
            if(this.image.isLoaded){
                ctx.drawImage(this.image.image,this.position.x - 32,this.position.y,96,128);
            }
        }
    }
}