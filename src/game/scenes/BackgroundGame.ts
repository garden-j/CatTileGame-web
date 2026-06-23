import Phaser from "phaser";

export class BackgroundGame extends Phaser.Scene {
  constructor() {
    super({ key: "BackgroundGame" });
  }
  preload() {
    this.load.image("background", "assets/bg.png");
  }

  create() {
    const tileSize = 30;
    for (let x = 0; x < this.scale.width; x += tileSize) {
      for (let y = 0; y < this.scale.height; y += tileSize) {
        if (Math.random() < 0.3) {
          this.add.rectangle(x, y, tileSize, tileSize, 0x555555, 1);
        }
      }
      this.scene.launch("MainMenu");
    }
  }
}
