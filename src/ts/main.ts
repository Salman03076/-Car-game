console.log("Setup Ready!");

import { animate, linear } from "animejs";

const bg1: any = document.querySelector("#Bg1") as HTMLImageElement;
const bg2: any = document.querySelector("#Bg2") as HTMLImageElement;
const bg3: any = document.querySelector("#Bg3") as HTMLImageElement;
const car = document.querySelector("#usercar") as HTMLImageElement;
const endgame = document.querySelector("#endgame") as HTMLDivElement;
const enemy = document.querySelector("#Enemycar1") as HTMLImageElement;
const PLAY = document.querySelector("#PLAY") as HTMLButtonElement;


const carasset: string[] = [
    "assets/14.png",
    "assets/13.png",
    "assets/16.png",
    "assets/15.png",
    "assets/17.png",

]

const enemyposition: string[] = [];


for (let carnum = 0; carnum <= carasset.length; carnum++) {
    let carlink = carasset[carnum];
    enemy.src = carlink as string;
}








// background animation 
const background1 = animate(bg1, {
    top: 0,
    duration: 5000,
    ease: linear(0, '1 25%'),
    loop: true,
    onComplete: () => {
        bg1.style.top = "-1600px"
    }
});


const background2 = animate(bg2, {
    top: 0,
    duration: 5000,
    ease: linear(0, '1 25%'),
    loop: true,
    onComplete: () => {
        bg2.style.top = "-1600px"
    }
});


const background3 = animate(bg3, {
    top: 0,
    duration: 5000,
    ease: linear(0, '1 25%'),
    loop: true,
    onComplete: () => {
        bg3.style.top = "-1600px";
    }
});


const Enemycar1 = animate(enemy, {
    bottom: -642,
    duration: 4000,
    ease: linear(0, '1 25%'),
    loop: true,
    onComplete: () => {
        bg1.style.bottom = "100px"
    }
});


// stop background
let isGameStopped = false;

//stop background
function stopbackgroun() {
    background1.pause()
    background2.pause()
    background3.pause()
    isGameStopped = true;
}



// enemy car touch use car it work some task
function hitcarsomething() {
    stopbackgroun();
    console.info("OVERE GAME");
    endgame.style.display = "block";
    endgame.style.display = "flex";
    PLAY.style.display = "block";
}

//reset GAme
function resetgame() {
    background1.play()
    background2.play()
    background3.play()
    endgame.style.display = "none";
    PLAY.style.display = "none";
    car.style.left = "201px";
    car.style.bottom = " -728px";
    enemy.style.bottom = "600px";
    isGameStopped = false;
}

PLAY.addEventListener("click", () => {
    resetgame();
})


// All keyboard Envent
document.addEventListener("keydown", function (event) {


    if (isGameStopped === true) {
        if (event.code === "Enter") {
            resetgame();
            setInterval(() => {
                Enemycar1.play()
            }, 2000);

            console.log("Enter");
        }

    }


    // control Arrowleft
    if (event.key === "ArrowLeft") {
        let carValue = getComputedStyle(car).left;
        const currentvalue = Number(carValue.substring(0, carValue.length - 2));
        let finalValue: Number = currentvalue - 5;
        car.style.left = `${finalValue}px`;
        console.log("Move Right", currentvalue);
        if (finalValue === 86) {
            car.style.left = `${currentvalue}px`;
            hitcarsomething();
            console.log(finalValue);
        }
    }



    // control ArrowRight
    if (event.key === "ArrowRight") {
        let carValue = getComputedStyle(car).left;
        const currentvalue = Number(carValue.substring(0, carValue.length - 2));
        let finalValue = currentvalue + 5;
        car.style.left = `${finalValue}px`;
        console.log("Move left", currentvalue);
        if (finalValue == 396) {
            car.style.left = `${currentvalue}px`;
            hitcarsomething();
            stopbackgroun();
            console.log(finalValue);

        }
    }


    // control ArrowUp
    if (event.key === "ArrowUp") {
        let carValue = getComputedStyle(car).bottom;
        const currentvalue = Number(carValue.substring(0, carValue.length - 2));
        let finalValue = currentvalue + 5;
        car.style.bottom = `${finalValue}px`;
        console.log("Speed Up", currentvalue);
    }


    // control ArrowDown
    if (event.key === "ArrowDown") {
        let carValue = getComputedStyle(car).bottom;
        const currentvalue = Number(carValue.substring(0, carValue.length - 2));
        let finalValue = currentvalue - 5;
        car.style.bottom = `${finalValue}px`;
        console.log("Slow Down", currentvalue);
    }


})






// usercar touct enemy car it wil do some tacks
function checkCollision() {

    const c = car.getBoundingClientRect();
    const e = enemy.getBoundingClientRect();

    if (
        c.left < e.right &&
        c.right > e.left &&
        c.top < e.bottom &&
        c.bottom > e.top
    ) {
        stopbackgroun()
        hitcarsomething()
        Enemycar1.pause()

    };
};

setInterval(() => {
    checkCollision()
}, 50);