export class CharacterManager {
    constructor() {
        this.characters = [];
    }

    addCharacter(characterData) {
        this.characters.push(characterData);
    }
}