import { Animations } from '../../Animations/Animations.js';
import { FrameIndexPattern } from '../../Animations/FrameIndexPattern.js';
import { HERO_IDLE_DOWN, HERO_IDLE_LEFT, HERO_IDLE_RIGHT, HERO_IDLE_UP } from './config';

const makeWalkingFrames = (id, rootFrame = 0) => {
    return {
        id: id,
        duration: 400,
        frames: [
            {
                time: 0,
                frame: rootFrame
            },
            {
                time: 100,
                frame: rootFrame+1
            },
            {
                time: 200,
                frame: rootFrame+2
            },
            {
                time: 300,
                frame: rootFrame
            }
        ]
    }
}

const makeIdleFrames = (id, rootFrame = 0) => {
    return {
        id: id,
        duration: 5000,
        frames: [
            {
                time: 0,
                frame: rootFrame+3
            },
            {
                time: 100,
                frame: rootFrame
            }
        ]
    }
}

const makePickupFrames = (id, rootFrame = 16) => {
    return {
        id: id,
        duration: 400,
        frames: [
            {
                time: 0,
                frame: rootFrame
            }
        ]
    }
}

export const IDLE_DOWN = makeIdleFrames('idle_down',HERO_IDLE_DOWN);
export const IDLE_UP = makeIdleFrames('idle_up',HERO_IDLE_UP);
export const IDLE_LEFT = makeIdleFrames('idle_left',HERO_IDLE_LEFT);
export const IDLE_RIGHT = makeIdleFrames('idle_right',HERO_IDLE_RIGHT);

export const WALK_DOWN = makeWalkingFrames('walk_down',HERO_IDLE_DOWN);
export const WALK_UP = makeWalkingFrames('walk_up',HERO_IDLE_UP);
export const WALK_LEFT = makeWalkingFrames('walk_left',HERO_IDLE_LEFT);
export const WALK_RIGHT = makeWalkingFrames('walk_right',HERO_IDLE_RIGHT);

export const PICKUP_DOWN = makePickupFrames("pickup_down", 16);

export let animations = new Animations({
    walk_down: new FrameIndexPattern(WALK_DOWN),
    walk_up: new FrameIndexPattern(WALK_UP),
    walk_left: new FrameIndexPattern(WALK_LEFT),
    walk_right: new FrameIndexPattern(WALK_RIGHT),
    idle_down: new FrameIndexPattern(IDLE_DOWN),
    idle_up: new FrameIndexPattern(IDLE_UP),
    idle_left: new FrameIndexPattern(IDLE_LEFT),
    idle_right: new FrameIndexPattern(IDLE_RIGHT),
    pickup_down: new FrameIndexPattern(PICKUP_DOWN)
});

