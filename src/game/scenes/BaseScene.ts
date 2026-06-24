import Phaser from "phaser";

export default class BaseScene extends Phaser.Scene {
  constructor(key: string) {
    super(key);
  }
  get width(): number {
    return this.cameras.main.width;
  }
  get height(): number {
    return this.cameras.main.height;
  }
}
