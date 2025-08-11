import { GameObject } from "../../Core/GameObject";
import { Vector2 } from "../../Core/Vector2";
import { H_FRAMES, HERO_HEIGHT, HERO_IDLE_DOWN, HERO_SCALE, HERO_VELOCITY, HERO_WIDTH, resource, startingDestinationPosition, startingPosition, V_FRAMES } from "./config";
import { animations } from './animations';
import { Sprite } from "../../Core/Sprite";
import { moveTowards } from "../../Helpers/moveTowards";
import { isSpaceFree } from "../../Helpers/grid";
import { walls } from "../../Levels/level1";
import { events } from "../../Core/Events";

export class Hero {
    constructor() {
        this.resource = resource();
        this.width = HERO_WIDTH;
        this.height = HERO_HEIGHT;
        this.velocity = HERO_VELOCITY;
        this.position = startingPosition;
        this.destinationPosition = startingDestinationPosition;
        this.animations = animations;
        this.hFrames = H_FRAMES;
        this.vFrames = V_FRAMES;
        this.startingFrame = HERO_IDLE_DOWN;
        this.scale = HERO_SCALE;
        this.facingPosition = 'right';
        this.sprite = new Sprite({
            resource: this.resource,
            frameSize: new Vector2(this.width, this.height),
            hFrames: this.hFrames,
            vFrames: this.vFrames,
            frame: this.startingFrame,
            scale: this.scale,
            position: this.position,
            width: this.width,
            height: this.height,
            animations: this.animations,
            velocity: this.velocity
        });
        this.itemPickupTime = 0;
        this.itemPickUpShell = null;
        this.checkingIfObjectNearby = false;

        events.on("HERO_HOLD_OBJECT", this, data => {
            this.onPickUpItem(data);
        });
    }

    move(delta,root) {

        const {input} = root;
        
        if(this.itemPickupTime > 0) {
            this.workOnItemPickup(delta);
            return;
        }

        if(this.itemPickupTime <= 0) {
            if(this.itemPickUpShell) {
                this.itemPickUpShell = null;
                this.checkingIfObjectNearby = false;
            }
        }
        
        const distance = moveTowards(this.position, this.destinationPosition, 1);
        
        if(distance <= 1) {
            let nextX = this.destinationPosition.x;
            let nextY = this.destinationPosition.y;
            const gridSize = 16;

            if (!input.direction) {
                this.sprite.animations.play(`idle_${this.facingPosition}`)
                return;
            }

            const facingPosition = input.direction;
            
            if(facingPosition !== 'enter'){
                this.facingPosition = facingPosition;
            }

            switch(facingPosition) {
                case 'down':
                    nextY+=gridSize;
                    this.sprite.animations.play(`walk_${this.facingPosition}`);
                    break;
                case 'up':
                    nextY-=gridSize;
                    this.sprite.animations.play(`walk_${this.facingPosition}`);
                    break;
                case 'left':
                    nextX-=gridSize;
                    this.sprite.animations.play(`walk_${this.facingPosition}`);
                    break;
                case 'right':
                    nextX+=gridSize;
                    this.sprite.animations.play(`walk_${this.facingPosition}`);
                    break;
                case 'enter':
                    if(!this.checkingIfObjectNearby){
                        this.checkingIfObjectNearby = true;
                        this.checkIfObjectNearby(gridSize, this.facingPosition);
                    }
                    break;
            }

            if(isSpaceFree(walls, nextX, nextY)) {
                this.destinationPosition.x = nextX;
                this.destinationPosition.y = nextY;
            }
        }
    }

    stepEntry(delta, root) {
        this.sprite.step(delta);
        this.move(delta, root);
        events.emit("HERO_POSITION", this.sprite.position);
    }

    render(ctx) {
        this.sprite.render(
            ctx,
            this.sprite.position.x,
            this.sprite.position.y
        );
        if(this.itemPickUpShell && this.itemPickupTime > 0) {
            ctx.drawImage(
                this.itemPickUpShell.children[0].resource.image,
                this.sprite.position.x,
                this.sprite.position.y - 8
            )
        }
    }

    checkIfObjectNearby(gridSize, facingPosition) {
        events.emit("HERO_PICK_UP_OBJECT", {
            position: this.position, 
            gridSize: gridSize, 
            facingPosition: facingPosition,
            timeOut: 2500
        });
    }

    workOnItemPickup(delta) {
        this.itemPickupTime -= delta;
        this.sprite.animations.play(`pickup_down`);
    }

    onPickUpItem({ image, position }) {
        this.destinationPosition = position;
        this.itemPickupTime = 2500;
        this.itemPickUpShell = new GameObject({});
        this.itemPickUpShell.addChild(new Sprite({
            resource: image,
            position: new Vector2(0, -18)
        }));
    }
}
