import {getRandomInt, getRandomColor, maxDiameter} from './util.js'
window.onBallClick = onBallClick;
window.swapFirstSec = swapFirstSec;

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