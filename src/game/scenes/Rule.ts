import { GameObjects } from "phaser";
import BaseScene from "./BaseScene";

export class Rule extends BaseScene {
  private sample: GameObjects.Text;
  constructor() {
    super("Rule");
  }

  create() {
    this.sample = this.add
      .text(this.width * 0.5, this.height * 0.4, "Rule", {
        fontFamily: "Arial Black",
        fontSize: 50,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);
  }
}
