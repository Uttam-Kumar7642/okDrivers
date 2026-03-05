module.exports = (io) => {
  setInterval(() => {
    const speed = Math.floor(Math.random() * 120);

    const event = {
      driver_id: "DRIVER_1",
      speed,
      event_type: speed > 80 ? "overspeed" : "normal",
      risk_score: speed > 80 ? 10 : 0,
    };

    io.emit("newEvent", event);
  }, 3000);
};