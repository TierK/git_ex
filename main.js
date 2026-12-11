import {getRandomInt, getRandomColor, maxDiameter} from './util.js'
window.onBallClick = onBallClick;
window.swapFirstSec = swapFirstSec;
window.onReduceBalls = onReduceBalls;
window.onChangeBackground = onChangeBackground;
window.onReset = onReset;
window.onStartAutoPlay = onStartAutoPlay;
window.onStopAutoPlay = onStopAutoPlay;

function onBallClick(elBall){

    var width = parseInt(elBall.getBoundingClientRect().width);
    var height = parseInt(elBall.getBoundingClientRect().height);
    
    var increment = parseInt(getRandomInt());

    width += increment;
    height += increment;

    if(width >= maxDiameter()){
        width = 100;
        height = 100;
    }

    elBall.style.width = width + 'px';
    elBall.style.height = height + 'px';


    elBall.innerHTML = `${width} x ${height}px`;
    elBall.style.backgroundColor = getRandomColor();
}


function swapFirstSec() {
    const elBall1 = document.querySelector('.ball1');
    const elBall2 = document.querySelector('.ball2');

    // Read current target values (inline first, fallback to computed CSS)
    const ball1Bg = elBall1.style.backgroundColor || getComputedStyle(elBall1).backgroundColor;
    const ball1Width = elBall1.style.width || getComputedStyle(elBall1).width;
    const ball1Height = elBall1.style.height || getComputedStyle(elBall1).height;
    const ball1Text = elBall1.innerText;

    const ball2Bg = elBall2.style.backgroundColor || getComputedStyle(elBall2).backgroundColor;
    const ball2Width = elBall2.style.width || getComputedStyle(elBall2).width;
    const ball2Height = elBall2.style.height || getComputedStyle(elBall2).height;
    const ball2Text = elBall2.innerText;

    elBall1.style.backgroundColor = ball2Bg;
    elBall1.style.width = ball2Width;
    elBall1.style.height = ball2Height;
    elBall1.innerText = ball2Text;

    elBall2.style.backgroundColor = ball1Bg;
    elBall2.style.width = ball1Width;
    elBall2.style.height = ball1Height;
    elBall2.innerText = ball1Text;
}

function onReduceBalls() {
    const balls = [
        document.querySelector('.ball1'),
        document.querySelector('.ball2')
    ];

    balls.forEach(elBall => {
        const decrement = getRandomInt(20, 60);
        const currentSize = parseInt(elBall.style.width) || parseInt(getComputedStyle(elBall).width);
        const newSize = Math.max(100, currentSize - decrement);
        elBall.style.width = newSize + 'px';
        elBall.style.height = newSize + 'px';
        // Format inner text for better visual appearance
        newSize == 100 ? elBall.innerText = '100px' : elBall.innerText = `${newSize} x ${newSize}px`;
    });
}

function onChangeBackground() {
    const balls = Array.from(document.querySelectorAll('.ball'));
    // Get actual rendered colors of all balls (always in rgb format)
    const ballColors = balls.map(ball => getComputedStyle(ball).backgroundColor);

    let appliedColor;
    do {
        document.body.style.backgroundColor = getRandomColor();
        appliedColor = document.body.style.backgroundColor;
    } while (ballColors.includes(appliedColor));
}

function onReset() {
    document.body.removeAttribute('style');

    const balls = [
        document.querySelector('.ball1'),
        document.querySelector('.ball2')
    ];

    balls.forEach(elBall => {
        elBall.removeAttribute('style');
        elBall.innerText = '100';
    });
}

let hoverTimeout = null;
let autoInterval = null;

function onStartAutoPlay() {
    onStopAutoPlay();

    // Wait 2 seconds of continuous hover before starting the interval
    hoverTimeout = setTimeout(() => {
        let cycleCount = 0;
        const elBall1 = document.querySelector('.ball1');
        const elBall2 = document.querySelector('.ball2');

        autoInterval = setInterval(() => {
            // Trigger click handlers of the first four balls
            onBallClick(elBall1);
            onBallClick(elBall2);
            swapFirstSec();
            onReduceBalls();

            cycleCount++;
            // Stop automatically after 10 cycles
            if (cycleCount >= 10) {
                onStopAutoPlay();
            }
        }, 2000);
    }, 2000);
}

function onStopAutoPlay() {
    clearTimeout(hoverTimeout);
    clearInterval(autoInterval);
    hoverTimeout = null;
    autoInterval = null;
}