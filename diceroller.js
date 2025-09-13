// Dice Roller Program

function rollDice() {
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const countLabel = document.getElementById("countLabel");

    const values = [];
    const images = [];

    for (let i = 0; i < numOfDice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="dice_images/${value}.png" alt="Dice ${value}">`);
    }

    // Show results in text
    diceResult.textContent = `You rolled: ${values.join(', ')}`;

    // Show dice images
    diceImages.innerHTML = images.join('');

}
