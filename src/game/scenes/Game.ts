import { CatGridManager } from "../objects/CatGridManager";
import BaseScene from "./BaseScene";

export class Game extends BaseScene {
  private catManager: CatGridManager;
  private score: number = 0;
  private timeLeft: number = 120;

  private scoreText!: Phaser.GameObjects.Text;
  private timerText!: Phaser.GameObjects.Text;
  private timerEvent!: Phaser.Time.TimerEvent;

  camera: Phaser.Cameras.Scene2D.Camera;
  background: Phaser.GameObjects.Image;
  msg_text: Phaser.GameObjects.Text;

  constructor() {
    super("Game");
  }

  preload() {
    this.catManager = new CatGridManager(this);
    this.catManager.preload();
  }

  create() {
    this.scene.bringToTop();
    this.score = 0;
    this.timeLeft = 120;

    // ui text: score, time
    this.scoreText = this.add
      .text(20, 20, `Score: ${this.score}`, {
        fontSize: "24px",
        color: "#000000",
        fontStyle: "bold",
      })
      .setDepth(100); // UI가 고양이나 격자보다 무조건 위에 보이도록 Depth 설정

    this.timerText = this.add
      .text(this.scale.width - 180, 20, `Time: ${this.timeLeft}s`, {
        fontSize: "24px",
        color: "#000000",
        fontStyle: "bold",
      })
      .setDepth(100);

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      const resultPoint = this.catManager.checkMatch(pointer.x, pointer.y);
      console.log(resultPoint);
      if (resultPoint > 0) {
        this.score += resultPoint;
        // ui 반영
        this.scoreText.setText(`Score: ${this.score}`);
      }
      if (this.catManager.miss) {
        this.timeLeft -= 10;
        this.timerText.setText(`Time: ${this.timeLeft}`);
      }
    });

    this.timerEvent = this.time.addEvent({
      delay: 1000,
      callback: () => {
        this.timeLeft--;
        this.timerText.setText(`Time: ${this.timeLeft}`);
        if (this.timeLeft <= 0) {
          this.endGame();
        }
      },
      callbackScope: this,
      loop: true,
    });
  }

  private endGame() {
    if (this.timerEvent) this.timerEvent.destroy();
    this.input.off("pointerdown");
    this.scene.stop("Game");
    this.scene.launch("GameOver", { score: this.score });
  }
}
