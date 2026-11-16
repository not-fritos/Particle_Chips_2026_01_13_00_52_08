/*
 * @name Particles
 * @arialabel Small light grey circles connected by thin lines floating around a black background
 * @description There is a light-weight JavaScript library named
 * particle.js which creates a very pleasing particle system.
 * This is an attempt to recreate that particle system using p5.js.
 * Inspired by Particle.js, contributed by Sagar Arora.
 */
let potato1;
let potato2;
let potatoes;

function preload() {
  potato1 = loadImage('/assets/potato-var-1.svg');
  potato2 = loadImage('/assets/potato-var-2.svg');
  potatoes = [potato1, potato2];
}

// this class describes the properties of a single particle.

let size = 100;

function setup() {
  createCanvas(window.innerWidth, window.innerHeight);
  for(let i = 0;i<width/10;i++){
    particles.push(new Particle(potatoes));
  }
}

function draw() {
  background('#0f0f0f');
  for(let i = 0;i<particles.length;i++) {
    particles[i].createParticle();
    particles[i].moveParticle();
    
    // // check collisions with all other particles
    // for(let j = i + 1;j<particles.length;j++) {
    //   particles[i].collideWith(particles[j]);
    // }
  }
}
