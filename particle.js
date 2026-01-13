class Particle {
// setting the co-ordinates, radius and the
// speed of a particle in both the co-ordinates axes.
  constructor(spriteOptions){
    this.x = random(0,width);
    this.y = random(0,height);
    this.r = random(50,size);
    this.xSpeed = random(-2,2);
    this.ySpeed = random(-1,1.5);
    this.sprite = random(spriteOptions);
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

}

// an array to add multiple particles
let particles = [];