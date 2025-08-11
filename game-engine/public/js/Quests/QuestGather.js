export class QuestGather {
    constructor(id,item,numItemsToFind,reward) {
        const {itemManager} = gameSettings.gameManager;
        this.id = id;
        this.item = item;
        this.items = 0;
        this.numItemsToFind = numItemsToFind;
        this.reward = itemManager.inventory[reward];
        this.complete = false;
    }

    check() {
        const {items} = gameSettings.gameManager.inventoryManager;
        if (this.items >= this.numItemsToFind) {
            this.complete = true;
            return true;
        } 
        if ( items ) {
            this.items = items[this.item];
        }
        return false;
    }
}