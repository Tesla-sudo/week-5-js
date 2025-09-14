// ---------------------------------------------
// 🎯 Part 1: JavaScript Basics (Variables & Conditionals)
// ---------------------------------------------
let greeting = "Hello";
let userLoggedIn = false;

function greetUser(name) {
  if (name) {
    userLoggedIn = true;
    console.log(`${greeting}, ${name}!`);
  } else {
    console.log("No name entered.");
  }
}

// Event: Greeting user based on input
document.getElementById('greetBtn').addEventListener('click', () => {
  const username = document.getElementById('username').value;
  greetUser(username);
});

// ---------------------------------------------
// ❤️ Part 2: Functions (Reusability)
// ---------------------------------------------

// Function 1: Format name
function formatName(name) {
  return name.trim().charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

// Function 2: Calculate total with tax
function calculateTotal(price, taxRate = 0.1) {
  return price + price * taxRate;
}

// Test the functions in console
console.log("Formatted Name:", formatName("aLIce"));
console.log("Total with tax:", calculateTotal(50));

// ---------------------------------------------
// 🔁 Part 3: Loops
// ---------------------------------------------

// Loop 1: Countdown from 5
function startCountdown() {
  let output = "";
  for (let i = 5; i >= 1; i--) {
    output += i + "... ";
  }
  output += "Go!";
  document.getElementById("countdownOutput").textContent = output;
}

document.getElementById("countdownBtn").addEventListener("click", startCountdown);

// Loop 2: Print array of items
const colors = ["Red", "Green", "Blue"];
console.log("Available Colors:");
colors.forEach((color, index) => {
  console.log(`${index + 1}: ${color}`);
});

// ---------------------------------------------
// 🌐 Part 4: DOM Manipulation
// ---------------------------------------------

// DOM Interaction 1: Greet button (already done above)

// DOM Interaction 2: Toggle visibility
document.getElementById("toggleBtn").addEventListener("click", () => {
  const message = document.getElementById("secretMessage");
  message.classList.toggle("hidden");
});

// DOM Interaction 3: Dynamic text content (done in countdown)


