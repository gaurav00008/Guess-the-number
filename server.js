import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public")); // serve frontend files

let secretNumber = Math.floor(Math.random() * 100) + 1;

io.on("connection", (socket) => {
  console.log("A player connected");

  socket.on("guess", (number) => {
    if (number == secretNumber) {
      io.emit("message", `🎉 Player ${socket.id} guessed correctly! The number was ${secretNumber}`);
      secretNumber = Math.floor(Math.random() * 100) + 1; // reset game
    } else if (number < secretNumber) {
      socket.emit("message", "📉 Too low! Try again.");
    } else {
      socket.emit("message", "📈 Too high! Try again.");
    }
  });

  socket.on("disconnect", () => {
    console.log("A player disconnected");
  });

  socket.on("hint", () => {
  let hint = "";
  const low = secretNumber - 10 > 0 ? secretNumber - 10 : 1;
  const high = secretNumber + 10 < 100 ? secretNumber + 10 : 100;

  const randomHint = Math.floor(Math.random() * 3);

  if (randomHint === 0) {
    hint = `🤔 The number is between ${low} and ${high}`;
  } else if (randomHint === 1) {
    hint = `🔢 The number is ${secretNumber % 2 === 0 ? "even" : "odd"}`;
  } else {
    hint = `➗ The number is divisible by ${[2, 3, 5, 7].find(f => secretNumber % f === 0) || "none of 2,3,5,7"}`;
  }

  socket.emit("message", hint);
});

});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
