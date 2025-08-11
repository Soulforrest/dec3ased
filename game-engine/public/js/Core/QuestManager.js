import { Quest } from "../Quests/Quest";

export class QuestManager {
    constructor() {
        this.activeQuests = [];
        this.activeQuest = 0;
    }

    createQuest(quest) {
        this.activeQuests.push(new Quest(quest));
        this.activeQuest++;
    }

    triggerQuest(id) {
        this.activeQuests[id].active = true;
    }

    completeQuest() {
        if(this.activeQuests[this.activeQuest].complete) {
            console.log('quest complete');
        }
    }
}