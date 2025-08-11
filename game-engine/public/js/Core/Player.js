import { calculateDistance } from "../Helpers/calculateDistance";
import { GameObject } from "../Objects/GameObject";
import { CollisionBox } from "./CollisionBox";
import { Vector2 } from "./GameManager";

export class Player extends GameObject {
    constructor(x,y,width,height) {
        super({
            type: 'player',
            collisionBox: {
                x: x,
                y: y,
                width: width,
                height: height,
            },
            imageName: 'hero'
        });
        this.velocity = 2;
    }

    notOutOfBounds() {
        const {boundary,tileSize} = gameSettings;
        const left = this.facingDirection === 'left' ? tileSize.width : 0;
        const right = this.facingDirection === 'right' ? tileSize.width : 0;
        const up = this.facingDirection === 'up' ? tileSize.height : 0;
        const down = this.facingDirection === 'down' ? tileSize.height : 0; 
        return (
            this.destinationPosition.x - left > boundary.left && this.destinationPosition.x + this.width + right < boundary.right
            && this.destinationPosition.y - up > boundary.up && this.destinationPosition.y + this.height + down < boundary.down
        )
    }

    update(delta) {
        if(!gameSettings.canMove) return;

        const {inputManager} = gameSettings.gameManager;

        if(!inputManager) return;

        const distance = calculateDistance(this.position,this.destinationPosition,this.velocity);

        if(distance <= 1) {

            inputManager.heldKeys.forEach(key => {
                this.facingDirection = key.toLowerCase();
                if (!this.collided) {
                    this.moveToNewDestination();
                }
            });
        
        }

        if (this.collided) {
            if (this.facingDirection !== this.collidedDirection) {
                this.collided = false;
            }
        } 
    }

    move() {
        const key = this.controls.key;
        
        if(!key) return;

        if(key !== 'Space') {
            this.facingDirection = key.toLowerCase();
        }

        if(this.controls.keys.test(key) && !this.collided) {            
            if(this.controls.heldKeys.length < 2){
                this.move4Way(this.facingDirection);
            }
            else if(this.controls.heldKeys.length > 1) {
                this.move8Way(this.controls.heldKeys);
            }
        }

        if(this.collided && this.collidedDirection !== this.facingDirection) {
            this.collided = false;
            this.collidedDirection = '';
            this.collidedWith = '';
            this.isChecking = false;
        }

        if(this.collided && key === 'Space' && !this.isChecking) {
            this.isChecking = true;
            switch(this.collidedWith.type) {
                case 'item':
                case 'weapon': {
                    gameSettings.gameManager.itemManager.pickUpItem(this.collidedWith);
                }
                break;
                case 'npc': {
                    gameSettings.gameManager.characterManager.speakToNPC(this.collidedWith);
                }
            }
        }
    }

    moveToNewDestination() {
        if(this.notOutOfBounds()) {
            switch(this.facingDirection) {
                case 'right':
                    this.destinationPosition.x += gameSettings.tileSize.width;
                break;
                case 'left':
                    this.destinationPosition.x -= gameSettings.tileSize.width;
                break;
                case 'down':
                    this.destinationPosition.y += gameSettings.tileSize.height;    
                break;
                case 'up':
                    this.destinationPosition.y -= gameSettings.tileSize.height;
                break;
            }
        } else {
            if(!this.collided) {
                this.collided = true;
                this.collidedDirection = this.facingDirection;
            }
        }
    }

    render(ctx) {
        //Render player
        ctx.fillStyle = '#00F';
        ctx.fillRect(this.position.x,this.position.y,this.width,this.height);
        //Render collisionBox
        ctx.strokeStyle = '#F00';
        ctx.rect(
            this.position.x,
            this.position.y,
            this.width,
            this.height
        )
        ctx.stroke();
    }
}