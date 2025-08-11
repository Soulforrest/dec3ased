import { Sprite } from "../Sprites/Sprite";

export class SpriteManager {
    constructor() {
    }

    createSprite(sprite) {
        const gameSprite = new Sprite(sprite.x - sprite.width,sprite.y - sprite.height * 2,sprite.width,sprite.height,sprite.id);
        return gameSprite;
    }
}