import {getRandomInt, getRandomColor, maxDiameter} from './util.js'
window.onBallClick = onBallClick;
window.swapFirstSec = swapFirstSec;
window.onReduceBalls = onReduceBalls;
window.onChangeBackground = onChangeBackground;
window.onReset = onReset;
window.onStartAutoPlay = onStartAutoPlay;
window.onStopAutoPlay = onStopAutoPlay;
window.onUndo = onUndo;
window.onRedo = onRedo;
let timerInterval = null;
let secondsElapsed = 0;

let gameHistory = [];
let currIdx = -1;
let moveCount = 0;
saveState();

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

    saveState();
    moveCount ++;
    updateMovesTitle();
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

    saveState();
    moveCount ++;
    updateMovesTitle();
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

    saveState();
    moveCount ++;
    updateMovesTitle();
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

    saveState();
    moveCount ++;
    updateMovesTitle();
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
    currIdx = -1;
    saveState(true);
    moveCount = 0;
    updateMovesTitle();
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


function getGameState() {
    const elBall1 = document.querySelector('.ball1');
    const elBall2 = document.querySelector('.ball2');

    return {
        bodyBg: document.body.style.backgroundColor,
        ball1: {
            width: elBall1.style.width,
            height: elBall1.style.height,
            bgColor: elBall1.style.backgroundColor,
            text: elBall1.innerText
        },
        ball2: {
            width: elBall2.style.width,
            height: elBall2.style.height,
            bgColor: elBall2.style.backgroundColor,
            text: elBall2.innerText
        }
    };
}

function applyGameState(state) {
    const elBall1 = document.querySelector('.ball1');
    const elBall2 = document.querySelector('.ball2');

    document.body.style.backgroundColor = state.bodyBg;

    elBall1.style.width = state.ball1.width;
    elBall1.style.height = state.ball1.height;
    elBall1.style.backgroundColor = state.ball1.bgColor;
    elBall1.innerText = state.ball1.text;

    elBall2.style.width = state.ball2.width;
    elBall2.style.height = state.ball2.height;
    elBall2.style.backgroundColor = state.ball2.bgColor;
    elBall2.innerText = state.ball2.text;
}

function updateUndoRedoBtns() {
    const elBtnUndo = document.querySelector('.btn-undo');
    const elBtnRedo = document.querySelector('.btn-redo');

    // Disable Undo at the initial state, disable Redo at the latest state
    elBtnUndo.disabled = currIdx <= 0;
    elBtnRedo.disabled = currIdx >= gameHistory.length - 1;
}

function saveState(isReset = false) {
    if (currIdx < gameHistory.length - 1) {
        gameHistory = gameHistory.slice(0, currIdx + 1);
    }
    gameHistory.push(getGameState());
    currIdx++;
    updateUndoRedoBtns();

    if (currIdx > 0) {
        if (isReset) {
            moveCount = 0;
            resetTimer();
        } else {
            moveCount++;
            startTimer();
        }
        updateMovesTitle();
    }
}

function onUndo() {
    if (currIdx <= 0) return;
    currIdx--;
    applyGameState(gameHistory[currIdx]);
    updateUndoRedoBtns();
    moveCount--;
    updateMovesTitle();
}

function onRedo() {
    if (currIdx >= gameHistory.length - 1) return;
    currIdx++;
    applyGameState(gameHistory[currIdx]);
    updateUndoRedoBtns();
    moveCount++;
    updateMovesTitle();
}


function updateMovesTitle() {
    const titleText = `The Ball Game (Moves: ${moveCount})`;
    document.title = titleText;
}


function startTimer() {
    // Prevent multiple intervals from running simultaneously
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        secondsElapsed++;
        renderTimer();
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    secondsElapsed = 0;
    renderTimer();
}

function renderTimer() {
    // Format elapsed time as MM:SS
    const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
    const secs = String(secondsElapsed % 60).padStart(2, '0');
    document.querySelector('.timer').innerText = `${mins}:${secs}`;
}