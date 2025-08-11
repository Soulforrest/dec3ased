//game.js

/**
 * @param const observeBody //observer
 * @param const config //observe changes config
 * @param const bodyObserver //mutation observer with (callbackChanges) callback
 * @param const gameManager //Game Manager to manage other managers
 * @class Logger //logs messages and displays to console
 * @method createElement //create html element, assign attributes
 * @method callbackChanges //observe changes on element - create canvas and initialise managers
 * @method createCanvas //create canvas using createElement and apply to DOM
 * @method screenData //add screen data to gameSettings ( screen sizes, breakpoints, windowsize )
 * @method kill //clear and reinitialise on window resize
 * @method init //Initialise game managers (systems)
 */

//System Classes
import { GameLoop } from './Core/GameLoop';
import { GameManager } from './Core/GameManager';
import { Logger } from './Core/Logger';

//Observe changes to DOM
const observeBody = document.body;
const config = { attributes: true, childList: true, subtree: true };

//system settings
const url = new URL(document.getElementById(gameSettings.key).src);
const q = new URLSearchParams(url.search);
const request = new Request(`../public/js/${q.get('sys')}.json`)
const response = await fetch(request);
const settingsText = await response.text(); 
const settings = JSON.parse(settingsText);

//Logger
const logger = new Logger();

//Method to createElement and add set attributes
export const createElement = (elementType, attrs = {}) => {
    const element = document.createElement(elementType);
    Object.entries(attrs).forEach((attr) => {
        element.setAttribute(attr[0],attr[1]);
    })
    return element;
}

//Method to initialise game when Canvas available
export const callbackChanges = (mutationList) => {
    for(const mutation of mutationList) {
        if(mutation.type === 'childList' && mutation.removedNodes.length <= 0) {
            //Add logger
            gameSettings.logger = logger;
            
            //Canvas
            const element = mutation.addedNodes[0] ?? '';
            if (!element) return;
            logger.success(`${element.id} has been added.`);

            //Screen
            screenData(element);

            //Game Manager:
            const gameManager = gameSettings[settings.system.managers.main] = new GameManager(gameSettings);
            
            //Initialise other systems
            init();

            gameManager.build()

            //Set camera
            if(gameManager.cameraManager)
                gameManager.cameraManager.positionCamera();
            
            //GameLoop
            const gameLoop = new GameLoop(
                (delta) => gameManager.update(delta),
                () => gameManager.render(gameSettings.ctx)            
            )

            if (gameLoop) logger.success('Game Loop initialising.');
            gameLoop.start();
        }
    }
}

const createCanvas = (settings) => {
    logger.success("Creating Canvas...");
    document.body.appendChild(createElement('canvas', {
        id: 'canvas',
        height: window.innerHeight,
        width: window.innerWidth,
        style: 'background-color:#000;height:100vh'
    }));
    window.gameSettings.settings = settings;
}

const bodyObserver = new MutationObserver(callbackChanges);

bodyObserver.observe(observeBody, config);

if(!document.querySelector('canvas'))
logger.success("HTMLCanvas not found...initialising...")
createCanvas(settings);

const screenData = (element) => {
    //Screen Data
    const $element = gameSettings[element.id] = element;
    const $screenSizes = gameSettings.screenSizes = settings.system.screenSizes;
    const $breakPoints = gameSettings.breakPoints = settings.system.breakPoints;
    //Window Dimensions
    const $windowSize = gameSettings.windowSize = {
        width: window.innerWidth,
        height: window.innerHeight
    };
    Object.freeze($element,$screenSizes,$breakPoints);
}

const kill = () =>{
    if(document.querySelector('canvas')) {
        document.querySelector('canvas').remove();
        logger.success("HTMLCanvas removed.")
        console.clear();
        createCanvas(settings);
    }
}

const init = () => {
    const {gameManager} = gameSettings;
    const {system} = gameSettings.settings;
    const main = system.command;
    const managers = system.managers.config;

    Object.keys(managers).forEach(key => {
        if(!managers[key]) {
            logger.warning("Unable to load " + key);
        } else {
            let command = main+key;   
            logger.success(key + " has been loaded.");
            gameManager[command]();
        }
    });
}

window.addEventListener('resize',kill);

