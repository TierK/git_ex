export function getRandomInt(min = 20, max = 60) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

export function maxDiameter() {
    return Math.floor(Math.random() * (400 - 100 + 1)) + 100;
}

// export function classSwapTogle(element, class1, class2){
//     element.classList.contains(class1) ? element.classList.replace(class1, class2) : element.classList.replace(class2, class1) 
// }