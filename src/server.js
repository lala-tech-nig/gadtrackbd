require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Routes */
app.use("/api/auth", authRoutes);

/* Health check */
app.get("/", (req, res) => {
  res.send("TraceNetNG API is running 🚀");
});

/* Start server */
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🔥 Server running on http://localhost:${PORT}`)
  );
});
