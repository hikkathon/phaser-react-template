import { Scene } from 'phaser';

export class TestScene extends Scene
{
    private background!: Phaser.GameObjects.Image;
    private logo!: Phaser.GameObjects.Image;
    private text!: Phaser.GameObjects.Text;

    constructor ()
    {
        super('Game');
    }

    preload ()
    {
        this.load.setPath('assets');
        
        this.load.image('background', 'bg.png');
        this.load.image('logo', 'logo-hikkathon.png');
    }

    create ()
    {
        const { width, height } = this.scale;

        // Фон на весь экран
        this.background = this.add.image(width / 2, height / 2, 'background');
        this.resizeBackground();

        // Логотип по центру
        this.logo = this.add.image(width / 2, height / 2 - 50, 'logo').setDepth(100);
        
        // Текст по центру
        this.text = this.add.text(width / 2, height / 2 + 150, 'Tell me about your game! - t.me/hikkathondev', {
            fontSize: this.getResponsiveFontSize(28),
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5).setDepth(100);

        // Обработчик изменения размера экрана
        this.scale.on('resize', this.resize, this);
    }

    private resize(gameSize: Phaser.Structs.Size)
    {
        const { width, height } = gameSize;

        // Обновляем позиции и размеры элементов
        if (this.background) {
            this.background.setPosition(width / 2, height / 2);
            this.resizeBackground();
        }

        if (this.logo) {
            this.logo.setPosition(width / 2, height / 2 - 50);
        }

        if (this.text) {
            this.text.setPosition(width / 2, height / 2 + 150);
            this.text.setFontSize(this.getResponsiveFontSize(38));
        }
    }

    private resizeBackground()
    {
        const { width, height } = this.scale;
        
        // Масштабируем фон чтобы он покрывал весь экран
        const scaleX = width / this.background.width;
        const scaleY = height / this.background.height;
        const scale = Math.max(scaleX, scaleY);
        
        this.background.setScale(scale).setScrollFactor(0);
    }

    private getResponsiveFontSize(baseSize: number): number
    {
        // Адаптивный размер шрифта в зависимости от ширины экрана
        const { width } = this.scale;
        return Math.max(24, baseSize * (width / 1024));
    }
}