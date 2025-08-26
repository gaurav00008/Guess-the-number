const socket = io();

document.getElementById("guessBtn").addEventListener("click", sendGuess);
document.getElementById("hintBtn").addEventListener("click", getHint);

function sendGuess() {
  const number = document.getElementById("guessInput").value;
  if (number) {
    socket.emit("guess", parseInt(number));
  }
}

function getHint() {
  socket.emit("hint");
}


socket.on("message", (msg) => {
  const messages = document.getElementById("messages");
  messages.innerHTML = `<p>${msg}</p>`;  // ✅ replaces old message
});

