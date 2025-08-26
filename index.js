let userInput = document.getElementById("message-input");

// An event listener that listen to the "Enter" Key
userInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getMessage();
  }
});

function getMessage() {
  document.getElementById("message-output").textContent = userInput.value;
  userInput.value = "";
}
