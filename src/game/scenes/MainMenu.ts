import { GameObjects, AUTO } from "phaser";
import BaseScene from "./BaseScene";

export class MainMenu extends BaseScene {
  //   background: GameObjects.Image;
  //   logo: GameObjects.Image;
  title: GameObjects.Text;

  constructor() {
    super("MainMenu");
  }

  create() {
    this.title = this.add
      .text(this.width * 0.5, this.height * 0.4, "Title", {
        fontFamily: "Arial Black",
        fontSize: 50,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);

    this.title = this.add
      .text(this.width * 0.5, this.height * 0.6, "Main Menu", {
        fontFamily: "Arial Black",
        fontSize: 28,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);

    this.input.once("pointerdown", () => {
      this.scene.start("Game");
    });
  }
}
