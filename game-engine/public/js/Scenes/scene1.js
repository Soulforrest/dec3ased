export const scene1 = {
    addPlayer: true,
    addItems: true,
    addNPCs: false,
    addObstacles: true,
    playerStartingPositionX: 5,
    playerStartingPositionY: 5,
    grid: {
        id: 'forest',
        rows: 1000,
        cols: 1000,
        starti: 0,
        startj: 0
    },
    questsInScene: [
        {
            questNum: 0,
            id: 'gather-apples-for-nora'
        }
    ],
    obstaclesInScene: [
        {
            id: 'pinetree',
            x: 15,
            y: 15
        }
    ],
    npcsInScene: [
        {
            id: 'nora',
            x: 35,
            y: 15,
            height: 59,
            width: 16
        },
        {
            id: 'jacob',
            x: 5,
            y: 20,
            height: 59,
            width: 16
        }
    ],
    itemsInScene: [
        {
            id: 'apple',
            x: 15,
            y: 5,
            width: 16,
            height: 16
        },
        {
            id: 'axe',
            x: 25,
            y: 20,
            width: 18,
            height: 18
        },
        {
            id: 'apple',
            x: 5,
            y: 10,
            width: 16,
            height: 16
        },
        {
            id: 'apple',
            x: 30,
            y: 15,
            width: 16,
            height: 16
        },
        {
            id: 'apple',
            x: 20,
            y: 8,
            width: 16,
            height: 16
        }
    ]
}
