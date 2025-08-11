export class GameLoop {
    constructor(update, render) {
        this.lastFrameTime = 0;
        this.accumulatedTime = 0;
        this.timeStep = 1000/60; //60 FPS

        this.update = update;
        this.render = render;

        this.rafID = null;
        this.isRunning = false;
    }

    mainLoop = (timestamp) => {
        if(!this.isRunning) return;

        let deltaTime = timestamp - this.lastFrameTime;
        this.lastFrameTime = timestamp;

        this.accumulatedTime += deltaTime;
        
        while (this.accumulatedTime > this.timeStep) {
            this.update(this.timeStep);
            this.accumulatedTime -= this.timeStep;
        }

        this.render();

        this.rafID = requestAnimationFrame(this.mainLoop);
    }

    start() {
        const {logger} = gameSettings;
        if(!this.isRunning) {
            this.isRunning = true;
            this.rafID = requestAnimationFrame(this.mainLoop);
            this.check();
            logger.success('Game Loop initialised. Game started.')
            gameSettings.canMove = true;
            gameSettings.testMode = true;
        }
    }

    stop() {
        if (this.rafID) {
            cancelAnimationFrame(this.rafID);
        }
        this.isRunning = false;
    }

    check() {
        const {logger} = gameSettings;
        if(!gameSettings.gameManager.gridManager) {
            logger.error("Main Error: Unable to start game no active grid.");
        }
    }
}