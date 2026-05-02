// Get DOM elements

const input = document.getElementById("textInput");
const button = document.getElementById("reverseBtn");
const result = document.getElementById("result");

// Hide button initially
button.style.display = "none";

// Function to reverse a string

function reverseString(str) {
  return str.split("").reverse().join("");
}

// Listen to input changes (real-time updates)
input.addEventListener("input", () => {
  const value = input.value;

  if (value.length > 3) {
    // Show reversed string if length > 3
    result.textContent = reverseString(value);

    // Show button
    button.style.display = "inline-block";
  } else {
    // Show hyphen if length <= 3
    result.textContent = "-";

    // Hide button
    button.style.display = "none";
  }
});

// Optional: keep button behavior consistent
button.addEventListener("click", () => {
  if (input.value.length > 3) {
    result.textContent = reverseString(input.value);
  }
});