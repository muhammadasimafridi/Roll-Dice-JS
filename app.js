function dice (number) {
    number = Math.floor(Math.random() * 6) + 1;
    document.querySelector("h1").textContent = number;
    console.log(number)
}