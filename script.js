document.getElementById('menu_start').addEventListener('click', () => {
    document.getElementById('start_screen').hidden = true;
    document.getElementById('menu_background').style.filter = "brightness(15%)";

    document.getElementById('track_menu_screen').hidden = false;
});

document.getElementById('select_track_button').addEventListener('click', () => {
    document.getElementById('track_menu_screen').hidden = true;

    document.getElementById('car_menu_screen').hidden = false;
})

document.getElementById('select_car_button').addEventListener('click', () => {
    document.getElementById('car_menu_screen').hidden = true;
    document.getElementById('menu_background').hidden = true;

    document.getElementById('game').hidden = false;
})

const world = document.getElementById('world');

const car = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    a: 0,
    v: 0,
    rad: 1.5,

    draw: function() {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;

        world.style.transform =
            `translate(${cx}px, ${cy}px) rotate(${-this.rad}rad) translate(${-this.x}px, ${-this.y}px)`;
    }
};
car.draw();


const max_speed = 500;
const max_reverse = -30;
const acceleration = 300;
const braking_reverse = 500;
let engine_braking = 200;
const steering = 2.3;
let speed = 0;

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
    } else if (car.v > 1 || car.v < -1) {
    car.a = -Math.sign(car.v) * engine_braking;
    } else if (car.v < 1 && car.v > -1) {
        car.v = 0;
        car.a = 0;
    }
    


    if (keys['a'] && car.v > 0) {
        car.rad -= steering * deltaTime;
    } else if (keys['d'] && car.v > 0) {
        car.rad += steering * deltaTime;
    } else if (keys['a'] && car.v < 0) {
        car.rad += steering * deltaTime;
    } else if (keys['d'] && car.v < 0) {
        car.rad -= steering * deltaTime;
    }

    car.v += car.a * deltaTime;
    car.v = Math.max(Math.min(car.v, max_speed), max_reverse);

    car.x += Math.sin(car.rad) * car.v * deltaTime;
    car.y -= Math.cos(car.rad) * car.v * deltaTime;
    

    car.draw();

    
    requestAnimationFrame(update);
}

requestAnimationFrame(update);