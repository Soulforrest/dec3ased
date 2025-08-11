import { GameObject } from "../Objects/GameObject";

export class GameObjectManager {
    constructor() {
        this.objects = [];
    }

    randomPosition() {
        const randomX = Math.floor(Math.random() * gameSettings.gameManager.gridManager.cols);
        const randomY = Math.floor(Math.random() * gameSettings.gameManager.gridManager.rows) + 1;
        const positionX = randomX * gameSettings.tileSize.width + 1;
        const positionY = randomY * gameSettings.tileSize.height + 1;
        return ({randomX: randomX, randomY: randomY, positionX: positionX, positionY: positionY})
    }

    createObject(id,type,x,y,width,height,collisionX,collisionY,collisionWidth,collisionHeight) {
        this.addObject({
            id: id,
            type: type,
            x: x,
            y: y,
            gridX: Math.round(x / gameSettings.tileSize.width),
            gridY: Math.round(y / gameSettings.tileSize.height),
            width: width,
            height: height,
            collisionBox: {
                x: collisionX,
                y: collisionY,
                width: collisionWidth,
                height: collisionHeight
            }
        });
    }

    addObject(objectData) {
        const {logger} = gameSettings;
        const {sceneManager} = gameSettings.gameManager;
        console.log(objectData);
        sceneManager.scene.addToScene(new GameObject(objectData));
        logger.success(`${objectData.id} has been added to objects in scene.`);
    }

    removeObject(object) {
        this.objects = this.objects.filter(obj => object !== obj);
    }
}