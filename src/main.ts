const DECREMENT_BUTTON_ID = "dec";
const RESET_BUTTON_ID = "reset";
const COUNTER_DISPLAY_ID = "counter";
const PAGE_TITLE = "CMPM 121 Project";
let counter = 0;

function createHeading(): HTMLElement {
  const h1 = document.createElement("h1");
  h1.textContent = PAGE_TITLE;
  return h1;
}

function createCounterDisplay(): HTMLElement {
  const p = document.createElement("p");
  p.textContent = "Counter: ";
  const span = document.createElement("span");
  span.id = COUNTER_DISPLAY_ID;
  span.textContent = "0";
  p.appendChild(span);
  return p;
}

function createButton(id: string, label: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.id = id;
  button.textContent = label;
  return button;
}

function createUI(): void {
  document.body.append(
    createHeading(),
    createCounterDisplay(),
    createButton("increment", "Click Me!"),
    createButton(DECREMENT_BUTTON_ID, "Decrement"),
    createButton(RESET_BUTTON_ID, "Reset"),
  );
}

function updateUI(): void {
  const counterDisplay = document.getElementById(COUNTER_DISPLAY_ID)!;
  counterDisplay.textContent = counter.toString();
  document.title = `Clicked ${counter}`;
  document.body.style.backgroundColor = counter % 2 === 0
    ? "lightblue"
    : "pink";
}

function bindEvents(): void {
  const incrementButton = document.getElementById("increment")!;
  const decrementButton = document.getElementById(DECREMENT_BUTTON_ID)!;
  const resetButton = document.getElementById(RESET_BUTTON_ID)!;

  incrementButton.addEventListener("click", () => {
    counter++;
    updateUI();
  });

  decrementButton.addEventListener("click", () => {
    counter--;
    updateUI();
  });

  resetButton.addEventListener("click", () => {
    counter = 0;
    updateUI();
  });
}

function setup(): void {
  createUI();
  updateUI(); // Initialize UI state
  bindEvents();
}

function start(): void {
  setup();
}

// Entry point
start();
