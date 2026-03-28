import express from "express";
import {
  createSubmission,
  getSubmissions,
} from "../controllers/submissionController.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/",
  upload.single("pptFile"),
  createSubmission
);

router.get("/", getSubmissions);

export default router;