const Event = require("../models/Event");
const { calculateRisk } = require("../services/riskService");

exports.createEvent = async (req, res, next) => {
  try {
    const { driver_id, speed } = req.body;

    const event_type = speed > 80 ? "overspeed" : "normal";

    const violations = await Event.countDocuments({
      driver_id,
      speed: { $gt: 80 },
    });

    const risk_score = calculateRisk(speed, violations);

    const event = await Event.create({
      driver_id,
      speed,
      event_type,
      risk_score,
    });

    const io = req.app.get("io");
    io.emit("newEvent", event);

    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
};