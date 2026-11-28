const main = document.querySelector("main");
const div = document.createElement("div");
const button = document.querySelector("button");

// this function will clone the number of divs = side * side
function squareBoxes(number) {
    for (let i = number; 0 < i; i--) {
        let divClone = div.cloneNode(true);
        main.appendChild(divClone);
        divClone.style.cssText = `
            display: flex;
            flex: 1;
            min-width: 10px;
            min-height: 10px;
        `;
        divClone.addEventListener('mouseover', () => {
        divClone.style.cssText = `
            display: flex;
            flex: 1;
            min-width: 10px;
            min-height: 10px;
            background-color: ${getRandomColor()};
            transition: background-color 0.4s linear;
        `})
    }
    // the second part of function rapresent the multiplication
    const nodeList = document.querySelectorAll('div');
    const arrBoxes = Array.from(nodeList);
    for (let i = (arrBoxes.length * arrBoxes.length); i > arrBoxes.length; i--) {
        let divClone = div.cloneNode(true);
        main.appendChild(divClone);
        divClone.style.cssText = `
            display: flex;
            flex: 1;
            min-width: 10px;
            min-height: 10px;
        `;
        divClone.addEventListener('mouseover', () => {
        divClone.style.cssText = `
            display: flex;
            flex: 1;
            min-width: 10px;
            min-height: 10px;
            background-color: ${getRandomColor()};
            transition: background-color 0.4s linear;
        `})
    }
        
}

squareBoxes(16);

function getRandomColor() {
  let letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

main.style.cssText = `
    display: flex;
    align-items: stretch;
    flex-wrap: wrap;
    width: 700px;
    height: 700px;
    margin: auto;
    border: 1px solid black;
`;

button.style.cssText = `
    display: flex;
    padding: 10px;
    margin: 50px auto 50px auto;
    border-radius: 15px;
`;

button.addEventListener("click", () => {
    let boxes = +prompt('Insert the number of boxes', "");
    if (boxes > 100) {
        main.replaceChildren();
        squareBoxes(100);
        alert("WARNING: max boxes per side 100");
    } else if (boxes < 101) {
        main.replaceChildren();
        squareBoxes(boxes);
    }
})