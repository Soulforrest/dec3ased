const settings = {
    gameLoader: {
        enable: true,
        src: '../public/js/game.js',
        system: 'system',
        saveKey: globalThis.crypto.randomUUID(),
        id: 'game'
    }
}

//Add script to head
window.addEventListener("DOMContentLoaded", () => {
    if(settings.gameLoader.enable) {
        const { gameLoader } = settings;
        const src = gameLoader.src;
        const system = gameLoader.system;
        const script = document.createElement('script');
        const key = gameLoader.saveKey;
        
        window.gameSettings = {
            key: key
        };
        
        script.id = key;
        script.type = 'module';
        script.defer = "true";
        script.src = `${src}?sys=${system}&saveKey=${key}`;
        document.head.appendChild(script);
    }
})

