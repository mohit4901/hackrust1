
import express from "express";
import cors from "cors";
import submissionRoutes from "./routes/submissionRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/submissions", submissionRoutes);

// Error Middleware
app.use(errorHandler);

export default app;