import { CAT_TYPES } from "../../config/catConfig";
import BaseScene from "./BaseScene";

export class BackgroundGame extends BaseScene {
  public grid: number[][] = [];

  constructor() {
    super("BackgroundGame");
  }
  preload() {
    CAT_TYPES.forEach((color) => {
      this.load.image(`cat_${color}`, `src/assets/images/cat_${color}.png`);
    });
  }

  create() {
    const tileSize = 27;

    for (let x = 0; x < this.width; x += tileSize) {
      this.grid[x] = [];
      for (let y = 0; y < this.height; y += tileSize) {
        if (Math.random() < 0.3) {
          const randomIndex = Math.floor(Math.random() * CAT_TYPES.length);
          const catKey = `cat_${CAT_TYPES[randomIndex]}`;
          this.add
            .image(x + tileSize / 2, y + tileSize / 2, catKey)
            .setOrigin(0.5)
            .setDisplaySize(tileSize - 2, tileSize - 4);
          this.grid[x][y] = randomIndex;
        } else {
          this.grid[x][y] = 0;
        }
      }
    }

    const graphics = this.add.graphics();
    graphics.lineStyle(0.5, 0x555555, 1);
    for (let x = 0; x < this.width; x += tileSize) {
      graphics.moveTo(x, 0);
      graphics.lineTo(x, this.height);
    }
    for (let y = 0; y < this.height; y += tileSize) {
      graphics.moveTo(0, y);
      graphics.lineTo(this.width, y);
    }
    graphics.strokePath();

    this.scene.launch("MainMenu");
  }
}
