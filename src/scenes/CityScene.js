import Phaser from "phaser";

const WORLD_W = 2400;
const WORLD_H = 1800;

export default class CityScene extends Phaser.Scene {
  constructor() {
    super("CityScene");
    this.inCar = false;
    this.touch = { up: false, down: false, left: false, right: false };
    this.touchButtons = [];
  }

  create() {
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);
    this.drawCity();

    this.player = this.add.rectangle(380, 380, 22, 28, 0xffd166).setDepth(5);
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);

    this.car = this.add.rectangle(470, 380, 54, 30, 0x45a6a6).setDepth(4);
    this.physics.add.existing(this.car);
    this.car.body.setCollideWorldBounds(true);
    this.car.body.setDamping(true);
    this.car.body.setDrag(0.88);

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.keys = this.input.keyboard.addKeys("W,A,S,D,UP,DOWN,LEFT,RIGHT,E");
    this.info = this.add.text(14, 12, "WASD / arrows: move   E: enter or exit car", {
      fontFamily: "monospace", fontSize: "15px", color: "#ffffff",
      backgroundColor: "#17212bdd", padding: { x: 9, y: 7 }
    }).setScrollFactor(0).setDepth(20);

    this.status = this.add.text(14, 48, "Explore the city", {
      fontFamily: "monospace", fontSize: "13px", color: "#f8e7a1"
    }).setScrollFactor(0).setDepth(20);

    this.makeTouchControls();
    this.scale.on("resize", this.layoutTouchControls, this);
    this.layoutTouchControls({ width: this.scale.width, height: this.scale.height });
  }

  drawCity() {
    const g = this.add.graphics();
    g.fillStyle(0x52734d, 1).fillRect(0, 0, WORLD_W, WORLD_H);
    for (let x = 0; x < WORLD_W; x += 320) {
      g.fillStyle(0x424b50, 1).fillRect(x, 0, 112, WORLD_H);
      g.lineStyle(2, 0xd8c88c, 0.7);
      for (let y = 0; y < WORLD_H; y += 48) g.lineBetween(x + 56, y, x + 56, y + 22);
    }
    for (let y = 0; y < WORLD_H; y += 320) {
      g.fillStyle(0x424b50, 1).fillRect(0, y, WORLD_W, 112);
      g.lineStyle(2, 0xd8c88c, 0.7);
      for (let x = 0; x < WORLD_W; x += 48) g.lineBetween(x, y + 56, x + 22, y + 56);
    }
    for (let x = 132; x < WORLD_W; x += 320) {
      for (let y = 132; y < WORLD_H; y += 320) {
        g.fillStyle(0x263b43, 1).fillRoundedRect(x, y, 150, 150, 8);
        g.fillStyle(0x9b7653, 1).fillRoundedRect(x + 10, y + 10, 130, 130, 5);
        g.fillStyle(0xc9a879, 1).fillRect(x + 25, y + 25, 100, 100);
        g.fillStyle(0x6f8b91, 1).fillRect(x + 42, y + 42, 24, 22);
        g.fillRect(x + 84, y + 42, 24, 22);
        g.fillStyle(0x654c3b, 1).fillRect(x + 67, y + 88, 18, 37);
      }
    }
    g.setDepth(0);
  }

  makeTouchControls() {
    const specs = [
      ["up", 58, -48, "▲"],
      ["down", 58, 48, "▼"],
      ["left", 0, 0, "◀"],
      ["right", 116, 0, "▶"]
    ];

    for (const [name, dx, dy, glyph] of specs) {
      const button = this.add.circle(0, 0, 24, 0x17212b, 0.78)
        .setStrokeStyle(2, 0xffffff, 0.85)
        .setScrollFactor(0).setDepth(30).setInteractive();

      const label = this.add.text(0, 0, glyph, {
        fontSize: "19px", color: "#ffffff"
      }).setOrigin(0.5).setScrollFactor(0).setDepth(31);

      const press = () => { this.touch[name] = true; };
      const release = () => { this.touch[name] = false; };
      button.on("pointerdown", press);
      button.on("pointerup", release);
      button.on("pointerupoutside", release);
      button.on("pointerout", release);
      this.touchButtons.push({ name, dx, dy, button, label });
    }

    this.enterButton = this.add.rectangle(0, 0, 92, 54, 0x17212b, 0.82)
      .setStrokeStyle(2, 0xffffff, 0.9)
      .setScrollFactor(0).setDepth(30).setInteractive();
    this.enterLabel = this.add.text(0, 0, "ENTER", {
      fontFamily: "monospace", fontSize: "13px", color: "#ffffff"
    }).setOrigin(0.5).setScrollFactor(0).setDepth(31);
    this.enterButton.on("pointerdown", () => this.toggleCar());
  }

  layoutTouchControls(size) {
    const width = size.width || this.scale.width;
    const height = size.height || this.scale.height;
    const baseX = Math.max(76, Math.min(96, width * 0.18));
    const baseY = height - 88;

    for (const item of this.touchButtons) {
      const x = baseX + item.dx;
      const y = baseY + item.dy;
      item.button.setPosition(x, y);
      item.label.setPosition(x, y);
    }

    const enterX = width - 70;
    const enterY = height - 78;
    this.enterButton.setPosition(enterX, enterY);
    this.enterLabel.setPosition(enterX, enterY);
  }

  toggleCar() {
    if (!this.inCar && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.car.x, this.car.y) < 90) {
      this.inCar = true;
      this.player.setVisible(false);
      this.cameras.main.startFollow(this.car, true, 0.08, 0.08);
      this.status.setText("Driving — use the direction controls");
    } else if (this.inCar) {
      this.inCar = false;
      this.player.setPosition(this.car.x + 48, this.car.y + 38);
      this.player.setVisible(true);
      this.car.body.setVelocity(0, 0);
      this.car.body.setAcceleration(0, 0);
      this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
      this.status.setText("On foot — explore the city");
    } else {
      this.status.setText("Walk closer to the car to enter");
    }
  }

  update() {
    const k = this.keys;
    const left = k.A.isDown || k.LEFT.isDown || this.touch.left;
    const right = k.D.isDown || k.RIGHT.isDown || this.touch.right;
    const up = k.W.isDown || k.UP.isDown || this.touch.up;
    const down = k.S.isDown || k.DOWN.isDown || this.touch.down;
    if (Phaser.Input.Keyboard.JustDown(k.E)) this.toggleCar();

    if (this.inCar) {
      const accel = 210;
      if (up) this.physics.velocityFromRotation(this.car.rotation - Math.PI / 2, accel, this.car.body.acceleration);
      else this.car.body.setAcceleration(0, 0);
      if (down) this.car.body.setAcceleration(-Math.sin(this.car.rotation) * accel, Math.cos(this.car.rotation) * accel);
      if (left) this.car.rotation -= 0.035;
      if (right) this.car.rotation += 0.035;
      this.car.body.setMaxVelocity(260);
    } else {
      const speed = 175;
      this.player.body.setVelocity((right - left) * speed, (down - up) * speed);
    }
  }
}
