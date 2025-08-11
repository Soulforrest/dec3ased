import { SCREEN_WIDTH, SCREEN_HEIGHT } from "../Helpers/Helper";
import { HERO_WIDTH, HERO_HEIGHT } from "../Objects/Hero/config";
import { events } from "./Events";
import { GameObject } from "./GameObject";
import { Vector2 } from "./Vector2";

export class Camera extends GameObject {
    constructor() {
        super({
            position: new Vector2(0,0)
        });
        this.destinationPosition = new Vector2(0,0);
        this.speed = 1;
        // events.on("HERO_POSITION", this, heroPosition => {
        //     if(heroPosition.x >= SCREEN_WIDTH / 2 || heroPosition.y >= SCREEN_HEIGHT / 2){
        //         this.active = true;
        //         const halfWidth = -(HERO_WIDTH / 2) + heroPosition.x >= (SCREEN_WIDTH / 2) ? (SCREEN_WIDTH / 2) : heroPosition.x;
        //         const halfHeight = -(HERO_HEIGHT / 2) + heroPosition.y >= (SCREEN_HEIGHT / 2) ? SCREEN_HEIGHT / 2 : heroPosition.y;
        //         this.position = new Vector2(
        //             -heroPosition.x + halfWidth,
        //             -heroPosition.y + halfHeight
        //         );
        //     }
        // })
    }
}