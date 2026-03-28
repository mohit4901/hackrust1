import dotenv from "dotenv";
dotenv.config(); // ✅ ALWAYS FIRST

import app from "./app.js";
import connectDB from "./config/db.js";

// DB connection
connectDB();

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});