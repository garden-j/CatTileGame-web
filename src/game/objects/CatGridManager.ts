import Phaser from "phaser";
import { BackgroundGame } from "../scenes/BackgroundGame";
import { CAT_TYPES } from "../../config/catConfig";

export class CatGridManager {
  private scene: Phaser.Scene;
  private tileSize: number = 30;
  private catSprites: (Phaser.GameObjects.Sprite | null)[][] = [];
  public miss: boolean = false;

  // 격자 데이터 저장할 2차원 배열
  private grid: number[][] = [];

  preload() {
    CAT_TYPES.forEach((color) => {
      for (let i = 1; i < 5; i++) {
        this.scene.load.image(
          `cat_${color}`,
          `src/assets/images/cat_run0${i}_${color}.png`,
        );
      }
    });
  }

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    // 고양이 달리는 애니메이션 등록
    CAT_TYPES.forEach((color) => {
      this.scene.anims.create({
        key: `cat-run-${color}`,
        frames: [
          { key: `cat_${color}_1` },
          { key: `cat_${color}_2` },
          { key: `cat_${color}_3` },
          { key: `cat_${color}_4` },
        ],
        frameRate: 10,
        repeat: -1,
      });
    });

    // grid 정보 가져오기
    const bgScene = this.scene.scene.get("BackGroundGame") as BackgroundGame;
    if (bgScene && bgScene.grid) {
      this.grid = bgScene.grid;
    }
  }

  // 빈공간 클릭 시 상하좌우 검색하는 함수
  public checkMatch(clickX: number, clickY: number): number {
    const gridX = Math.floor(clickX / this.tileSize);
    const gridY = Math.floor(clickY / this.tileSize);

    if (this.grid[gridX][gridY] != 0) return 0;

    const dx = [0, 1, 0, -1];
    const dy = [1, 0, -1, 0];
    const foundCats: { x: number; y: number; type: number }[] = [];

    for (let i = 0; i < 4; i++) {
      let curX = gridX + dx[i];
      let curY = gridY + dy[i];
      while (this.isValidIdx(curX, curY)) {
        if (this.grid[curX][curY] != 0) {
          foundCats.push({
            x: curX,
            y: curY,
            type: this.grid[curX][curY],
          });
          break;
        }
        curX += dx[i];
        curY += dy[i];
      }
    }

    let point = 0;
    // 고양이 비교 및 처리
    const catGroups: { [key: number]: { gridX: number; gridY: number }[] } = {};
    foundCats.forEach((cat) => {
      if (!catGroups[cat.type]) catGroups[cat.type] = [];
      catGroups[cat.type].push({ gridX: cat.x, gridY: cat.y });
    });
    for (const type in catGroups) {
      const matchedCats = catGroups[Number(type)];
      if (matchedCats.length >= 2) {
        point += matchedCats.length;

        // remove cat from grid
        matchedCats.forEach((cat) => {
          this.grid[cat.gridX][cat.gridY] = 0;
          const sprite = this.catSprites[cat.gridY][cat.gridX];
          if (sprite) {
            this.catSprites[cat.gridY][cat.gridX] = null; // 배열 참조 해제

            // ③ 호다닥 달리는 프레임 애니메이션 실행
            const catColor = CAT_TYPES[Number(type) - 1];
            sprite.play(`cat-run-${catColor}`);

            const screenCenterX = this.scene.scale.width / 2;
            const targetX =
              sprite.x < screenCenterX ? -100 : this.scene.scale.width + 100;

            // ② Phaser Tween으로 부드럽게 달려서 퇴장시키기
            this.scene.tweens.add({
              targets: sprite,
              x: targetX,
              duration: 400, // 호다닥 달리는 속도 (0.4초)
              ease: "Quad.easeIn",
              onComplete: () => {
                sprite.destroy(); // 화면 밖으로 완전히 나가면 삭제
              },
            });
          }
        });
      } else this.miss = true;
    }
    return point;
  }

  private isValidIdx(x: number, y: number) {
    return y >= 0 && y < this.grid.length && x >= 0 && x < this.grid[0].length;
  }
}
