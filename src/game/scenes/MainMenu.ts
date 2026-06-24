import { GameObjects, AUTO } from "phaser";
import BaseScene from "./BaseScene";

export class MainMenu extends BaseScene {
  //   background: GameObjects.Image;
  //   logo: GameObjects.Image;
  private titleText: GameObjects.Text;
  private ruleBtn: GameObjects.Text;
  private startBtn: GameObjects.Text;

  constructor() {
    super("MainMenu");
  }

  create() {
    this.titleText = this.add
      .text(this.width * 0.5, this.height * 0.4, "Cat Tile Game", {
        fontFamily: "Arial Black",
        fontSize: 50,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);

    this.ruleBtn = this.add
      .text(this.width * 0.4, this.height * 0.6, "Rule", {
        fontFamily: "Arial Black",
        fontSize: 28,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 5,
        align: "center",
      })
      .setOrigin(0.5);

    this.startBtn = this.add
      .text(this.width * 0.6, this.height * 0.6, "Start", {
        fontFamily: "Arial Black",
        fontSize: 28,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 5,
        align: "center",
      })
      .setOrigin(0.5);

    this.startBtn.setInteractive({ useHandCursor: true });
    this.startBtn.on("pointerdown", () => {
      this.scene.start("Game");
    });
    this.ruleBtn.setInteractive({ useHandCursor: true });
    this.ruleBtn.on("pointerdown", () => {
      this.scene.start("Rule");
    });
  }
}
