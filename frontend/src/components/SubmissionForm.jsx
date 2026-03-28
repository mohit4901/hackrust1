import { useState, useEffect } from "react";
import axios from "axios";

export default function SubmissionForm() {
  const [githubLink, setGithubLink] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("locked");
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const openTime = new Date("2026-03-28T22:27:59");
    const closeTime = new Date("2026-03-29T09:00:00");

    const interval = setInterval(() => {
      const now = new Date();

      if (now < openTime) {
        setStatus("locked");
        setTimeLeft(formatTime(openTime - now));
      } else if (now >= openTime && now <= closeTime) {
        setStatus("open");
        setTimeLeft(formatTime(closeTime - now));
      } else {
        setStatus("closed");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms) => {
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${h}h ${m}m ${s}s`;
  };

  const showPopup = (msg, type = "success") => {
    setPopup({ show: true, message: msg, type });
    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!githubLink || !file) {
      showPopup("All fields are required ⚠️", "error");
      return;
    }

    const formData = new FormData();
    formData.append("githubLink", githubLink);
    formData.append("pptFile", file);

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5050/api/submissions",
        formData
      );

      showPopup("Submission Successful 🚀", "success");
      setGithubLink("");
      setFile(null);
    } catch (error) {
      showPopup(
        error.response?.data?.message || "Submission Failed ❌",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden px-4">

      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-red-600/20 blur-[120px] rounded-full top-10 left-10"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:scale-[1.02]">

        {/* LOCKED */}
        {status === "locked" && (
          <div className="text-center space-y-4 animate-fadeIn">
            <h2 className="text-3xl font-bold">
              FINALISTS <span className="text-red-500 italic">WELCOME</span>
            </h2>
            <p className="text-white/60">
              Submission opens in:
            </p>
            <div className="text-xl font-mono text-red-400">{timeLeft}</div>
          </div>
        )}

        {/* OPEN */}
        {status === "open" && (
          <>
            <h2 className="text-3xl font-bold text-center mb-2">
              FINAL <span className="text-red-500 italic">SUBMISSION</span>
            </h2>

            <p className="text-center text-white/50 text-sm mb-6">
              Closes in: {timeLeft}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="url"
                placeholder="GitHub Repository Link"
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition"
              />

              <div className="border border-dashed border-white/20 p-4 rounded-xl text-center hover:border-red-500 transition">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full"
                />
                {file && (
                  <p className="text-sm mt-2 text-green-400">
                    {file.name}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 py-3 rounded-xl uppercase tracking-widest hover:bg-red-700 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </>
        )}

        {/* CLOSED */}
        {status === "closed" && (
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">
              SUBMISSIONS <span className="text-red-500 italic">CLOSED</span>
            </h2>
            <p className="text-white/60">
              Thank you for participating 🚀
            </p>
          </div>
        )}
      </div>

      {/* POPUP */}
      {popup.show && (
        <div className={`fixed top-6 right-6 px-6 py-3 rounded-xl shadow-lg backdrop-blur-lg border transition-all duration-300 
        ${popup.type === "success"
            ? "bg-green-500/20 border-green-400 text-green-300"
            : "bg-red-500/20 border-red-400 text-red-300"
          }`}>
          {popup.message}
        </div>
      )}
    </section>
  );
}