export class Logger {
    constructor() {
        this.codes = {
            0: 'Main Error',
            1: 'Initialisation Error: Unable to initialise %n',
            2: 'Unable to add %n to GameManager',
            3: 'Unable to start game: %n not available',
            4: '%n added to GameManager',
            5: '%n initialised',
            6: '%n has been added',
            7: '%n has been loaded',
            8: 'unable to load %n'
        }
    }

    error(msg, code) {
        throw new Error(msg);
    }

    warning(msg, code) {
        console.warn(msg);
    }

    success(msg, code) {
        console.info(msg);
    }
}