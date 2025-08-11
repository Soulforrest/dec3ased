import { Item } from "../Items/Item";

export class ItemManager {
    constructor() {
        this.items = [{
            apple: new Item({
                type: 'consumable',
                id: 'apple',
                tooltip: '+1 Energy',
                fillStyle: '#00F'
            })
        },
        {
            satchel: new Item({
                type: 'inventory',
                id: 'satchel',
                tooltip: 'Able to hold other items.',
                spaces: 12,
                fillStyle: '#0FF',
                questItem: true
            })
        },
        {
            axe: new Item({
                type: 'weapon',
                id: 'axe',
                tooltip: 'Used for cutting wood/Attack +1',
                fillStyle: '#F0F'
            })
        }];
        this.inventory = {};
        this.items.forEach(item => {
            const key = Object.keys(item);
            this.inventory[key] = Object.assign(item[key],item[key].data);
        });
    }

    pickUpItem(item) {
        const {inventoryManager,sceneManager,player} = gameSettings.gameManager;
            item.objectX = player.x;
            item.objectY = player.y - item.objectHeight;
            item.collisionX = item.objectX;
            item.collisionY = item.objectY;
            gameSettings.canMove = false;
            setTimeout(() => {
                gameSettings.canMove = true;
                player.collided = false;
                player.collidedDirection = '';
                player.isChecking = false;
                inventoryManager.addItem(item.data.id);
                sceneManager.removeFromScene(item);
            }, 1000);
    }
}