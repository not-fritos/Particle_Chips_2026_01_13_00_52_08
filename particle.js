class Particle {
  // setting the coordinates, radius and the
  // speed of a particle in both the coordinates axes.
  constructor(spriteOptions){
    this.x = random(0,width);
    this.y = random(0,height);
    this.r = random(50,size);
    this.xSpeed = random(-2,2);
    this.ySpeed = random(-1,1.5);
    this.sprite = random(spriteOptions);
    this.THRESHOLD = 20;
  }

  // creation of a particle.
  createParticle() {
    image(this.sprite, this.x, this.y, this.r, this.r);
  }

  // setting the particle in motion.
  moveParticle() {
    if(this.x < 0 || this.x > width)
      this.xSpeed*=-1;
    if(this.y < 0 || this.y > height)
      this.ySpeed*=-1;
    this.x+=this.xSpeed;
    this.y+=this.ySpeed;
  }

  // collision detection with another particle.
  collideWith(other) {
    let distance = dist(this.x, this.y, other.x, other.y);
    if(distance < this.r/2 + other.r/2 && this.THRESHOLD < this.r - other.r) {
      // Calculate direction vector between particles
      let dx = other.x - this.x;
      let dy = other.y - this.y;
      
      // Separate particles to prevent overlap
      let overlap = (this.r/2 + other.r/2) - distance;
      let moveX = (dx / distance) * (overlap / 2);
      let moveY = (dy / distance) * (overlap / 2);
      
      this.x -= moveX;
      this.y -= moveY;
      other.x += moveX;
      other.y += moveY;
      
      // Reverse velocity components to bounce apart
      this.xSpeed *= -1;
      this.ySpeed *= -1;
      other.xSpeed *= -1;
      other.ySpeed *= -1;
    }
  }

}

// an array to add multiple particles
let particles = [];