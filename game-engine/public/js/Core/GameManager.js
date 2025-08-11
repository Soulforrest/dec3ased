//GameManager.js
/**
 * Class controls other managers
 * @class Vector2 //used for 2d points
 */

import { CharacterManager } from "./CharacterManager";
import { GridManager } from "./GridManager";
import { GameObjectManager } from "./GameObjectManager";
import { ObstacleManager } from "./ObstacleManager";
import { SceneManager } from "./SceneManager";
import { ItemManager } from "./ItemManager";
import { DialogueManager } from "./DialogueManager";
import { QuestManager } from "./QuestManager";
import { ResourceManager } from "./ResourceManager";
import { SpriteManager } from "./SpriteManager";
import { InventoryManager } from "./InventoryManager";
import { CameraManager } from "./CameraManager";
import { PlayerManager } from "./PlayerManager";
import { InputManager } from "./InputManager";

//Vector 2 class for 2D Games
export class Vector2 {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
}

export class GameManager {
    constructor(settings = {}) {
        const {system} = settings.settings;
        //assign tile sizes for screen sizes
        settings.tileSizes = system.tileSizes;            
            
        settings.screenSize = this.screenSize;

        settings.plain = system.plain;
        
        if(!settings.canvas) settings.logger.error('Main Error: Unable to load game canvas element not available.');
        
        //Set vector2 and tile size for screen
        settings.tileSize = {
            height: settings.tileSizes[settings.screenSize],
            width: settings.tileSizes[settings.screenSize]
        }
        
        //Keep grid in centre of screen
        settings.windowSize.offsetX = settings.windowSize.width % settings.tileSize.width;
        settings.windowSize.offsetY = settings.windowSize.height % settings.tileSize.height;
        
        //Canvas context for drawing to.
        settings.ctx = settings.canvas.getContext(settings.plain);

        settings.gridStrokeStyle = "#FFF";

        settings.logger.success('GameManager initialised.');
    }

    //Method for screen size
    get screenSize() {
        const {breakPoints,screenSizes} = window.gameSettings;
        const width = window.innerWidth;
        const screen_sizes = Object.keys(breakPoints);
        
        switch(true) {
            case width >= 0 && width < breakPoints.small:
                return screenSizes.match(screen_sizes[0])[0];
            case width >= breakPoints.small && width < breakPoints.medium:
                return screenSizes.match(screen_sizes[1])[0];
            case width >= breakPoints.medium && width < breakPoints.large:
                return screenSizes.match(screen_sizes[2])[0];
            case width >= breakPoints.large:
                return screenSizes.match(screen_sizes[3])[0];
        }
    }

    initialiseInputManager() {
        const {logger} = gameSettings;
        const inputManager = new InputManager();
        this.inputManager = inputManager;

        logger.success("InputManager has been added to GameManager.");
    }

    initialiseCameraManager() {
        const {logger} = gameSettings;
        const cameraManager = new CameraManager();
        this.cameraManager = cameraManager;

        logger.success("CameraManager has been added to GameManager.");
    }

    initialisePlayerManager() {
        const {logger} = gameSettings;
        const playerManager = new PlayerManager(this.gridManager.gridCells(1),this.gridManager.gridCells(1));
        this.playerManager = playerManager;

        logger.success("PlayerManager has been added to GameManager.");
    }

    initialiseGridManager() {
        const {logger} = gameSettings;
        const gridManager = new GridManager();
        this.gridManager = gridManager;
        
        //Add world grid
        gridManager.addGrid(); 
        
        logger.success('GridManager has been added to GameManager.')
    }

    initialiseSceneManager() {
        const {logger} = gameSettings;
        const sceneManager = new SceneManager();
        this.sceneManager = sceneManager;

        logger.success('Scene Manager has been added to Game Manager.');
    }

    initialiseQuestManager() {
        const {logger} = gameSettings;
        const questManager = new QuestManager();
        this.questManager = questManager;
        
        logger.success('Quest Manager has been added to Game Manager.');
    }

    initialiseSpriteManager() {
        const {logger} = gameSettings;
        const spriteManager = new SpriteManager();
        this.spriteManager = spriteManager;
        
        logger.success('Sprite Manager has been added to Game Manager.');
    }

    initialiseResourceManager() {
        const {logger} = gameSettings;
        const resourceManager = new ResourceManager();
        this.resourceManager = resourceManager;
        
        if (resourceManager.images.length <= 0) {
            logger.warning("Warning: No sprite images available. Game in wireframe mode.");
            gameSettings.wireFrameMode = true;
        }
        
        logger.success('Resource Manager has been added to Game Manager.');
    }

    initialiseCharacterManager() {
        const {logger} = gameSettings;
        const characterManager = new CharacterManager();
        this.characterManager = characterManager;
        logger.success('Character Manager has been added to Game Manager.');
    }

    initialiseDialogueManager() {
        const {logger} = gameSettings;
        const dialogueManager = new DialogueManager();
        this.dialogueManager = dialogueManager;
        
        logger.success('Dialogue Manager has been added to Game Manager.')
    }

    initialiseGameObjectManager() {
        const {logger} = gameSettings;
        const gameObjectManager = new GameObjectManager();
        this.gameObjectManager = gameObjectManager;

        logger.success('GameObjectManager has been added to Game Manager.')
    }

    initialiseObstacleManager() {
        const {logger} = gameSettings;
        const obstacleManager = new ObstacleManager();
        this.obstacleManager = obstacleManager;
        
        logger.success('Obstacle Manager has been added to Game Manager.')
    }

    initialiseItemManager() {
        const {logger} = gameSettings;
        const itemManager = new ItemManager();
        this.itemManager = itemManager;
        
        logger.success('Item Manager has been added to Game Manager.')
    }

    initialiseInventoryManager() {
        const {logger} = gameSettings;
        const inventoryManager = new InventoryManager();
        this.inventoryManager = inventoryManager;
        
        logger.success('Inventory Manager has been added to Game Manager.')
    }

    build() {
        const {logger} = gameSettings;
        try {
            if (this.sceneManager.scenes.length > 0) {
                    //Add a grid to the scene
                    this.gridManager.addGrid(
                        this.sceneManager.scene.grid.id,
                        this.sceneManager.scene.grid.rows,
                        this.sceneManager.scene.grid.cols,
                        this.sceneManager.scene.grid.starti,
                        this.sceneManager.scene.startj
                    );

                    this.gridManager.addGridToScene();

                    //Add player to the scene
                    if (this.playerManager) {
                        this.playerManager.addPlayerToScene();
                    }

                    //Add obstacles to the scene
                    if (this.sceneManager.scene.addObstacles) {
                        this.sceneManager.scene.obstaclesInScene.forEach((obstacle,i) => {
                            const gameObject = Object.assign(this.obstacleManager.obstacles[obstacle.id],obstacle);
                            this.gameObjectManager.createObject(
                                `${gameObject.id}-${i}`, //id
                                'obstacle', //type
                                this.gridManager.gridCells(gameObject.x), //x
                                this.gridManager.gridCells(gameObject.y), //y
                                gameObject.width, //width
                                gameObject.height, //height
                                this.gridManager.gridCells(gameObject.collision.x * gameObject.x), //Collision X
                                this.gridManager.gridCells(gameObject.collision.y + gameObject.y), //Collision y
                                gameObject.collision.width, //Collision width
                                gameObject.collision.height //Collision height
                            );
                            //Add obstacles to grid
                            this.gridManager.addWall(
                                `${gameObject.id}-${i}`,
                                {
                                    collision: {
                                        left: this.gridManager.gridCells(gameObject.collision.x * gameObject.x),
                                        right: this.gridManager.gridCells(gameObject.collision.x * gameObject.x) + gameObject.collision.width,
                                        up: this.gridManager.gridCells(gameObject.collision.y * gameObject.y),
                                        down: this.gridManager.gridCells(gameObject.collision.y * gameObject.y) + gameObject.collision.height
                                    }
                                }                                
                            )
                        })
                    } else {
                        logger.warning('Unable to add obstacles, setting may be turned off.');
                    }

            } else {
                logger.error("Main Error: Unable to add Scene Manager to Game Manager. No scenes active. At least 1 scene must be active.");
            }
        } catch(e) {
            logger.error(`Main Error: Unable to build game. Cause: ${e.message}.`);
        }
        // //Build and add items to scene
        // if(this.sceneManager.scene.addItems) {
        //     let i = this.gameObjectManager.objects.length-1;
        //     this.sceneManager.scene.itemsInScene.forEach((item) => {
        //         const itemObject = this.itemManager.inventory[item.id];
        //         this.gameObjectManager.createObject(
        //             `${item.id}-${i}`,
        //             'item',
        //             this.gridManager.gridCells(item.x),
        //             this.gridManager.gridCells(item.y),
        //             item.width,
        //             item.height,
        //             this.gridManager.gridCells(item.x),
        //             this.gridManager.gridCells(item.y),
        //             item.width,
        //             item.height,
        //             itemObject
        //         );
        //         this.sceneManager.addToScene(this.gameObjectManager.objects[i++]);
        //     });
        // } else {
        //     console.info(`Unable to add items, setting may be turned off.`);
        // }
        // //Add Obstacles
        // if(this.sceneManager.scene.addObstacles) {
        //     this.sceneManager.scene.obstaclesInScene.forEach((obstacle,i) => {
        //         const gameObject = Object.assign(obstacleManager.obstacles[obstacle.id],obstacle);
        //         gameObjectManager.createObject(
        //             `${gameObject.id}-${i}`,
        //             'obstacle',
        //             this.gridManager.gridCells(gameObject.x) + 1,
        //             this.gridManager.gridCells(gameObject.y) - 8,
        //             gameObject.width,
        //             gameObject.height,
        //             this.gridManager.gridCells(gameObject.x) + 1,
        //             this.gridManager.gridCells(gameObject.y) - 8,
        //             gameObject.width,
        //             gameObject.height
        //         )
        //         if(this.spriteManager) {
        //             const sprite = this.spriteManager.createSprite({
        //                 x: gameObjectManager.objects[i].objectX,
        //                 y: gameObjectManager.objects[i].objectY,
        //                 width: gameObjectManager.objects[i].objectWidth,
        //                 height: gameObjectManager.objects[i].objectHeight,
        //                 id: gameObjectManager.objects[i].id
        //             });
        //             gameObjectManager.objects[i].sprite = sprite;
        //             this.sceneManager.scene.addToScene(gameObjectManager.objects[i]);
        //         }
        //     })
        // } 
        // else {
        //     console.info(`Unable to add obstacles, setting may be turned off.`);
        // }
        // this.addCharacters();
    }

    addCharacters() {
        this.characterManager.addCharacters(this.sceneManager.scene);
        this.addNPCSToScene();
    }

    addNPCSToScene() {
        const {logger} = gameSettings;
        if(this.sceneManager.scene.addNPCs) {
            this.sceneManager.scene.npcsInScene.forEach(npc => {
                const npcObject = this.characterManager.characters[npc.id];
                this.gameObjectManager.createObject(
                    npc.id,
                    'npc',
                    this.gridManager.gridCells(npc.x),
                    this.gridManager.gridCells(npc.y),
                    npc.width,
                    npc.height,
                    this.gridManager.gridCells(npc.x),
                    this.gridManager.gridCells(npc.y),
                    npc.width,
                    npc.height,
                    npcObject
                );
                this.sceneManager.addToScene(this.gameObjectManager.objects[this.gameObjectManager.objects.length-1]);
                logger.success(`${npc.id} has been added to scene.`);
            });        
            //Add NPC quests to the scene
            this.sceneManager.scene.questsInScene.forEach(
                (quest,i) =>  { 
                    this.questManager.createQuest(quest);
                    this.characterManager.characters[this.questManager.activeQuests[i].quest.npcId].quest = quest.questNum;
                    this.sceneManager.addToScene(this.questManager.activeQuests[i])
                }
            );
        } else {
            logger.warning(`Unable to add NPCs, setting may be turned off.`);
        }
    }

    notFound() {
        
    }

    //Update method for updating managers
    update(delta) {
        const {
            playerManager,
            gridManager,
            sceneManager,
            uiManager,
            dialogueManager,
            cameraManager
        } = this;
        if (gridManager) gridManager.update(delta);
        if (sceneManager) sceneManager.update(delta);
        if (uiManager) uiManager.update(delta);
        if (dialogueManager) dialogueManager.update(delta);
        if (cameraManager) cameraManager.update(delta);
        if (playerManager) playerManager.update(delta);
    }
    
    //Render method for rendering to screen
    render(ctx) {
        const {
            playerManager,
            gridManager,
            sceneManager,
            uiManager,
            dialogueManager,
            cameraManager
        } = this;
        if (gridManager) gridManager.render(ctx);
        if (sceneManager) sceneManager.render(ctx);
        if (uiManager) uiManager.render(ctx);
        if (dialogueManager) dialogueManager.render(ctx);
        if (cameraManager) cameraManager.render(ctx);
        if (playerManager) playerManager.render(ctx);
    }
}

