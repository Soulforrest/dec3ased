import { Vector2 } from "../Core/Vector2";

export const buildFrameMap = (frameSize, vFrames, hFrames, frameMap) => {
    let frameCount = 0;
    for (let v=0; v<vFrames; v++) {
        for (let h=0; h<hFrames; h++) {
            frameMap.set(
                frameCount,
                new Vector2(frameSize.x * h,frameSize.y * v)
            );
            frameCount++;
        }
    }
    return frameMap;
}