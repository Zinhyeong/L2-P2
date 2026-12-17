const menuBackground = document.getElementById('menu_background');
const startScreen = document.getElementById('start_screen');
const trackMenuScreen = document.getElementById('track_menu_screen');
const carMenuScreen = document.getElementById('car_menu_screen');
const highscoreScreen = document.getElementById('highscore_screen');
const game = document.getElementById('game');

const backButton = document.getElementById('backbutton');
const menuStart = document.getElementById('menu_start');
const menuHighscore = document.getElementById('menu_highscore');
const selectTrackButton = document.getElementById('select_track_button');
const selectCarButton = document.getElementById('select_car_button');

menuStart.addEventListener('click', () => {
    startScreen.hidden = true;
    menuBackground.style.filter = "brightness(15%)";

    trackMenuScreen.hidden = false;
    backButton.hidden = false;
});

selectTrackButton.addEventListener('click', () => {
    trackMenuScreen.hidden = true;

    carMenuScreen.hidden = false;
});

selectCarButton.addEventListener('click', () => {
    carMenuScreen.hidden = true;
    menuBackground.hidden = true;

    game.hidden = false;
    startlight();
});

menuHighscore.addEventListener('click', () => {
    startScreen.hidden = true;
    menuBackground.style.filter = "brightness(100%)";

    highscoreScreen.hidden = false;
    backButton.hidden = false;
});

backButton.addEventListener('click', () => {
    if (!trackMenuScreen.hidden) {
        backButton.hidden = true;
        trackMenuScreen.hidden = true;
        startScreen.hidden = false;
        menuBackground.style.filter = "brightness(100%)";
    } else if (!carMenuScreen.hidden) {
        trackMenuScreen.hidden = false;
        carMenuScreen.hidden = true;
    } else if (!highscoreScreen.hidden) {
        highscoreScreen.hidden = true;
        startScreen.hidden = false;
        backButton.hidden = true;
    }
});

const map = document.getElementById('bahrain_game');
const world = document.getElementById('world');
const car = document.getElementById('box');
const maskBahrain = document.getElementById('bahrain_mask');
let maskBahrainData = null;

function buildMask() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = maskBahrain.naturalWidth;
    canvas.height = maskBahrain.naturalHeight;

    ctx.drawImage(maskBahrain, 0, 0);
    maskBahrainData = ctx.getImageData(0, 0, canvas.width, canvas.height);
}

if (maskBahrain.complete) buildMask();
else maskBahrain.addEventListener('load', buildMask);

function onBahrainMask(x, y) {
    if (!maskBahrainData || !map.offsetWidth) return true;

    const px = Math.floor(x * maskBahrainData.width / map.offsetWidth);
    const py = Math.floor(y * maskBahrainData.height / map.offsetHeight);

    if (px < 0 || py < 0 || px >= maskBahrainData.width || py >= maskBahrainData.height) return false;
    
    return maskBahrainData.data[(py * maskBahrainData.width + px) * 4 + 3] > 120;
}

const box = {
    x: 2000,
    y: 1850,
    a: 0,
    v: 0,
    rad: 4.75,

    draw: function() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        const mapw = map.offsetWidth;
        const maph = map.offsetHeight;

        let camx = this.x;
        let camy = this.y;

        if (mapw && maph) {

            this.x = Math.min(Math.max(this.x, 0), mapw);
            this.y = Math.min(Math.max(this.y, 0), maph);

            camx = Math.min(Math.max(this.x, vw / 2), mapw - vw / 2);
            camy = Math.min(Math.max(this.y, vh / 2), maph - vh / 2);
        }

        const carScreenx = vw / 2 + (this.x - camx);
        const carScreeny = vh / 2 + (this.y - camy);

        car.style.transform =
            `translate(${carScreenx}px, ${carScreeny}px) rotate(${this.rad}rad)`;

        world.style.transform =
            `translate(${vw / 2}px, ${vh / 2}px) translate(${-camx}px, ${-camy}px)`;
    }
};
box.draw();

const red = document.getElementById('red');
const yellow = document.getElementById('yellow');
const green = document.getElementById('green');
let start = false;

function startlight() {
    start = false;
    box.v = 0;

    red.hidden = false;
    yellow.hidden = true;
    green.hidden = true;

    setTimeout(() => {
        red.hidden = true;
        yellow.hidden = false;
        
        setTimeout(() => {
            yellow.hidden = true;
            green.hidden = false;
            start = true;
        }, 2000);
    }, 3000);
}


const max_speed = 600;
const max_reverse = -115;
const acceleration = 220;
const braking_reverse = 550;
let engine_braking = 150;
let steering = 1;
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

    const input = start ? keys: {};

    if (input['w']) {
        box.a = acceleration;
        steering = 0.8;
    } else if (input['s']) {
        box.a = -braking_reverse;
        steering = 1;
    } else if (box.v > 1 || box.v < -1) {
        box.a = -Math.sign(box.v) * engine_braking;
        steering = 1.7;
    } else if (box.v < 1 && box.v > -1) {
        steering = 1;
        box.v = 0;
        box.a = 0;
    }
    


    if (input['a'] && box.v > 0) {
        box.rad -= steering * deltaTime;
    } else if (input['d'] && box.v > 0) {
        box.rad += steering * deltaTime;
    } else if (input['a'] && box.v < 0) {
        box.rad += steering * deltaTime;
    } else if (input['d'] && box.v < 0) {
        box.rad -= steering * deltaTime;
    }



    box.v += box.a * deltaTime;
    box.v = Math.max(Math.min(box.v, max_speed), max_reverse);

    const nextX = box.x + Math.sin(box.rad) * box.v * deltaTime;
    const nextY = box.y - Math.cos(box.rad) * box.v * deltaTime;

    let wall = false;

    if (onBahrainMask(nextX, box.y)) box.x = nextX; else wall = true;
    if (onBahrainMask(box.x, nextY)) box.y = nextY; else wall = true;
    if (wall) box.v *= 0.75;

    if (start && !green.hidden && box.v > 50) {
        green.hidden = true;
    }

    box.draw();

    requestAnimationFrame(update);
}

requestAnimationFrame(update);