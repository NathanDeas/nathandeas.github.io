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

        var delay = Math.random() * 5;
        var duration = Math.floor(Math.random() * (20 - 8 + 1)) + 8;
        // animation: falling-down 5s ease-in-out infinite;
        newBlock.style.animation = `falling-down ${duration}s ease-in-out  ${delay}s Infinite`;
    }
});
