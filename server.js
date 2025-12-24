const express = require("express");
const http = require("http");
const socketIO = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static("public"));

let videoState = { time: 0, playing: false };

io.on("connection", (socket) => {
  socket.emit("sync", videoState);

  socket.on("video", (state) => {
    videoState = state;
    socket.broadcast.emit("sync", state);
  });

  socket.on("signal", (data) => {
    socket.broadcast.emit("signal", data);
  });
});

server.listen(process.env.PORT || 3000);
