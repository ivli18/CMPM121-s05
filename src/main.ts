let count = 0;

const COUNTER_DISPLAY_ID = "counter";
const INCREMENT_BUTTON_ID = "increment";
const TITLE = "CMPM 121 Project";

function setup() {
  // Create the HTML for the counter
  document.body.innerHTML = `
    <h1>${TITLE}</h1>
    <p>Counter: <span id="${COUNTER_DISPLAY_ID}">0</span></p>
    <button id="${INCREMENT_BUTTON_ID}">Click Me!</button>
    <button id="dec">Decrement</button>
    <button id="reset">Reset</button>
  `;

  // Get the button elements from the document
  const incrementButton = document.getElementById(INCREMENT_BUTTON_ID);
  const decrementButton = document.getElementById("dec");
  const resetButton = document.getElementById("reset");
  const counterDisplay = document.getElementById(COUNTER_DISPLAY_ID)!;

  // Check if any element is missing, then exit the function
  if (!incrementButton || !decrementButton || !resetButton || !counterDisplay) {
    return;
  }

  // Update the UI (counter display, title, background)
  function updateUI() {
    counterDisplay.innerHTML = `${count}`;
    document.title = "Clicked " + count;
    document.body.style.backgroundColor = count % 2 ? "pink" : "lightblue";
  }

  // Add click event to the increment button
  incrementButton.addEventListener("click", () => {
    count++;
    updateUI();
  });

  // Add click event to the decrement button
  decrementButton.addEventListener("click", () => {
    count--;
    updateUI();
  });

  // Add click event to the reset button
  resetButton.addEventListener("click", () => {
    count = 0;
    updateUI();
  });
}

function start() {
  // Call setup to initialize the UI
  setup();
}
// Start the counter app
start();
