import { GameObject } from "./GameObject";
import { Hero } from "../Objects/Hero/Hero";
import { events } from "./Events";
import { Sprite } from "./Sprite";
import { gridCells } from "../Helpers/grid";
import { settings } from "./Canvas";

export class Player extends GameObject{
    constructor(playerData) {
        super({});
        this.sprite = new Sprite({
            resource: playerData.resource,
            position: playerData.position,
            height: 1024,
            width: 1024
        });
        //this.itemPickedUp = false;
        //this.character = new Hero();
        //this.addChild(this.sprite);
    }

    render(ctx) {
        if(this.sprite.resource.isLoaded){
            ctx.drawImage(
                this.sprite.resource.image,
                0,
                0,
                1024,
                1024,
                this.position.x - 8,
                this.position.y + 10,
                32,
                32
            )
        }
    }

    // stepEntry(delta, root) {
    //     this.character.sprite.step(delta);
    //     this.character.move(delta, root);
    //     events.emit("HERO_POSITION", this.character.position);
    // }

    // render(ctx) {
    //     this.character.sprite.render(
    //         ctx,
    //         this.character.sprite.position.x,
    //         this.character.sprite.position.y
    //     )
    //     if(this.character.itemPickUpShell) {
    //         ctx.drawImage(
    //             this.character.itemPickUpShell.children[0].resource.image,
    //             this.character.sprite.position.x,
    //             this.character.sprite.position.y - 8
    //         )
    //     }
    // }

    // pickUpObject() {
    //     if(this.pickedUpItem === false){
    //         this.addChild(this.character.items[0]);
    //         this.pickedUpItem = true;
    //     }
    // }

    // stepEntry(delta, root) {
    //     this.character.sprite.step(delta);
    //     this.character.move(delta, root);
    //     events.emit("HERO_POSITION", this.character.position);
    //     //this.character.move(delta, root);
    //     // if(this.character.itemPickUpShell && this.pickedUpItem === false) {
    //     //     this.addChild(this.character.itemPickUpShell.children[0]);
    //     //     this.pickedUpItem = true;
    //     // }
    //     // if(this.character.itemPickUpShell && this.character.itemPickupTime <= 0) {
    //     //     this.removeChild(this.character.itemPickUpShell.children[0]);
    //     //     this.pickedUpItem = false;
    //     // }
    //     // this.children.forEach((child) => child.step(delta))
    //     // this.character.move(delta, root);
    // }

    // render(ctx) {
    //     this.children.forEach((child) => {
    //         child.sprite.render(
    //             ctx, 
    //             child.position.x,
    //             child.position.y 
    //         )
    //     });
    // }

    // render(ctx) {
    //     this.character.sprite.render(
    //         ctx
    //     )
    // }

    // render(ctx) {
    //     this.children.forEach((child) => {    
    //         child.render(
    //             ctx,
    //             this.character.position.x,
    //             this.character.position.y
    //         )
    //     });
    //     if(this.character.itemPickUpShell && this.pickedUpItem === true) {
    //         ctx.drawImage(
    //             this.character.itemPickUpShell.children[0].resource.image,
    //             this.character.position.x,
    //             this.character.position.y - 10
    //         )
    //     }
    // }

    // update(delta, root) {
    //     this.character.move(delta, root);
    //     if(this.pickedUpItem == false) {
    //         if(this.character.itemPickUpShell) {
    //             this.addChild(this.character.itemPickUpShell);
    //             this.pickedUpItem = true;
    //         }
    //     }
    // }

    // render(ctx) {
    //     this.character.sprite.render(
    //         ctx, 
    //         this.character.position.x, 
    //         this.character.position.y
    //     )
    //     if(this.character.itemPickUpShell) {
    //         this.character.itemPickUpShell.children[0].render(
    //             ctx,
    //             this.character.position.x,
    //             this.character.position.y - 18
    //         )
    //     }
    // }
}
