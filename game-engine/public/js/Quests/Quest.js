import { QuestGather } from './QuestGather';
import { quests } from './quests';
export class Quest {
    constructor(quest) {
        const {itemManager} = gameSettings.gameManager;
        this.quest = Object.assign(quests[quest.questNum],quest);
        this.symbol = '!';
        switch(this.quest.type) {
            case 'GATHER':
                const questGather = new QuestGather(
                    this.quest.id,
                    itemManager.inventory[this.quest.item].id,
                    this.quest.itemsToGather,
                    this.quest.rewards
                )
                this.quest.action = questGather;
        }
        this.active = false;
    }

    update() {
        if(this.active) {
            if(this.quest.action.check()) {
                this.reward = this.quest.action.reward;
                this.active = false;
            }
        }
    }

    render(ctx) {
        if(this.active) {
            ctx.font = "48px serif";
            ctx.fillText(this.symbol,5,50);
        }
    }

    get questType() {
        return this.quest.type;
    }
}