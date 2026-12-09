import {getRandomInt, getRandomColor, maxDiameter} from './util.js'
window.onBallClick = onBallClick;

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