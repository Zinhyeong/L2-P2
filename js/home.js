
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