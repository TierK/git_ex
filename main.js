var elBall = document.querySelector('.ball');
var width = elBall.getBoundingClientRect().width;
var height = elBall.getBoundingClientRect().height;

function onBallClick(){

    width += 50;
    height += 50;

    if(width >=400 || height >= 400){
        width = 100;
        height = 100;
    }

    elBall.style.width = width + 'px';
    elBall.style.height = height + 'px';


    elBall.innerHTML = `${width} x ${height}px`
}   