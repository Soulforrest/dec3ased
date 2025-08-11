import { calculateDistance } from "../Helpers/calculateDistance";
import { Vector2 } from "./GameManager";

export class CameraManager {
    constructor() {
        this.scrolling = false;
        this.x = 0;
        this.y = 0;
        this.center = false;
        this.camera = {
            position: new Vector2({
                x: this.x,
                y: this.y,
            }),
            destinationPosition: new Vector2({
                x: this.x,
                y: this.y
            }),
            zoom: 1,
            direction: '',
            locked: true,
            i: 0,
            j: 0,
            speed: new Vector2(0,0),
            gridPosition: {
                current:new Vector2(0,0),
                destination: new Vector2(0,0)
            }
        }
    }

    positionCamera() {
        const {gridManager} = gameSettings.gameManager;
        //Staring X/Y
        this.camera.position.x = gridManager.grids[gridManager.activeGrid].cols / 2 * gameSettings.tileSize.width;
        this.camera.position.y = gridManager.grids[gridManager.activeGrid].rows / 2 * gameSettings.tileSize.height;
        //Destination X/Y
        this.camera.destinationPosition.x = this.camera.position.x;
        this.camera.destinationPosition.y = this.camera.position.y;
        //Initial position
        this.x = this.camera.position.x;
        this.y = this.camera.position.y;
    }

    update(delta) {
        const {
            player
        } = gameSettings.gameManager;

        if (!player.controls.key) { 
            this.camera.direction = '';
        } else {
            this.camera.direction = player.controls.key.toLowerCase();
        }
        
        if(player.position.x + (player.width / 2) >= this.camera.position.x) {
            this.center = true;
            gameSettings.canMove = false;
        }

        if(this.center) {
            let speed = player.controls.xSpeed + player.controls.ySpeed;
            let $speed = speed <= 0 ? 1 : speed;
            this.camera.speed.x = player.controls.xSpeed;
            this.camera.speed.y = player.controls.ySpeed;

            const distance = calculateDistance(this.camera.position,this.camera.destinationPosition,$speed);
            const gridDistance = calculateDistance(this.camera.gridPosition.current,this.camera.gridPosition.destination,$speed);

            if(distance <= 1) {
                this.updateCameraDestinationPosition();              
            }

            if(!this.camera.locked && this.camera.position.x >= this.x) {
                this.camera.locked = true;
                this.center = false;
                gameSettings.canMove = true;
            }
        }

    }

    updateCameraDestinationPosition() {
        if(this.camera.locked) {
            this.camera.locked = false;
        }
        switch(this.camera.direction) {
            case 'right':
                this.camera.destinationPosition.x -= gameSettings.tileSize.width;
                this.camera.gridPosition.destination.x -= gameSettings.tileSize.width;
                this.camera.i -= 1;
            break;
            case 'left':
                this.camera.destinationPosition.x += gameSettings.tileSize.width;
                this.camera.gridPosition.destination.x += gameSettings.tileSize.width;
                this.camera.i += 1;
            break;
            case 'down':
                this.camera.destinationPosition.y -= gameSettings.tileSize.height;
                this.camera.gridPosition.destination.y -= gameSettings.tileSize.height;
                this.camera.j -= 1;
            break;
            case 'up':
                this.camera.destinationPosition.y += gameSettings.tileSize.height;
                this.camera.gridPosition.destination.y += gameSettings.tileSize.height;
                this.camera.j += 1;
            break;
        }
    }

    render(ctx) {
        ctx.beginPath();
        ctx.fillStyle = "#AAA";
        ctx.fillRect(this.camera.position.x,this.camera.position.y,16,16);
        ctx.closePath();
    }
}