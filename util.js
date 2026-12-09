export function getRandomInt(){
    return Math.floor(Math.random() * (60 - 20 + 1)) + 20;
}

export function getRandomColor(){
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}