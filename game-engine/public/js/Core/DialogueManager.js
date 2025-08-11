export class DialogueManager {
    constructor() {
        this.x = gameSettings.windowSize.width / 2 - 500;
        this.y = gameSettings.windowSize.height - 200;
        this.width = 1000;
        this.height = 200;
        this.dialogue = [];
        this.fillRectStyle = "#000";
        this.fillTextStyle = "#FFF";
        this.borderStyle = "#FFF";
        this.fontSize = "24px serif";
        this.showDialogue = false;        
        this.dialogueTime = 3;
        this.npc = '';
        this.reset();
    }

    convertDialogueToText() {
        this.dialogue.split('/').forEach(line => {
                this.dialogueStrings.push(line);
                this.activeDialogueString.push([]);
        });
        this.endLine = this.breaks[this.currentBreak];
        return true;
    }

    reset() {
        const {questManager} = gameSettings.gameManager;
        if (this.npc) {
            if (this.npc.data.quest !== undefined)
                questManager.triggerQuest(this.npc.data.quest);
        }
        this.dialogueCount = 0;
        this.letterCount = 0;
        this.activeDialogue = true;
        this.dialogueStrings = [];
        this.activeDialogueString = [];
        this.activeString = 0;
        this.startLine = 0;
        this.endLine = 0;
        this.line = 0;
        this.whoIsSpeaking = '';
        this.breaks = [];
        this.currentBreak = 0;
    }

    update(delta) {
        if(this.showDialogue) {
            const {player} = gameSettings.gameManager;
            if(this.dialogueCount <= 0 && this.activeString < this.endLine && this.letterCount < this.dialogue.length) {
                const letter = this.dialogue[this.letterCount++];
                if(letter !== '/') {
                    this.activeDialogueString[this.activeString] += letter;
                    this.dialogueCount = this.dialogueTime;
                } else {
                    this.activeString += 1;                 
                } 
            }
            if(this.activeString >= this.endLine && player.controls.key === 'Space') {
                this.startLine = this.endLine;
                this.endLine = this.breaks[this.currentBreak++];
                this.dialogueCount = 0;
            }
            if(this.letterCount >= this.dialogue.length && player.controls.key === 'Space') {
                this.showDialogue = false;
                this.reset();
                gameSettings.canMove = true;
            }
            this.dialogueCount -= 1;
        }
    }

    render(ctx) {
        if(this.showDialogue) {
            ctx.beginPath();
            ctx.fillStyle = this.fillRectStyle;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.fillStyle = this.fillTextStyle;
            ctx.font = this.fontSize;
            let j = 0;
            for(let i=this.startLine; i<this.endLine; i++) {
                ctx.fillText(this.activeDialogueString[i],this.x + 10, this.y + 32 + ((j++) * 32));
            }
            ctx.strokeStyle = this.borderStyle;
            ctx.rect(this.x,this.y,this.width,this.height);
            ctx.rect(this.x + this.width - 175, this.y+18,150,150);
            ctx.fillText(this.whoIsSpeaking,this.x + this.width - 125, this.y + 100)
            ctx.stroke();
            ctx.closePath();
        }
    }
}