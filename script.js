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