"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/lib/catalog";
import { BRAND, buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("General");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      `Hi ${BRAND.name}! I'd like to enquire:`,
      name ? `• Name: ${name}` : "",
      city ? `• City: ${city}` : "",
      category ? `• Category: ${category}` : "",
      message.trim() ? `• Message: ${message.trim()}` : "",
    ].filter(Boolean);

    setSubmitted(true);
    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-row">
        <div className="field">
          <label htmlFor="c-name">Name</label>
          <input
            id="c-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ananya Sharma"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="c-city">City</label>
          <input
            id="c-city"
            name="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Jaipur"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-interest">Category</label>
        <select
          id="c-interest"
          name="interest"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="General">General</option>
          <option value="Furniture & Utensils">Furniture &amp; Utensils</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="c-message">Message</label>
        <textarea
          id="c-message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. Need four dining chairs and a low bench for a compact flat in Jaipur."
        />
      </div>

      <button className="btn btn--brass btn--lg btn--block" type="submit">
        Send on WhatsApp
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
      <p className="form-note">
        {submitted
          ? "Opening WhatsApp with your message…"
          : "This composes a WhatsApp message for you. Nothing is stored on our servers."}
      </p>
    </form>
  );
}
