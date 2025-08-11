export const CANVAS_SELECTOR = 'game-canvas';
export const DIMENSIONAL_PLANE = '2d';
export const SCREEN_WIDTH = 320;
export const SCREEN_HEIGHT = 180;

export class Helper {
    getCanvas() {
        return document.getElementById(CANVAS_SELECTOR);
    }
    getCtx() {
        return this.getCanvas().getContext(DIMENSIONAL_PLANE);
    }
}