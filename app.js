require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
// extra security package
const helmet = require("helmet");
app.use(helmet());
const cors = require("cors");
app.use(cors());
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const { notFount, errorHandler } = require("./middleware/Error");
const connectDB = require("./config/db");
connectDB();
app.use("/auth", require("./routes/auth"));
app.use("/jobs", require("./routes/jobs"));
app.use(notFount);
app.use(errorHandler);
app.listen(process.env.PORT, () => {
  console.log(`Server started on port ${process.env.PORT}`);
});
