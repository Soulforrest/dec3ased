export class InventoryManager {
    constructor() {
        this.slots = [];
        this.availableSlots = 1;
        this.currentItemId = '';
        this.currentSlot = 0;
        this.inventory = [];
        this.items = {};
        // this.x = x;
        // this.y = y;
        // this.width = width;
        // this.height = height;
        // this.expanded = false;
        // this.slots = [];
        // this.addSlot(this.x, this.y, this.width, this.height);
        // this.activeSlot = 0;
        // this.items = [];
        // this.sidebarSpaces = 1;
        // this.showInventoryFullMessage = false;
        // this.outerBox = {
        //     x: this.x-4,
        //     y: this.y-4,
        //     width: this.width+10,
        //     height: this.height+10
        // }
        // this.canAddItemToSlot = false;
    }

    //get inventory() {
        //return this;
    //}

    addItem(itemId) {
        if ( this.currentItemId !== itemId ) {
            this.currentItemId = itemId;
            this.count = 1;
        }
        this.items[itemId] = this.count++;
    }

    addSlot() {
        // this.slots.push({
        //     x: x+1,
        //     y: y+1,
        //     width: width,
        //     height, height
        // });
    }

    addItemToSlot(item) {
        // item.x = this.slots[this.activeSlot].x;
        // item.y = this.slots[this.activeSlot].y;
        // item.width = this.slots[this.activeSlot].width;
        // item.height = this.slots[this.activeSlot].height;
        // this.items.push(item);
        // this.sidebarSpaces-=1;
        // gameSettings.gameManager.player.itemPickedUp = '';
        // this.activeSlot += 1;
    }

    checkCanPickUpItem(item) {
        // if(this.sidebarSpaces > 0 || item.data.type === 'inventory') {
        //     item.data.itemPickedUp = true;
        //     if(item.data.type === 'inventory') {
        //         this.expanded = true;
        //         this.sidebarSpaces = item.data.data.spaces;
        //     }
        // }
        // else if(this.sidebarSpaces <= 0) {
        //     this.showInventoryFullMessage = true;
        //     setTimeout(() => { this.showInventoryFullMessage = false }, 3000);
        // }
    }

    update(delta) {
        // const {itemPickedUp} = gameSettings.gameManager.player;
        // if(!itemPickedUp) return;
        // if(itemPickedUp.data.type !== 'inventory') {
        //     this.addItemToSlot(itemPickedUp);
        // }
        // if(this.expanded){
        //     this.outerBox.y = gameSettings.boundary.y + 128;
        //     this.slots = [];
        //     let moveY = this.outerBox.y + this.sidebarSpaces + 32;
        //     if(this.items[0]) {
        //         this.items[0].y = moveY; 
        //     }
        //     for(let i=0; i<this.sidebarSpaces; i++){
        //         let y = this.outerBox.y + this.sidebarSpaces + 64 * i;
        //         this.addSlot(this.x,y+32,this.width,this.height);
        //         this.outerBox.height += 64;
        //         y += 8;
        //     }
        //     this.expanded = false;
        // }
    }

    render(ctx) {
        // const {outerBox,slots,items} = this;
        // ctx.fillStyle = "#FFF";
        // ctx.fillRect(outerBox.x, outerBox.y, outerBox.width, outerBox.height);
        // ctx.fillStyle = "brown";
        // slots.forEach((slot) => ctx.fillRect(slot.x, slot.y, slot.width, slot.height));
        // if(items.length > 0){
        //     items.forEach((item) => {
        //         ctx.fillStyle = item.data.data.fillStyle; 
        //         ctx.fillRect(item.x,item.y,item.width,item.height); 
        //         ctx.fillStyle = '#FFF';
        //         ctx.font = "16px serif";
        //         ctx.fillText(item.data.data.id,item.x,item.y + 16,item.width)
        //         ctx.fillText(item.data.data.tooltip,item.x,item.y + 32,item.width)
        //     })
        // }
        // if(this.showInventoryFullMessage) {
        //     ctx.rect(5,5,100,50);
        //     ctx.fillStyle = '#FFF';
        //     ctx.fillText('Inventory is full.',5,25,100);
        //     ctx.stroke();
        // }
    }
}