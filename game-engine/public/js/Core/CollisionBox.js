import { Vector2 } from "./GameManager";

export class CollisionBox {
    constructor(type,x,y,width,height,name) {
        this.type = type;
        this.position = new Vector2(x,y);
        this.destinationPosition = new Vector2(x,y);
        this.width = width;
        this.height = height;
        this.collisionBox = {
            left: this.position.x,
            up: this.position.y,
            right: this.position.x + this.width,
            down: this.position.y + this.height
        }
        this.collided = false;
        if(this.type === 'Item') {
            this.itemIsPickedUp = false;
        }
    }

    hasCollided(player) {
        const {width,height} = gameSettings.tileSize;
        const left = player.facingDirection === 'left' ? width : 0;
        const right = player.facingDirection === 'right' ? width : 0;
        const up = player.facingDirection === 'up' ? height : 0;
        const down = player.facingDirection === 'down' ? height : 0;
        return player.destinationPosition.x + player.width > this.collisionBox.left - right
                && player.destinationPosition.y + player.height > this.collisionBox.up - down
                    && player.destinationPosition.y < this.collisionBox.down + up
                        && player.destinationPosition.x < this.collisionBox.right + left;
    }
}