import { jacob } from "../Characters/jacob";
import { nora } from "../Characters/nora";
import { NPC } from "../Characters/NPC";
import { Player } from "./Player";

export class CharacterManager {
    constructor() {
        this.characters = {};
        this.npcs = {
            nora: nora,
            jacob: jacob
        }
    }
    
    showDialogue(npc) {
        gameSettings.gameManager.dialogueManager.showDialogue = true;
        gameSettings.canMove = false;
    }

    addCharacters(scene) {
        const {gridManager} = gameSettings.gameManager;
        if(scene.addNPCs) {
            scene.npcsInScene.forEach(npc => {
                this.characters[npc.id] = new NPC(Object.assign(this.npcs[npc.id],npc))
                scene.addToScene(this.characters[npc.id]);
            })
        }
        if(scene.addPlayer) {
            const player = gameSettings.gameManager.player = new Player(
                gridManager.gridCells(scene.playerX),
                gridManager.gridCells(scene.playerY),
                32,
                64
            )
            scene.addToScene(player);
        }
    }

    speakToNPC(npc) {
        const {dialogueManager} = gameSettings.gameManager;
        if(!npc.data.dialogue[npc.data.currentDialogue].spoken) {
            dialogueManager.whoIsSpeaking = npc.data.name;
            dialogueManager.dialogue = npc.data.dialogue[npc.data.currentDialogue].text;
            dialogueManager.breaks = npc.data.dialogue[npc.data.currentDialogue].breaks;
            dialogueManager.npc = npc;

            if (dialogueManager.convertDialogueToText()) {
                dialogueManager.showDialogue = true;
            }
            
            npc.data.dialogue[npc.data.currentDialogue].spoken = true;
        }        
    }
}