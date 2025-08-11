export class Scene {
    constructor(sceneData = {}) {
        this.children = [];
        this.playerX = sceneData.playerStartingPositionX;
        this.playerY = sceneData.playerStartingPositionY;
        this.itemsInScene = sceneData.itemsInScene;
        this.addPlayer = sceneData.addPlayer;
        this.addItems = sceneData.addItems;
        this.addNPCs = sceneData.addNPCs;
        this.addObstacles = sceneData.addObstacles;
        this.npcsInScene = sceneData.npcsInScene;
        this.obstaclesInScene = sceneData.obstaclesInScene;
        this.questsInScene = sceneData.questsInScene;
        this.grid = sceneData.grid;
    }

    addToScene(gameObject) {
        this.children.push(gameObject);
    }

    update(delta) {
        this.children.forEach((child) => {child.update(delta)});
    }

    render(ctx) {
        this.children.forEach((child) => {child.render(ctx)});
    }

    removeFromScene(sceneObject) {
        this.children = this.children.filter(objectInScene => {
            return sceneObject !== objectInScene
        });
    }
}