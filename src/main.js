
import Phaser from 'phaser';
import './style.css';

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
            this.scene.start('DialogueScene');
        });
    }
}

class DialogueScene extends Phaser.Scene {
    constructor() {
        super('DialogueScene');
    }

    preload() {
        this.load.image('hoodie_dad', '/assets/hoodie_dad_talk.png');
        this.load.image('hoodie_dialogue', '/assets/hoodie_dialogue.png');
        this.load.image('dad_dialogue', '/assets/dad_dialogue.png');
    }

    create() {
        this.dialogue = [
            "Dad: Son! I have some bad news!",
            "Son: What is it?",
            "Dad: We are low on funds for this month.",
            "Son: Oh no!",
            "Dad: We need to make another $5000 so I entered you in a fighting competition.",
            "Dad: The grand prize is $6000, so if you win you can keep the extra $1000!",
            "Son: I'll do anything to help!"
        ];

        this.dialogueIndex = 0;

        this.character = this.add.image(400, 300, 'hoodie_dad');
        this.character.setScale(0.3);

        this.dialogueBox = this.add.image(400, 650, 'dad_dialogue');
        this.dialogueBox.setScale(0.5);

        this.dialogueText = this.add.text(
            300,
            610,
            this.dialogue[this.dialogueIndex] + ' (click for next)',
            {
                fontSize: '22px',
                color: '#000000',
                wordWrap: { width: 400 }
            }
        );

        this.input.on('pointerdown', () => {
            this.nextDialogue();
        });
    }

    nextDialogue() {
        this.dialogueIndex++;

        if (this.dialogueIndex >= this.dialogue.length) {
            this.scene.start('LoadingScene');
            return;
        }

        const line = this.dialogue[this.dialogueIndex];

        this.dialogueText.setText(line + ' (click for next)');

        if (line.startsWith('Dad:')) {
            this.character.setTexture('hoodie_dad');
            this.dialogueBox.setTexture('dad_dialogue');
        } else {
            this.character.setTexture('hoodie_dad');
            this.dialogueBox.setTexture('hoodie_dialogue');
        }
    }
}

class LoadingScene extends Phaser.Scene {
    constructor() {
        super('LoadingScene');
    }

    preload() {
        this.load.image('loading', '/assets/loading.png');
    }
    create() {
        this.add.image(400, 400, 'loading');
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 800,
    pixelArt: true,
    backgroundColor: '#ffffff',
    scene: [TitleScene, DialogueScene, LoadingScene]
};

new Phaser.Game(config);
