import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    githubLink: {
      type: String,
      required: [true, "GitHub link is required"],
      trim: true,
    },
    pptFile: {
      type: String,
      required: [true, "PPT file is required"],
    },
  },
  {
    timestamps: true,
  }
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;