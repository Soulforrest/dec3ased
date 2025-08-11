import { GameObject } from "../../Core/GameObject";
import { Sprite } from "../../Core/Sprite";
import { Vector2 } from "../../Core/Vector2";
import { setWalls, removeWalls } from "../../Levels/level1";

export class Item extends GameObject{
    constructor(
        name,
        id,
        image,
        x,
        y,
        width,
        height 
    ) {
        super({
            position: new Vector2(x,y)
        });
        this.name = name;
        this.id = id;
        this.sprite = new Sprite({
            resource: image,
            frameSize: new Vector2(width,height),
            position: this.position
        });
        if(name === 'tree') {
            let position = {
                x: this.position.x,
                y: this.position.y + 16
            }
            setWalls({position: position});
        } else {
            setWalls({position: this.position});
        }        
        this.addChild(this.sprite);
    }
}