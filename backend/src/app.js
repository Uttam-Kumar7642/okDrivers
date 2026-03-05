const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const eventRoutes = require("./routes/eventRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api", eventRoutes);

app.use(errorHandler);

module.exports = app;