console.log("Setup Ready!");

import { animate, linear } from "animejs";

const bg1: any = document.querySelector("#Bg1") as HTMLImageElement;
const bg2: any = document.querySelector("#Bg2") as HTMLImageElement;
const bg3: any = document.querySelector("#Bg3") as HTMLImageElement;
const car = document.querySelector("#usercar") as HTMLImageElement;
const endgame = document.querySelector("#endgame") as HTMLDivElement;
const bodyofgame = document.querySelector("#BodyofGame") as HTMLDivElement;
// const enemy = document.querySelector("#Enemycar1") as HTMLImageElement;
const PLAY = document.querySelector("#PLAY") as HTMLButtonElement;

//create enemy car
const enemy = document.createElement("img");
enemy.id = "Enemycar1";

bodyofgame.appendChild(enemy)

const carasset: string[] = [
    "assets/14.png",
    "assets/13.png",
    "assets/16.png",
    "assets/15.png",
    "assets/17.png",

]

const enemyposition: string[] = [
    "125px",
    "193px",
    "276px",
    "350px"
];

// const enemyposition2: object = {
//     lane1: { top: 125, left: 10 },
//     lane2: 193,
//     lane3: 276,
//     lane4: 350
// };


// for (let carnum = 0; carnum < carasset.length; carnum++) {
//     let carlink = carasset?.[carnum];
//     car?.[carlink];
//     // enemy.src = carlink as string;
// }


//


const resetEnemyCarPosition = () => {

    enemy.style.top = "-2760px";
    const randomposition = Math.floor(Math.random() * enemyposition.length);
    const randomValue = enemyposition[randomposition];
    enemy.style.left = randomValue as string;
    console.log(randomValue)
    Enemycar1?.cancel();


    const randomcarasset = Math.floor(Math.random() * carasset.length);
    const currentasset = carasset[randomcarasset];
    enemy.src = currentasset as string;
    console.log(currentasset);
    Enemycar1?.cancel();
};

resetEnemyCarPosition();



// background animation 
const background1 = animate(bg1, {
    top: 0,
    duration: 5000,
    ease: linear(0, '1 25%'),
    loop: true,
    onComplete: () => {
        bg1.style.top = "-1610px"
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
        bg3.style.top = "-800px";
    }
});


let Enemycar1;

const startEnemyCarAniamtion = () => {
    return animate(enemy, {
        top: -1650,
        duration: 5500,
        ease: linear(0, '1 25%'),
        onComplete: () => {
            resetEnemyCarPosition();
            Enemycar1 = startEnemyCarAniamtion();
        }
    });
};


Enemycar1 = startEnemyCarAniamtion();



// stop background
let isGameStopped = true;

//stop background
function stopbackgroun() {
    background1.pause();
    background2.pause();
    background3.pause();
    Enemycar1.pause();
    isGameStopped = false;
}



// enemy car touch use car it work some task
function hitcarsomething() {
    stopbackgroun();
    //resetEnemyCarPosition();
    console.info("OVERE GAME");
    endgame.style.display = "block";
    endgame.style.display = "flex";
    PLAY.style.display = "block";
}

//reset GAme
function resetgame() {
    resetEnemyCarPosition();
    Enemycar1.cancel();
    endgame.style.display = "none";
    PLAY.style.display = "none";
    car.style.left = "201px";
    car.style.bottom = "1720px";
    enemy.style.top = "-2760px";
    isGameStopped = true;
    background1.play();
    background2.play();
    background3.play();
    Enemycar1.play();
}


PLAY.addEventListener("click", () => {
    resetgame();
    hitcarsomething();
})

// All keyboard Envent
document.addEventListener("keydown", function (event) {

    // let isGameStopped = true;
    if (!isGameStopped.valueOf === false) {
        if (event.code === "Enter") {
            resetgame();
            hitcarsomething();
            console.log("Enter");
        }

    }


    if (isGameStopped === true) {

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
                event.preventDefault();

                isGameStopped = false;


            };
        };



        setInterval(() => {
            checkCollision()
        }, 10);
    }
})

