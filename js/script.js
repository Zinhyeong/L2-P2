
const start =  document.getElementById('menu_start');
const highscore =  document.getElementById('menu_highscore');
const quit =  document.getElementById('menu_quit');


start.addEventListener('mouseenter', () => {
    start.src = "/assets/menu_img/start_inverted_button.png";
});

start.addEventListener('mouseleave', () => {
    start.src = "/assets/menu_img/start_button.png";
});


highscore.addEventListener('mouseenter', () => {
    highscore.src = "assets/menu_img/highscore_inverted_button.png";
});

highscore.addEventListener('mouseleave', () => {
    highscore.src = "assets/menu_img/highscore_button.png";
});

quit.addEventListener('mouseenter', () => {
    quit.src = "assets/menu_img/quit_inverted_button.png";
});

quit.addEventListener('mouseleave', () => {
    quit.src = "assets/menu_img/quit_button.png";
});


highscore.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.href = "/game/highscore.html";
});

quit.addEventListener('click', (event) => {
    event.preventDefault();
    
    if (confirm("Are you sure you want to quit?")) {
        window.location.href = "/game/quit.html";
    }
});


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

        box.style.transform = `translate(${x}px, ${y}px) rotate(${this.rad}rad)`;
    }
};
car.draw();

const pixels_per_kmh = 5;
const max_speed = 360;
const max_reverse = -30;
const acceleration = 250;
const braking_reverse = 300;
let engine_braking = 100;

const steering = 2.3;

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
    } else if (car.v > 0) {
        car.a = -engine_braking;
    } else if (car.v < 0) {
        car.a = +engine_braking;
    } else {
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

    car.x += Math.sin(car.rad) * car.v * deltaTime;
    car.y -= Math.cos(car.rad) * car.v * deltaTime;

    car.draw();


    console.log(deltaTime);
    
    requestAnimationFrame(update);
}

requestAnimationFrame(update);