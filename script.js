const box = document.getElementById('box');

const car = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    a: 0,
    v: 0,
    rad: 0,

    draw: function() {
        const x = this.x - box.offsetWidth / 2;
        const y = this.y - box.offsetHeight / 2;

        box.style.transform = `translate(${x}px, ${y}px)`;
    }
};
car.draw();

const pixels_per_kmh = 1;
const max_speed = 360;
const max_reverse = -30;
const acceleration = 250;
const braking_reverse = 300;
let engine_breaking = 10;

const max_steer_angle = 45;
const min_steer_angle = 5;
const steering_speed = 5;
const steering_recovery = 10;
const steering_sensitivity = 1;

const tire_grip = 1;
const traction = 1;
const understeer = 1;
const oversteer = 1;
const turn_rate = 1;

let speed = 0;
let steering_angle = 0;
let acceleration_current = 0;

const keys = {};

window.addEventListener('keydown', (event) => {
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (event) => {
    keys[event.key.toLowerCase()] = false;
});

let lastTime = 0;

function update(time) {
    const deltaTime = (time - lastTime) / 1000;
    lastTime = time;

    if (keys['w']) {
        car.a = acceleration;
    } else if (keys['s']) {
        car.a = -braking_reverse;
    } else {
        car.a = 0;
    }

    
    car.v += car.a * deltaTime;

    car.x += Math.sin(car.rad) * car.v * deltaTime;
    car.y -= Math.cos(car.rad) * car.v * deltaTime;

    car.draw();
    
    if (keys['w']) {
        console.log("keys['w'] pressed");
    }



    console.log(deltaTime);
    
    requestAnimationFrame(update);
}

requestAnimationFrame(update);