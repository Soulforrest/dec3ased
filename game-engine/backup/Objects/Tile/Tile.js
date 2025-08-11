import { GameObject } from "../../Core/GameObject";
import { Sprite } from "../../Core/Sprite";

export class Tile extends GameObject{
    constructor(tileData = {}) {
        super({});
        this.id = tileData.id;
        this.tileId = tileData.tileId;
        this.sprite = new Sprite({
            resource: tileData.resource,
            frameSize: tileData.frameSize,
            position: tileData.position,
            width: tileData.width,
            height: tileData.height,
            hFrames: tileData.hFrames,
            vFrames: tileData.vFrames,
            frame: tileData.frame
        });     
    }
}