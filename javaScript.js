const main = document.querySelector("main");
const div = document.createElement("div");
const button = document.querySelector("button");

// 
function squareBoxes(number) {
    for (let i = number; 0 < i; i--) {
        let divClone = div.cloneNode(true);
        main.appendChild(divClone);
        divClone.style.cssText = `
            display: flex;
            padding: 20px;
        `;
        divClone.addEventListener('mouseover', () => {
        divClone.style.cssText = `
            display: flex;
            padding: 20px;
            background-color: ${getRandomColor()};
            transition: background-color 0.8s linear;
        `})
    }
    const nodeList = document.querySelectorAll('div');
    const arrBoxes = Array.from(nodeList);
    for (let i = (arrBoxes.length * arrBoxes.length); i > arrBoxes.length; i--) {
        let divClone = div.cloneNode(true);
        main.appendChild(divClone);
        divClone.style.cssText = `
            display: flex;
            padding: 20px;
        `;
        divClone.addEventListener('mouseover', () => {
        divClone.style.cssText = `
            display: flex;
            padding: 20px;
            background-color: ${getRandomColor()};
            transition: background-color 0.8s linear;
        `})
    }
        
}

squareBoxes(10);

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
    flex-wrap: wrap;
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
    main.replaceChildren();
    squareBoxes(boxes);
})