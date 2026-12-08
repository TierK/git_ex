import {getRandomInt, getRandomColor} from './util.js'
window.onBallClick = onBallClick;

var elBall = document.querySelector('.ball');
var width = elBall.getBoundingClientRect().width;
var height = elBall.getBoundingClientRect().height;
var increment = getRandomInt();

function onBallClick(){

    width += increment;
    height += increment;

    if(width >=400 || height >= 400){
        width = 100;
        height = 100;
    }

    elBall.style.width = width + 'px';
    elBall.style.height = height + 'px';


    elBall.innerHTML = `${width} x ${height}px`;
    elBall.style.backgroundColor = getRandomColor();
}   