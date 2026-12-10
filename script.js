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
const car = document.getElementById('box');

const box = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    a: 0,
    v: 0,
    rad: 1.5,

    draw: function() {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;

        car.style.transform =
            `translate(-50%, -50%) rotate(${this.rad}rad)`;

        world.style.transform =
            `translate(${cx}px, ${cy}px) translate(${-this.x}px, ${-this.y}px)`;
    }
};
box.draw();


const max_speed = 900;
const max_reverse = -300;
const acceleration = 300;
const braking_reverse = 700;
let engine_braking = 300;
const steering = 1.5;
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
        box.a = acceleration;
    } else if (keys['s']) {
        box.a = -braking_reverse;
    } else if (box.v > 1 || box.v < -1) {
    box.a = -Math.sign(box.v) * engine_braking;
    } else if (box.v < 1 && box.v > -1) {
        box.v = 0;
        box.a = 0;
    }
    


    if (keys['a'] && box.v > 0) {
        box.rad -= steering * deltaTime;
    } else if (keys['d'] && box.v > 0) {
        box.rad += steering * deltaTime;
    } else if (keys['a'] && box.v < 0) {
        box.rad += steering * deltaTime;
    } else if (keys['d'] && box.v < 0) {
        box.rad -= steering * deltaTime;
    }

    box.v += box.a * deltaTime;
    box.v = Math.max(Math.min(box.v, max_speed), max_reverse);

    box.x += Math.sin(box.rad) * box.v * deltaTime;
    box.y -= Math.cos(box.rad) * box.v * deltaTime;
    

    box.draw();

    
    requestAnimationFrame(update);
}

requestAnimationFrame(update);