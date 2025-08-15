// app/processing/page.jsx
"use client";
import { useEffect } from "react";

export default function Processing() {
  useEffect(() => {
    setTimeout(() => {
      window.location.href = "https://instagram.com"; // Redirect to real Instagram
    }, 3000);
  }, []);

  return (
    <div className="processing-container">
      <h2>Verifying your identity...</h2>
      <p>Please wait while we verify your login details.</p>
    </div>
  );
}
