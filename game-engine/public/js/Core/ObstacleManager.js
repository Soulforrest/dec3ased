export class ObstacleManager {
    constructor() {
        this.obstacles = {
            pinetree: {
                fillStyle: '#F00',
                width: 32,
                height: 128,
                collision: {
                    width: 32,
                    height: 32,
                    x: 1,
                    y: 6
                }
            }
        }
    }
}