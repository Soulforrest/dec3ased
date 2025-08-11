import { Scene } from "../Scenes/Scene";
import { scene1 } from "../Scenes/scene1";
/**
 * Manage elements in scene i.e NPCs, objects, items, etc
 */
export class SceneManager {
    constructor() {
        //Store scenes in an array
        this.scenes = [];
        //current scene in play
        this.activeScene = 0;
        
        //add scenes to game
        this.addScene(scene1);
    }

    addScene(sceneData) {
        const {logger} = gameSettings;
        const scene = new Scene(sceneData);
        
        this.scenes.push(scene);
        
        logger.success('Scene added.')
    }

    get scene() {
        return this.scenes[this.activeScene];
    }

    addToScene(sceneObject) {
        this.scenes[this.activeScene].addToScene(sceneObject);
    }

    removeFromScene(sceneObject) {
        this.scenes[this.activeScene].removeFromScene(sceneObject);
    }

    update(delta) {
        this.scenes[this.activeScene].update(delta);
    }

    render(ctx) {
        this.scenes[this.activeScene].render(ctx);
    }
}