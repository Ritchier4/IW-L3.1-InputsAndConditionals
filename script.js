// Do Now: Find the IDs - open the Dev Tool's console
const textBox = document.querySelector("#user-input");
const outputBox = document.querySelector("#quiz-outputs");
const statusBox = document.querySelector("#status");
const winBox = document.querySelector("#winBox");

console.log(textBox, outputBox, statusBox);

let score = 0;

const checkAnswer = () => {
  // Retrieve inputted value
  const currentAnswer = textBox.value
  console.log(currentAnswer);
  // Match against boroughs; Add text to output and increment score
  if(currentAnswer === "Manhattan" || currentAnswer === "manhattan"){
    outputBox.innerHTML += `<h3>Manhattan</h3><p>Commuter Central! Only 22% of its residents own a car!</p>`;
    score += 1;
    console.log(score);
  }
  else if (currentAnswer === "Brooklyn" || currentAnswer === "brooklyn"){
    outputBox.innerHTML += `<h3>Brooklyn</h3><p>The most populous Borough, with nearly 3 million residents!</p>`;
    score += 1;
    console.log(score);
  }
  else if (currentAnswer === "Bronx" || currentAnswer === "The Bronx" || currentAnswer === "the bronx" || currentAnswer === "the Bronx"){
    outputBox.innerHTML += `<h3>The Bronx</h3><p>Home of the Yankees and the birthplace of salsa dancing.</p>`;
    score += 1;
    console.log(score);
  }
  else if (currentAnswer === "Queens" || currentAnswer === "queens" || currentAnswer === "The best borough"){
    outputBox.innerHTML += `<h3>Queens</h3><p>The largest Borough, at 109 square miles.</p>`;
    score += 1;
    console.log(score);
  }
  else if (currentAnswer === "Staten Island" || currentAnswer === "staten island" || currentAnswer === "Staten island" || currentAnswer === "staten Island" || currentAnswer === "staten" || currentAnswer === "Staten"){
    outputBox.innerHTML += `<h3>Staten Island</h3><p>The roomiest Borough, with the fewest people per square mile.</p>`;
    score += 1;
    console.log(score);
  }
  else if (currentAnswer === "The Marph"){
    outputBox.innerHTML += `<h3>The Marph</h3><p>The most mysterious and exclusive borough. Third choice theory?</p>`;
    score += 1;
    console.log(score);
  }
  else{
    statusBox.innerHTML = `Sorry! ${currentAnswer} is not an NYC borough.`
    score -= 1;
    console.log(score);
  }
  
  //check if score = 5! (winner)

  // Reset the textBox
  textBox.value = "";
};

const checkScore = () => {
  if (score === 5) {
    winBox.innerHTML = `<div>Congrats! You've found all of the 5 boroughs!</div>`
  }
}

textBox.addEventListener("change", checkAnswer);

textBox.addEventListener("change", checkScore);

// Manhattan - `<h3>Manhattan</h3><p>Commuter Central! Only 22% of its residents own a car!</p>`
// Brooklyn - `<h3>Brooklyn</h3><p>The most populous Borough, with nearly 3 million residents!</p>`
// Bronx - `<h3>The Bronx</h3><p>Home of the Yankees and the birthplace of salsa dancing.</p>`
// Queens - `<h3>Queens</h3><p>The largest Borough, at 109 square miles.</p>`
// Staten Island - `<h3>Staten Island</h3><p>The roomiest Borough, with the fewest people per square mile.</p>`
