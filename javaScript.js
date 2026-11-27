const main = document.querySelector("main");
const div = document.createElement("div");

for (let i = 256; 0 < i; i--) {
    let divClone = div.cloneNode(true);
    main.appendChild(divClone);
    divClone.style.cssText = `
        display: flex;
        padding: 20px;
    `;
    divClone.addEventListener('mouseover', (event) => {
    divClone.style.cssText = `
        display: flex;
        padding: 20px;
        background-color: black;
    `})
}

main.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 20px;
`;

