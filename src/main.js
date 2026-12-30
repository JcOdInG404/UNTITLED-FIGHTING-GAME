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
        this.load.image('cs1bg', '/assets/cs1bg.png');
        this.load.audio('dialogue_music', '/audio/dialogue.wav')
    }

    create() {
        const bg = this.add.image(400, 400, 'cs1bg');

        if (this.cache.audio.exists('dialogue_music')) {
            this.bgm = this.sound.add('dialogue_music', { loop: true });
            this.bgm.play();
        }

        bg.setScale(8.3);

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

        this.character = this.add.image(400, 500, 'hoodie_dad');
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
        const ls = this.add.image(400, 400, 'loading');
        ls.setScale(0.6);
        this.time.delayedCall(4000, () => {
            this.scene.start('GameScene');
        });
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    preload() {
        this.load.image('idle', '/player/idle.png');
        this.load.image('walk1', '/player/walk1.png');
        this.load.image('walk2', '/player/walk2.png');
        this.load.image('chadwick', '/assets/chadwick.png');
        this.load.image('chadwick_dialogue', '/assets/chadwick_dialogue.png');
        this.load.image('block', '/assets/block.png');
        this.load.image('l1bg', '/assets/l1bg.png');
        this.load.image('zombie', '/enemies/zombie.png')
        this.load.image('ghost', '/enemies/ghost.png')
        this.load.audio('leadup', '/audio/leadup.mp3')
        this.load.audio('fight', '/audio/fight.wav')
    }

    create() {
        this.sound.stopAll();
        this.audio = this.sound.add('leadup');
        this.audio.play();
        const bg = this.add.image(400, 400, 'l1bg');
        bg.setScale(8);
        

        this.cursors = this.input.keyboard.createCursorKeys();
        this.sword_equipped = false;
        this.canmove = false;

        this.player = this.physics.add.sprite(400, 100, 'idle');
        this.player.setScale(0.16);
        this.player.setCollideWorldBounds(true);
        this.player.setBounce(0);
        this.player.setFlipX(true);

        this.chadwick = this.add.sprite(200, 280, 'chadwick');
        this.chadwick.setScale(0.16);

        this.platforms = this.physics.add.staticGroup();

        this.createFloor(770);

        this.addBlock(200, 380);
        this.addBlock(600, 500);
        this.addBlock(400,400);

        this.physics.add.collider(this.player, this.platforms);

        this.cwd = this.add.sprite(400, 640, 'chadwick_dialogue');
        this.cwd.setScale(0.56);

        this.cwdialogue = [
            "Yo! I'm Chadwick and i'm running this little game.",
            "You gotta stay alive and kill all these monsters to win the fighting contest.",
            "You can move around with your arrow keys and attack with your sword by clicking!",
            "READY!",
            "SET!",
            "GOOOOO!"
        ];

        this.dialogueIndex = 0;

        this.cwDialogueText = this.add.text(
            300,
            600,
            this.cwdialogue[this.dialogueIndex] + ' (click for next)',
            {
                fontSize: '20px',
                color: '#000000',
                wordWrap: { width: 400 }
            }
        );

        this.onDialogueClick = () => this.nextChadwickDialogue();
        this.input.on('pointerdown', this.onDialogueClick);

        this.anims.create({
            key: 'walk',
            frames: [
                { key: 'walk1' },
                { key: 'walk2' }
            ],
            frameRate: 4,
            repeat: -1
        });

        this.swordText = this.add.text(10, 10, 'Sword: false', {
            fontSize: '20px',
            color: '#000000'
        });
    }

    nextChadwickDialogue() {
    this.dialogueIndex++;
    if (this.dialogueIndex >= this.cwdialogue.length) {
        this.input.off('pointerdown', this.onDialogueClick);
        this.cwd.destroy();
        this.cwDialogueText.destroy();
        this.canmove = true;
        this.chadwick.destroy();
        this.audio.stop();
        this.sound.play('fight');
        this.sound.volume = 0.3;
        this.fightstarted = true;
        this.addBlock(700, 500);
        this.spawnEnemy('ghost');

        return;
    }
    this.cwDialogueText.setText(
        this.cwdialogue[this.dialogueIndex] + ' (click for next)'
    );
}

    createFloor(yPosition) {
        const sample = this.addBlock(0, yPosition);
        const blockWidth = sample.displayWidth;
        sample.setX(blockWidth / 2);
        sample.refreshBody();
        for (let x = blockWidth * 1.5; x < 800 + blockWidth; x += blockWidth) {
            this.addBlock(x, yPosition);
        }
    }


    addBlock(x, y) {
        const block = this.platforms.create(x, y, 'block');
        block.setScale(0.30);
        block.refreshBody();
        return block;
    }

    spawnEnemy(type) {
        this.physics.add.existing(this.add.sprite(700, 600, type, 0.3));

    }


    update() {
        this.sword_equipped = this.canmove && this.input.activePointer.isDown;

        if (this.physics.config.debug) {
            this.swordText.setText('Sword: ' + this.sword_equipped);
        }

        const onGround = this.player.body.blocked.down;

        if (this.canmove) {
            if (this.cursors.left.isDown) {
                this.player.setVelocityX(-300);
                this.player.setFlipX(true);
                if (onGround) this.player.anims.play('walk', true);
            } else if (this.cursors.right.isDown) {
                this.player.setVelocityX(300);
                this.player.setFlipX(false);
                if (onGround) this.player.anims.play('walk', true);
            } else {
                this.player.setVelocityX(0);
                this.player.anims.stop();
                this.player.setTexture('idle');
            }

            if (this.cursors.up.isDown && onGround) {
                this.player.setVelocityY(-400);
                this.player.anims.stop();
            }
        } else {
            this.player.setVelocityX(0);
            this.player.anims.stop();
            this.player.setTexture('idle');
        }

    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 800,
    pixelArt: true,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 600 }
            //,debug: true
        }
    },
    backgroundColor: '#546d8e',
    // FOR TESTING: scene: [TitleScene, DialogueScene, LoadingScene, GameScene]
    scene: [GameScene, DialogueScene, LoadingScene, TitleScene]
};

new Phaser.Game(config);
