export const LEFT = "LEFT"
export const RIGHT = "RIGHT"
export const UP = "UP"
export const DOWN = "DOWN"

export class Input {
    constructor() {

        this.heldKeys = [];
        this.lastKeyDown = '';

        document.addEventListener('keydown',(e) => this.onArrowPressed(e.code));
        document.addEventListener('keyup',(e) => this.onArrowReleased(e.code));
    }

    get key() {
        return this.heldKeys[0];
    }

    onArrowPressed(keycode) {
        const direction = keycode.replace("Arrow"," ").toLowerCase().trim();
        if (this.heldKeys.indexOf(direction) === -1) {
            this.heldKeys.unshift(direction);
        }
    }

    onArrowReleased(keycode) {
        const direction = keycode.replace("Arrow"," ").toLowerCase().trim();
        const index = this.heldKeys.indexOf(direction);
        if (index === -1) {
            return;
        }
        this.heldKeys.splice(index, 1);
    }
}