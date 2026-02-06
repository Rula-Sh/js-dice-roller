function rollDice() {
  const diceNumberInput = document.getElementById("dice-number-input");
  const dicesNumbers = document.getElementById("dices-numbers");
  const total = document.getElementById("total");
  const dicesimages = document.getElementById("dices-images");
  let dicesNumbersArr = [];
  let totalDicesValue = 0;
  dicesimages.innerHTML = ``;

  if (diceNumberInput.value == "") {
    dicesNumbers.textContent = "Please input how many dices you want to roll";
  } else {
    for (let i = 1; i <= Number(diceNumberInput.value); i++) {
      let diceValue = Math.floor(Math.random() * 6 + 1);
      totalDicesValue += diceValue;
      dicesNumbersArr.push(diceValue);
      dicesNumbers.textContent = `Output: ${dicesNumbersArr}`;
      dicesNumbers.textContent = dicesNumbers.textContent.replaceAll(",", ", ");
      total.textContent = `Total: ${totalDicesValue}`;

      let img = document.createElement("img");
      img.src = `images/dice-numbers/dice (${diceValue}).png`;
      dicesimages.appendChild(img);
    }
  }
}
