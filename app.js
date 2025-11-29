require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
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
