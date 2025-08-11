import { events } from "../../Core/Events";
import { GameObject } from "../../Core/GameObject";
import { Sprite } from "../../Core/Sprite";
import { Vector2 } from "../../Core/Vector2";
import { gridCells } from "../../Helpers/grid";
import { mapItems } from "../objects";

export class Inventory extends GameObject{
    constructor() {
        super({});
        this.items = [];
        this.nextId = 0;
        events.on("HERO_PICK_UP_OBJECT", this, data => {
            const facingPosition = data.facingPosition;
            const roundPositionX = Math.round(data.position.x);
            const roundPositionY = Math.round(data.position.y);
            const gridSize = data.gridSize;
            for(let i=0; i < mapItems.length; i++){
                const item = {
                    x: gridCells(mapItems[i].x),
                    y: gridCells(mapItems[i].y)
                }
                if(item.x === roundPositionX + gridSize && item.y === roundPositionY && facingPosition === "right" ||
                    item.x === roundPositionX - gridSize && item.y === roundPositionY && facingPosition === "left" ||
                    item.x === roundPositionX && item.y + gridSize === roundPositionY && facingPosition === "down" ||
                    item.x === roundPositionX && item.y - gridSize === roundPositionY && facingPosition === "up") {
                        this.nextId+=1;
                        this.items.push({
                            id: this.nextId,
                            resource: mapItems[i].resource
                        });
                        setTimeout(() => this.removeFromInventory(), data.timeOut);
                        break;    
                    }
            }
        })
        this.renderInventory();
    }

    renderInventory() {
        this.children.forEach((child) => child.destroy())
        this.items.forEach((item, i) => {
            const sprite = new Sprite({
                resource: item.resource,
                position: new Vector2(gridCells(19) - 10, gridCells(3+i))
            })
            this.addChild(sprite);
        });
    }

    removeFromInventory(id) {
        this.items = this.items.filter(item => item.id !== id)
        this.renderInventory();
    }
}