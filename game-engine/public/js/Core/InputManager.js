export class InputManager {
    constructor() {
        this.heldKeys = [];
        this.lastKeyDown = '';
        this.keys = /Up|W|Down|S|Left|A|Right|D/;
        this.maxSpeed = 5;
        
        this.activeKeys = {
            "W" : "Up",
            "Up" : "Up",
            "A" : "Left",
            "Left" : "Left",
            "S" : "Down",
            "Down" : "Down",
            "D" : "Right",
            "Right" : "Right"
        }
        
        this.speed = {
            Up: () => this.ySpeed < this.maxSpeed ? this.ySpeed += 0.1 : this.maxSpeed,
            Left: () => this.xSpeed < this.maxSpeed ? this.xSpeed += 0.1 : this.maxSpeed,
            Down: () => this.ySpeed < this.maxSpeed ? this.ySpeed += 0.1 : this.maxSpeed,
            Right: () => this.xSpeed < this.maxSpeed ? this.xSpeed += 0.1 : this.maxSpeed
        }

        this.clientX = 0;
        this.clientY = 0;
        this.xSpeed = 1;
        this.ySpeed = 1;

        document.addEventListener('keydown', e => this.onKeyPressed(e.code));
        document.addEventListener('keyup', e => this.onKeyReleased(e.code));
        document.addEventListener('mousemove', e => this.onMouseMove(e));
    }

    get key() {
        return this.heldKeys[0];
    }

    onKeyPressed(keycode) {
        const key = keycode.replace(/Arrow|Key|Digit/,"");
        if(key.match(this.keys)){
            const $key = this.activeKeys[key];
            //this.speed[$key]();
            if (this.heldKeys.indexOf($key) === -1) {
                this.heldKeys.unshift($key);
            }
        }
    }

    onKeyReleased(keycode) {
        const key = keycode.replace(/Arrow|Key|Digit/,"");
        if(key.match(this.keys)){
            const $key = this.activeKeys[key];
            const index = this.heldKeys.indexOf($key);
            this.xSpeed = 0;
            this.ySpeed = 0;
            if (index === -1) {
                return;
            }
            this.heldKeys.splice(index, 1);
        }
    }

    onMouseMove(e) {
        this.clientX = e.clientX;
        this.clientY = e.clientY;
    }
}