class Predator extends Vehicle {
  constructor(x, y, level = 1) {
    super(x, y, 3.2 + level * 0.3, 0.18 + level * 0.018);
    this.r = 17; this.level = level; this.detectionRadius = 280 + level * 24;
    this.attackCooldown = 0; this.alert = 0; this.target = null;
  }
  applyBehaviors(guardian, creatures, obstacles) {
    const candidates = [guardian, ...creatures.filter(c => !c.saved)];
    this.target = candidates.reduce((best, candidate) => !best || p5.Vector.dist(this.pos, candidate.pos) < p5.Vector.dist(this.pos, best.pos) ? candidate : best, null);
    const distance = this.target ? p5.Vector.dist(this.pos, this.target.pos) : Infinity;
    let force = distance < this.detectionRadius ? this.pursue(this.target) : this.wander();
    this.alert = distance < this.detectionRadius ? 1 : 0;
    if (this.target === guardian && guardian.boosting) force.add(this.evade(guardian).mult(0.5));
    force.add(this.avoid(obstacles).mult(2.5));
    force.add(this.separate([guardian, ...creatures], this.r * 2.8).mult(0.8));
    this.applyForce(force.limit(this.maxForce));
  }
  canAttack() { return this.attackCooldown <= 0; }
  registerAttack() { this.attackCooldown = 45 - Math.min(22, this.level * 2); }
  tick() { if (this.attackCooldown > 0) this.attackCooldown--; }
  show() {
    push(); translate(this.pos.x, this.pos.y); rotate(this.vel.heading()); noStroke();
    fill(this.alert ? '#ff274f' : '#b6294d'); triangle(22, 0, -15, -13, -10, 0); triangle(22, 0, -15, 13, -10, 0);
    fill('#ffd0d8'); circle(8, 0, 5);
    if (this.alert) { noFill(); stroke(255, 65, 95, 130); circle(0, 0, 42 + sin(frameCount * 0.2) * 6); }
    pop(); this.debugDraw();
  }
}
