export class Resources {
    constructor() {
        const images = "grass|spritesheet|background|hero|mud|tree|npc|room|tiles|hero2|axe|hero3|apple|new";
        this.toLoad = {};
        images.split("|").forEach((image) => {
            this.toLoad[image] = {
                src: `../public/sprites/${image}.png`
            }
        });
        
        this.images = {};

        Object.keys(this.toLoad).forEach( key => {
            const img = new Image();
            img.src = this.toLoad[key].src;
            this.images[key] = {
                image: img,
                isLoaded : false
            }
            img.onload = () => this.images[key].isLoaded = true;
        });
    }
}
