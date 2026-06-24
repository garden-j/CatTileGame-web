import Phaser from "phaser";

export class BackgroundGame extends Phaser.Scene {
  constructor() {
    super({ key: "BackgroundGame" });
  }
  preload() {
    this.load.image("background", "assets/bg.png");
    this.load.image("cat", "assets/");
  }

  create() {
    const tileSize = 30;
    const width = this.scale.width;
    const height = this.scale.height;

    for (let x = 0; x < width; x += tileSize) {
      for (let y = 0; y < height; y += tileSize) {
        if (Math.random() < 0.3) {
          this.add
            .rectangle(x, y, tileSize, tileSize, 0xaaaaaa, 1)
            .setOrigin(0);
        }
      }
    }

    const graphics = this.add.graphics();
    graphics.lineStyle(0.5, 0x555555, 1);
    for (let x = 0; x < width; x += tileSize) {
      graphics.moveTo(x, 0);
      graphics.lineTo(x, height);
    }
    for (let y = 0; y < height; y += tileSize) {
      graphics.moveTo(0, y);
      graphics.lineTo(width, y);
    }
    graphics.strokePath();

    this.scene.launch("MainMenu");
    this.scene.launch("Game");
  }
}
