import Phaser from 'phaser';
import Player from '../objects/Player';
import Weapon from '../objects/Weapon';
import Enemies from '../objects/Enemies';
import Score from '../objects/Score';

class Main extends Phaser.State {
  create() {
    this.game.stage.backgroundColor = '#263d57';

    const playerWrapper = new Player(this.game);
    const player = playerWrapper.spawn();

    playerWrapper.addControls();

    const weaponWrapper = new Weapon(this.game);
    this.weapon = weaponWrapper.spawn(player);
    weaponWrapper.addControls();

    this.controls = new AbortController();
    const options = { signal: this.controls.signal };
    for (const [id, direction] of [['left', -1], ['right', 1]]) {
      const button = document.getElementById(id);
      button.addEventListener('pointerdown', (event) => {
        button.setPointerCapture(event.pointerId);
        playerWrapper.stopMovement();
        playerWrapper.move(direction * playerWrapper.movementValue * 12);
      }, options);
      button.addEventListener('lostpointercapture', () => playerWrapper.stopMovement(), options);
    }
    document.getElementById('fire').addEventListener('click', () => weaponWrapper.fire(), options);

    this.enemyWrapper = new Enemies(this.game);
    this.enemies = this.enemyWrapper.enemiesGroup;
    this.enemy = this.enemyWrapper.spawn();

    this.game.physics.enable([this.enemies, this.weapon.bullets], Phaser.Physics.ARCADE, true);
    this.game.physics.arcade.gravity.y = this.game.PHYSICAL_PROPERTIES.world.gravity.y;

    this.score = new Score(this.game);
  }

  shutdown() {
    this.controls.abort();
  }

  update() {
    // this.score.incrementScore();
    this.game.physics.arcade.overlap(
      this.weapon.bullets,
      this.enemies,
      this.collisionHandler,
      null,
      this,
    );
    if (!this.enemies.countLiving()) {
      this.game.finalScore = this.score.score;
      this.game.state.start('GameOver');
    }
  }

  collisionHandler(bullet, enemy) {
    if (bullet.alive && enemy.alive) { // keep condition to trigger collision handler only once
      bullet.kill();
      enemy.destroy();
      this.enemyWrapper.onCollide(enemy);
      const livingEnemies = this.enemies.countLiving();
      const incrementRatio = this.game.PHYSICAL_PROPERTIES.score.incrementValue;
      const incrementValue = (livingEnemies - 1) * incrementRatio;
      this.score.createScoreAnimation(enemy.x, enemy.y, incrementValue);
    }
  }
}

export default Main;
