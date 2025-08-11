import { events } from "../../Core/Events";
import { GameObject } from "../../Core/GameObject";
import { Sprite } from "../../Core/Sprite";
import { Vector2 } from "../../Core/Vector2";
import { removeWalls, setWalls } from "../../Levels/level1";
import { HEIGHT, resource, startingPosition, WIDTH } from "./config";

export class Axe extends GameObject {
    constructor(x, y) {
        super({
            position: new Vector2(x, y)
        });
        this.resource = resource();
        this.width = WIDTH;
        this.height = HEIGHT;
        this.sprite = new Sprite({
            resource: this.resource,
            frameSize: new Vector2(this.width, this.height),
            position: this.position
        });
        
        setWalls({position: this.position});
        
        this.addChild(this.sprite);

        events.on("HERO_PICKUP_OBJECT", this, (heroData) => {
            const facingPosition = heroData.facingPosition;
            const roundPositionX = Math.round(heroData.position.x);
            const roundPositionY = Math.round(heroData.position.y);
            const gridSize = heroData.gridSize;
            if(roundPositionX + gridSize === this.position.x && roundPositionY === this.position.y && facingPosition === 'right' 
                || roundPositionX - gridSize === this.position.x && roundPositionY === this.position.y && facingPosition === 'left'
                || roundPositionX === this.position.x && roundPositionY + gridSize === this.position.y && facingPosition === 'down' 
                || roundPositionX === this.position.x && roundPositionY - gridSize === this.position.y && facingPosition === 'up') {
                this.onCollide();
            }
        })
    }

    onCollide() {
        //remove this item from the scene
        this.destroy();
        //remove the wall
        removeWalls({position: this.position });
        events.emit("HERO_HOLD_OBJECT", {
            image: resource(),
            position: this.position
        })
    }
}