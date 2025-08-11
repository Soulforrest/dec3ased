import { CollisionBox } from "../Core/CollisionBox";

export class NPC extends CollisionBox{
    constructor(npcData = {}) {
        super('npc',gameSettings.gameManager.gridManager.gridCells(npcData.x), gameSettings.gameManager.gridManager.gridCells(npcData.y),npcData.width,npcData.height)
        const {gridManager} = gameSettings.gameManager;
        this.id = npcData.id;
        this.x = gridManager.gridCells(npcData.x);
        this.y = gridManager.gridCells(npcData.y);
        this.width = npcData.width;
        this.height = npcData.height;
        this.name = npcData.name;
        this.dialogue = npcData.dialogue;
        this.fillStyle = npcData.fillStyle;
        this.currentDialogue = 0;
    }

    update(delta) { 

    }

    render(ctx) {
        ctx.fillStyle = this.fillStyle;
        ctx.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        )
        this.renderCollisionBox(ctx);
    }
}