import Phaser from 'phaser';
import './style.css';
import './alldata.js';

import { Hoodie } from './alldata.js';


class TitleScene extends Phaser.Scene {
    constructor() {
        super('TitleScene');
    }

    preload() {
        this.load.image('title', '/assets/title.png');
        this.load.image('instructions', '/assets/instructions.png');
    }

    create() {
        const bg = this.add.image(400, 400, 'title');
        bg.setOrigin(0.5);
        bg.setScale(0.6);

        const thingy = this.add.image(400, 770, 'instructions');
        thingy.setOrigin(0.5);
        thingy.setScale(0.5);

        this.input.once('pointerdown', () => {
            console.log('Start');
            this.scene.start('GameScene');
        });
    }
}

class DialogueScene extends Phaser.Scene {
    constructor() {
        super('DialogueScene');
    }

    preload() {
        this.load.image('hoodie', "players/hoodie_idle.png");
        this.load.image('Peter', "npcs/peter.png")
    }

    create() {
        
    }

    update() {
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 800,
    pixelArt: true,
    backgroundColor: '#ff0000',
    scene: [TitleScene, DialogueScene]
};

new Phaser.Game(config);