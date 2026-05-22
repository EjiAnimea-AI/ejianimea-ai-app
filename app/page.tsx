"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const generateVideo = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setVideoUrl("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      setLoading(false);

      if (res.ok) {
        setVideoUrl(data.videoUrl);
      }
    } catch (err) {
      setLoading(false);
    }
  };

  return (
    <main style={styles.page}>
      {/* NAVBAR */}
      <nav style={styles.nav}>
        <h1 style={styles.logo}>EjiAnimea AI</h1>

        <button style={styles.navButton}>
          Dashboard
        </button>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <h2 style={styles.heading}>
          Create Cinematic AI Videos
        </h2>

        <p style={styles.subheading}>
          Generate stunning AI-powered videos from simple text prompts.
        </p>

        {/* INPUT CARD */}
        <div style={styles.card}>
          <textarea
            style={styles.textarea}
            placeholder="Describe your video idea..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            style={styles.generateButton}
            onClick={generateVideo}
          >
            {loading ? "Generating..." : "Generate Video"}
          </button>
        </div>

        {/* VIDEO OUTPUT */}
        {videoUrl && (
          <div style={styles.videoContainer}>
            <video
              controls
              width="800"
              style={styles.video}
            >
              <source
                src={videoUrl}
                type="video/mp4"
              />
            </video>
          </div>
        )}
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(to bottom, #050816, #0b1023)",
    color: "white",
    fontFamily: "Arial",
    padding: "20px",
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "60px",
  },

  logo: {
    fontSize: "28px",
    fontWeight: "bold",
  },

  navButton: {
    background: "#1e293b",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
  },

  hero: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    textAlign: "center" as const,
    marginTop: "40px",
  },

  heading: {
    fontSize: "60px",
    maxWidth: "900px",
    lineHeight: 1.1,
    marginBottom: "20px",
  },

  subheading: {
    fontSize: "20px",
    opacity: 0.7,
    maxWidth: "700px",
    marginBottom: "40px",
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "850px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
    boxShadow:
      "0 0 40px rgba(99,102,241,0.25)",
  },

  textarea: {
    minHeight: "140px",
    borderRadius: "14px",
    border: "none",
    padding: "18px",
    fontSize: "16px",
    outline: "none",
    resize: "none" as const,
    background: "#111827",
    color: "white",
  },

  generateButton: {
    background:
      "linear-gradient(to right, #6366f1, #8b5cf6)",
    color: "white",
    border: "none",
    padding: "16px",
    borderRadius: "14px",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  videoContainer: {
    marginTop: "40px",
  },

  video: {
    borderRadius: "20px",
    boxShadow:
      "0 0 40px rgba(0,0,0,0.5)",
  },
};