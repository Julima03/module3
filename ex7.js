const basketballGame = {
  score: 0,
  fouls: 0,

  freeThrow() {
    this.score++;
    return this;
  },

  basket() {
    this.score += 2;
    return this;
  },

  threePointer() {
    this.score += 3;
    return this;
  },

  foul() {
    this.fouls++;
    return this;
  },

  halfTime() {
    console.log(`Halftime score is ${this.score}, Fouls: ${this.fouls}`);
    return this;
  },

  fullTime() {
    console.log(`Fulltime score is ${this.score}, Fouls: ${this.fouls}`);
    return this;
  }
};

// Original test
basketballGame.basket().freeThrow().freeThrow().basket().threePointer().halfTime();

// Test with fouls and full time
basketballGame
  .freeThrow()
  .foul()
  .threePointer()
  .foul()
  .basket()
  .halfTime()
  .threePointer()
  .foul()
  .fullTime();