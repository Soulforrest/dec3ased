import { CollisionBox } from "../Core/CollisionBox";
import { Vector2 } from "../Core/GameManager";
import { Sprite } from "../Sprites/Sprite";

export class GameObject extends CollisionBox {
    constructor(objectData = {}) {
        super(
            objectData.type,
            objectData.collisionBox.x,
            objectData.collisionBox.y,
            objectData.collisionBox.width,
            objectData.collisionBox.height,
            objectData.imageName
        );
        this.data = {
            id: 'pinetree',
            width: objectData.width,
            height: objectData.height,
            position: new Vector2(objectData.x,objectData.y)
        }
        this.sprite = new Sprite(this.data.position.x,this.data.position.y,this.data.width,this.data.height,this.data.id);
        //this.collision = `"id":${objectData.id},"collisionBox":{"left":${x},"right":${x+width},"up":${y},"down":${y+height}}`;
    }

    get objectIsItem() {
        return this.itemIsPickedUp;
    }

    update(delta) {
        const {player} = gameSettings.gameManager.playerManager;
        
        if (this.hasCollided(player)) {
            player.collided = true;
            player.collidedDirection = player.facingDirection;
        }
    }

    render(ctx) {
        // ctx.fillStyle = '#F00';
        // ctx.fillRect(this.sprite.position.x,this.sprite.position.y,this.sprite.width,this.sprite.height);
        // ctx.fillStyle = '#0F0';
        // ctx.fillRect(this.position.x,this.position.y,this.width,this.height);
        this.sprite.render(ctx);
        // if(this.data) {
        //     this.data.render(ctx,this);
        // } else {
        //     const x = this.objectX;
        //     const y = this.objectY;
        //     const width = this.objectWidth;
        //     const height = this.objectHeight;
        //     ctx.fillStyle = '#F00';
        //     ctx.fillRect(x,y,width,height);
        // }
        // if(this.sprite) {
        //     //this.sprite.render(ctx);
        // }
        // if(this.data.renderToolTip) {
        //     this.data.renderToolTip(ctx,this);
        // }
        //this.renderCollisionBox(ctx);
    }
}