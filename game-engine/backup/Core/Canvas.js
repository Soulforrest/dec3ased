import { moveTowards } from '../Helpers/moveTowards';
import { GameObject } from './GameObject';
import { Vector2 } from './Vector2'

export let settings = {};
window.gameSettings = settings;

export class Canvas {
    constructor(options = {}) {
        Object.entries(options).forEach((option)=>{
            settings[option[0]] = option[1];
        });
        if(!settings.mainScene) {
            settings['mainScene'] = new GameObject({
                position: new Vector2(0,0)
            })
        }
        this.position = new Vector2(0,0);
        this.destinationPosition = new Vector2(0,0);
        this.midScreen = false;
        settings.screenMoving = false;
    }
    
    update(delta, root) {
        const {
            input, 
            mainScene, 
            currentTile,
            gameMapManager,
            timeToComplete,
            player,
            halfWayScreenX,
            halfWayScreenY,
            halfWayMapY,
            halfWayMapX
        } = settings;
        
        let timeComplete = settings.timeComplete;

        mainScene.stepEntry(
            delta,
            root
        )

        if(settings.timeComplete > 0) {
            settings.timeComplete -= delta;
        }

        if(currentTile.x > halfWayScreenX && currentTile.x < gameMapManager.mapCols - halfWayScreenX 
            || currentTile.y > halfWayScreenY && currentTile.y < gameMapManager.mapRows - halfWayScreenY) {
            this.midScreen = true;
        } else {
            this.midScreen = false;
        }

        const distance = moveTowards(player.position, player.destinationPosition, 1);
        
        if(distance <= 1) {
            let nextX = player.destinationPosition.x;
            let nextY = player.destinationPosition.y;

            if( input.key === 'right' && currentTile.x < gameMapManager.mapCols-1 && timeComplete <= 0) {   
                if(currentTile.x < halfWayScreenX || currentTile.x >= gameMapManager.mapCols - halfWayScreenX) {
                    nextX += 16;
                } 
                else if(currentTile.x > halfWayScreenX || currentTile.x < gameMapManager.mapCols - halfWayScreenX) {
                    if(settings.startingX < settings.halfWayMapX) {
                        settings.startingX += 1;
                    }
                }
                currentTile.x+=1;
                settings.timeComplete = timeToComplete;
            }
            else if( input.key === 'left' && currentTile.x > 0 && timeComplete <= 0) {                  
                if(currentTile.x <= halfWayScreenX || currentTile.x > gameMapManager.mapCols - halfWayScreenX){
                    nextX -= 16;
                }
                else if(currentTile.x > halfWayScreenX) {
                    if(settings.startingX <= settings.halfWayMapX) {
                        settings.startingX -= 1;                        
                    }
                }
                currentTile.x-=1;
                settings.timeComplete = timeToComplete;
            }
            else if( input.key === 'down' && currentTile.y < gameMapManager.mapRows-2 && timeComplete <= 0) {
                console.log(currentTile);
                if(currentTile.y < halfWayScreenY-2 || currentTile.y >= gameMapManager.mapRows-1 - halfWayScreenY){
                    nextY += 16;
                } 
                else {
                    settings.startingY < halfWayMapY-2 ? settings.startingY += 1 : 0;
                }                
                currentTile.y += 1;
                if(currentTile.y === gameMapManager.mapRows) currentTile.y = gameMapManager.mapRows-1;
                settings.timeComplete = timeToComplete;  
            }
            else if( input.key === 'up' && currentTile.y > 0 && timeComplete <= 0) {
                if(currentTile.y < halfWayScreenY-1 || currentTile.y >= gameMapManager.mapRows - halfWayScreenY) {
                    nextY -= 16;
                } else {
                    settings.startingY -= 1;
                }                
                currentTile.y  -= 1;
                console.log(currentTile, settings.startingY);
                settings.timeComplete = timeToComplete;
            }

            player.destinationPosition.x = nextX;
            player.destinationPosition.y = nextY;
        }
    }

    shiftMap(direction) {
        const { 
            halfWayScreenX, 
            halfWayScreenY,
            currentTile,
            gameMapManager,
            timeToComplete
        } = settings;

        let startingX = settings.startingX;
        let startingY = settings.startingY;

        if(direction === 'right' && currentTile.x >= halfWayScreenX
            && currentTile.x < gameMapManager.mapCols - halfWayScreenX
        ) {
            settings.screenLocked = true;            
            startingX += 1;
            settings.timeComplete = timeToComplete;
            console.log(startingX);
        }
        if(direction === 'left' && currentTile.x > halfWayScreenX 
            && currentTile.x < gameMapManager.mapCols - halfWayScreenX
        ) {
            settings.screenLocked = true;
            startingX -= 1;
            settings.timeComplete = timeToComplete;
        }
        if(direction === 'down' && currentTile.y >= halfWayScreenY
            && currentTile.y < gameMapManager.mapRows - halfWayScreenY
        ) {
            settings.screenLocked = true;
            startingY += 1;
            settings.timeComplete = timeToComplete;
        }
        if(direction === 'up' && currentTile.y > gameMapManager.rows / 2
        ) {
            settings.screenLocked = true;
            startingY -= 1;
            settings.timeComplete = timeToComplete;
        }

        if(direction === 'right' && currentTile.x > gameMapManager.mapCols - halfWayScreenX            
        ) {
            settings.screenLocked = false;
            settings.timeComplete = timeToComplete;
        }

        if(direction === 'left' && currentTile.x < gameMapManager.cols / 2
        ) {
            settings.screenLocked = false;
            settings.timeComplete = timeToComplete;
        }

        settings.startingX = startingX;
        settings.startingY = startingY;
    }

    render() {
        const {ctx,height,width,cols,rows} = settings;
        settings.mainScene.render(
            settings.ctx,
            16,
            16
        )
        ctx.beginPath();
        for(let x=0; x<settings.gameMapManager.cols; x++) {
            for(let y=0; y<settings.gameMapManager.rows; y++) {
                const squareNumber = (y + settings.startingY) * settings.gameMapManager.mapCols + (x + settings.startingX);
                const sprite = settings.gameMap[squareNumber].children[0].sprite;
                sprite.render(
                    ctx,
                    x * 16,
                    (y + 1) * 16
                )
            }
        }
        settings.player.render(
            ctx
        )
        ctx.strokeStyle = "white";
        for(let x=0; x<cols; x++) {
            for(let y=1; y<rows-1; y++) {
                ctx.rect(
                    x * 16,
                    y * 16,
                    16,
                    16
                )
                ctx.stroke();
            }
        }
        ctx.font = "16px serif";
        ctx.fillStyle = "white";
        ctx.fillText("inventory",0,12);
        ctx.fillText("day/night cycle",width - 100,12);
        ctx.fillText("quest/journal",0,height-5);
        ctx.fillText("quest/journal",0,height-5);
        ctx.fillText("crafting recipes",width-100,height-5);
        ctx.closePath();
    }
}