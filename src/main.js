import Phaser from "phaser";
import CityScene from "./scenes/CityScene.js";
import "./styles.css";

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  backgroundColor: "#263b43",
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 960,
    height: 600
  },
  physics: { default: "arcade", arcade: { debug: false } },
  scene: [CityScene]
});

window.addEventListener("contextmenu", (event) => event.preventDefault());
