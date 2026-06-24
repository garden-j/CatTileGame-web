import { Boot } from "./scenes/Boot";
import { GameOver } from "./scenes/GameOver";
import { Game as MainGame } from "./scenes/Game";
import { MainMenu } from "./scenes/MainMenu";
import { AUTO, Game } from "phaser";
import { Preloader } from "./scenes/Preloader";
import { BackgroundGame } from "./scenes/BackgroundGame";
import { Rule } from "./scenes/Rule";

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
  type: AUTO,
  width: window.innerWidth * 0.8,
  height: window.innerHeight * 0.9,
  parent: "game-container",
  backgroundColor: "#ffffff",
  scene: [BackgroundGame, Preloader, MainMenu, MainGame, GameOver, Rule],
};

const StartGame = (parent: string) => {
  return new Game({ ...config, parent });
};

export default StartGame;
