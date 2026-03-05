const dummyGenerator = require("../services/dummyGenerator");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
  });

  dummyGenerator(io);
};