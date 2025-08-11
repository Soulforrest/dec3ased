export class Item {
    constructor(itemData = {}) {
        this.id = itemData.id;
        this.type = itemData.type;
        this.data = itemData;
        this.showToolTip = false;
        this.itemPickedUp = false;
        this.isBeingPickedUp = false;
    }

    update(delta) {   
        // const {player,sceneManager} = gameSettings.gameManager;
        // if( player.controls.clientX >= gameObject.objectX
        //     && player.controls.clientX <= gameObject.objectX + gameObject.objectWidth
        //     && player.controls.clientY >= gameObject.objectY
        //     && player.controls.clientY <= gameObject.objectY + gameObject.objectHeight) {
        //     this.showToolTip = true;
        // } else {
        //     this.showToolTip = false;
        // }
    }

    render(ctx,gameObject) {
        ctx.fillStyle = this.data.fillStyle;
        ctx.fillRect(
            gameObject.objectX,
            gameObject.objectY,
            gameObject.objectWidth,
            gameObject.objectHeight
        )
    }

    renderToolTip(ctx,gameObject) {
        if(this.showToolTip) {
            ctx.fillStyle = '#000';
            ctx.fillRect(gameObject.objectX,gameObject.objectY-15,100,50);
            ctx.fillStyle = '#FFF';
            ctx.font = "16px serif"
            ctx.fillText(this.data.id,gameObject.objectX,gameObject.objectY);
            ctx.fillText(this.data.tooltip,gameObject.objectX,gameObject.objectY+16,100);
        }
    }
}