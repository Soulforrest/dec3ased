import { InventoryManager } from "./InventoryManager";

export class UIManager {
    constructor() {
        const {tileSize} = gameSettings;
        const {gridManager} = gameSettings.gameManager;

        this.sections = [];

        //InventoryManager
        const inventoryManager = new InventoryManager(
            tileSize.width / 4,
            gridManager.gridCells(Math.round(gridManager.rows / 2)),
            50,
            50
        );
        gameSettings.gameManager.inventoryManager = inventoryManager;
        if(typeof gameSettings.gameManager.inventoryManager === 'object') 
        console.info('Inventory Manager has been initialised.');
    }

    addUI(section) {
        this.sections.push(section);
    }

    update(delta) {
        this.sections.forEach((section) => section.update(delta));
    }

    render(ctx) {
        this.sections.forEach((section) => section.render(ctx));
    }
}