document.addEventListener("DOMContentLoaded", () => {
    const backgroundContainer = document.getElementById("background-container");

    for (let i = 0; i < 10; i++) {
        const newBlock = document.createElement("div");
        newBlock.classList.add("background-box");
        backgroundContainer.appendChild(newBlock);

        var square = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
        newBlock.style.width = `${square}vw`;
        newBlock.style.height = `${square}vw`;

        var where = Math.random() * 100;
        newBlock.style.left = `${where}vw`;

        var delay = Math.floor(Math.random() * (10 - -5 + 1)) + -5;
        var duration = Math.floor(Math.random() * (25 - 15 + 1)) + 15;
        newBlock.style.animation = `falling-down ${duration}s linear  ${delay}s infinite`;
    }
});
