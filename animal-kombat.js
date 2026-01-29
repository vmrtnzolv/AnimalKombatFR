// Animal Kombat - Game Logic

class AnimalKombat {
  constructor() {
    this.zebra = {
      health: 220,
      maxHealth: 296,
      x: 282,
      element: document.getElementById('zebra'),
      healthBar: document.getElementById('zebra-health-bar')
    };

    this.hippo = {
      health: 220,
      maxHealth: 296,
      x: 570,
      element: document.getElementById('hippo'),
      healthBar: document.getElementById('hippo-health-bar')
    };

    this.gameState = 'fighting';
    this.fightText = document.getElementById('fight-text');

    this.init();
  }

  init() {
    this.bindControls();
    this.updateHealthBars();
    this.showFightText();
  }

  bindControls() {
    document.addEventListener('keydown', (e) => {
      if (this.gameState !== 'fighting') return;

      switch(e.key) {
        case 'ArrowLeft':
          this.moveZebra(-20);
          break;
        case 'ArrowRight':
          this.moveZebra(20);
          break;
        case 'a':
        case 'A':
          this.zebraPunch();
          break;
        case 's':
        case 'S':
          this.zebraKick();
          break;
      }
    });
  }

  moveZebra(dx) {
    const newX = this.zebra.x + dx;
    if (newX >= 50 && newX <= 700) {
      this.zebra.x = newX;
      this.zebra.element.style.left = `${newX}px`;
    }
  }

  zebraPunch() {
    this.animateAttack(this.zebra.element, 'punch');
    if (this.isInRange()) {
      this.dealDamage(this.hippo, 15);
    }
  }

  zebraKick() {
    this.animateAttack(this.zebra.element, 'kick');
    if (this.isInRange()) {
      this.dealDamage(this.hippo, 25);
    }
  }

  isInRange() {
    const distance = Math.abs(this.zebra.x - this.hippo.x);
    return distance < 200;
  }

  dealDamage(target, amount) {
    target.health = Math.max(0, target.health - amount);
    this.updateHealthBars();
    this.animateHit(target.element);

    if (target.health <= 0) {
      this.endGame(target === this.hippo ? 'ZEBRA' : 'HIPPO');
    }
  }

  updateHealthBars() {
    const zebraWidth = (this.zebra.health / this.zebra.maxHealth) * 296;
    const hippoWidth = (this.hippo.health / this.hippo.maxHealth) * 296;

    this.zebra.healthBar.style.width = `${zebraWidth}px`;
    this.hippo.healthBar.style.width = `${hippoWidth}px`;
  }

  animateAttack(element, type) {
    element.classList.add(type);
    element.style.transform = type === 'punch'
      ? 'scaleX(-1) translateX(-20px)'
      : 'scaleX(-1) translateY(-10px)';

    setTimeout(() => {
      element.style.transform = 'scaleX(-1)';
      element.classList.remove(type);
    }, 150);
  }

  animateHit(element) {
    element.style.filter = 'brightness(2)';
    setTimeout(() => {
      element.style.filter = 'none';
    }, 100);
  }

  showFightText() {
    this.fightText.style.display = 'block';
    setTimeout(() => {
      this.fightText.style.opacity = '0';
      setTimeout(() => {
        this.fightText.style.display = 'none';
        this.fightText.style.opacity = '1';
      }, 500);
    }, 2000);
  }

  endGame(winner) {
    this.gameState = 'ended';
    this.fightText.textContent = `${winner} WINS!`;
    this.fightText.style.display = 'block';
    this.fightText.style.opacity = '1';

    setTimeout(() => {
      if (confirm('Play again?')) {
        this.resetGame();
      }
    }, 2000);
  }

  resetGame() {
    this.zebra.health = 220;
    this.hippo.health = 220;
    this.zebra.x = 282;
    this.zebra.element.style.left = '282px';
    this.gameState = 'fighting';
    this.fightText.textContent = 'FIGHT!';
    this.updateHealthBars();
    this.showFightText();
  }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new AnimalKombat();
});
