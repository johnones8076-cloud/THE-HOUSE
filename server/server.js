const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./route/auth");
const connectDB = require("./config/db");
const { configureEmail } = require("./config/email");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "THE HOUSE API is running",
    status: "success",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await configureEmail();

    app.listen(PORT, () => {
      console.log(`THE HOUSE server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();