import { Item } from "../Objects/Items/Item";
import { mapItems } from "../Objects/objects";
import { gridCells, isSpaceFree } from "../Helpers/grid";
import { events } from "../Core/Events";
import { removeWalls, setWalls } from "../Levels/level1";
import { Vector2 } from "../Core/Vector2";
import { map1Cols, map1Rows } from "../Maps/map1";

export class ObjectManager {
    constructor() {
        this.items = [];
        this.pickedUpItem = 0;
        this.area = new Set();
        mapItems.forEach((item,i) => {
            if(item.id === 'tree') {
                let count = 10;
                while(count > 0) {
                    let position = {
                        x: gridCells(Math.round(Math.random() * map1Cols)),
                        y: gridCells(Math.round(Math.random() * map1Rows - 1))
                    }
                    if(!this.area.has(`${position.x},${position.y}`)){
                        this.items.push(new Item(
                            item.id,
                            i+count,
                            item.resource,
                            position.x,
                            position.y,
                            item.width,
                            item.height
                        ));
                        this.area.add(`${position.x},${position.y}`);
                        count--;
                    }
                }
            } else 
                this.addItemToWorld(item,i)
        });
        events.on("HERO_PICK_UP_OBJECT", this, (heroData) => {
            const facingPosition = heroData.facingPosition;
            const roundPositionX = Math.round(heroData.position.x);
            const roundPositionY = Math.round(heroData.position.y);
            const gridSize = heroData.gridSize;
            for(let i=0; i < this.items.length; i++){
                const item = this.items[i].position;
                const position = new Vector2(item.x,item.y)
                if(item.x === roundPositionX + gridSize && item.y === roundPositionY && facingPosition === "right" ||
                    item.x === roundPositionX - gridSize && item.y === roundPositionY && facingPosition === "left" ||
                    item.x === roundPositionX && item.y + gridSize === roundPositionY && facingPosition === "down" ||
                    item.x === roundPositionX && item.y - gridSize === roundPositionY && facingPosition === "up") {
                        this.onCollide(position,i);
                        break;    
                    }
            }
        })
    }

    addItemToWorld(item,i) {
        let position = {
            x: gridCells(item.x),
            y: gridCells(item.y)
        }
        this.items.push(new Item(
            item.id,
            i,
            item.resource,
            position.x,
            position.y,
            item.width,
            item.height
        ));
        this.area.add(`${position.x},${position.y}`);
    }

    removeObject(id) {
        this.items.filter(item => item.id != id);
    }

    get mapObjects() {
        return this.items;
    }

    onCollide(position,i) {
        //remove this item from the scene
        removeWalls({position: position });
        events.emit("HERO_HOLD_OBJECT", {
            image: this.items[i].sprite.resource,
            position: position
        })
        this.items[i].destroy();
    }    
}