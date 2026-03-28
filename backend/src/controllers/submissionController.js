import Submission from "../models/Submission.js";

// TIME WINDOW (IST)
const openTime = new Date("2026-03-28T22:27:00+05:30");
const closeTime = new Date("2026-03-29T09:00:00+05:30");

// CREATE SUBMISSION
export const createSubmission = async (req, res, next) => {
  try {
    const now = new Date();

    // BLOCK if outside time
    if (now < openTime || now > closeTime) {
      return res.status(403).json({
        success: false,
        message: "Submission window is closed",
      });
    }

    const { githubLink } = req.body;

    if (!githubLink || !req.file) {
      return res.status(400).json({
        success: false,
        message: "GitHub link and PDF file are required",
      });
    }

    const submission = await Submission.create({
      githubLink,
      pptFile: req.file.path,
    });

    res.status(201).json({
      success: true,
      message: "Submission created successfully",
      data: submission,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL SUBMISSIONS
export const getSubmissions = async (req, res, next) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (error) {
    next(error);
  }
};