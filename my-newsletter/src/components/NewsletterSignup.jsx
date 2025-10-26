// src/components/NewsletterSignup.jsx
import React, { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  // Use an environment variable to allow flexibility in dev/prod
  const endpoint = import.meta.env.VITE_SUBSCRIBE_ENDPOINT || "/api/subscribe";

  const validateEmail = (e) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    return re.test(e);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setMessage("");
    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("http://localhost:5000/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      setStatus("success");
      setMessage(data.message || "Thanks for subscribing!");
      setEmail("");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage(err.message || "Something went wrong. Try again later.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 420 }}>
      <label style={{ display: "block", marginBottom: 8 }}>
        Join our newsletter
      </label>

      <input
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        aria-label="Email address"
        style={{
          width: "100%",
          padding: "10px 12px",
          fontSize: 16,
          marginBottom: 8,
        }}
        disabled={status === "sending"}
      />

      <button
        type="submit"
        disabled={status === "sending"}
        style={{
          width: "100%",
          padding: "10px 12px",
          fontSize: 16,
        }}
      >
        {status === "sending" ? "Subscribing..." : "Subscribe"}
      </button>

      {message && (
        <p
          role="status"
          style={{
            marginTop: 10,
            color: status === "success" ? "green" : "crimson",
          }}
        >
          {message}
        </p>
      )}
    </form>
  );
}
