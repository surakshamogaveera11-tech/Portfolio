import { useState } from "react";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`Message from ${form.name || "Portfolio visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact">
      <div className="wrap">
        <SectionHeading
          number="06"
          title="Say hello"
          lead="Available for internships, entry-level full-stack roles, or a chat about a web project."
        />

        <div className="contact-layout">
          <Reveal className="contact-left">
            <p className="contact-note">
              Email is the quickest way to reach me. You can also find my code on GitHub or message me on LinkedIn.
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <span className="contact-item-label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <div className="contact-item">
                <span className="contact-item-label">GitHub</span>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  {profile.githubLabel} <ArrowUpRightIcon size={12} />
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-item-label">LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  {profile.linkedinLabel} <ArrowUpRightIcon size={12} />
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-item-label">Location</span>
                <a href={profile.mapUrl} target="_blank" rel="noopener noreferrer">
                  {profile.location}
                </a>
              </div>
            </div>

            <button type="button" className="btn-outline" onClick={handleCopy}>
              {copied ? "Email copied" : "Copy email address"}
            </button>
          </Reveal>

          <Reveal delay={0.06}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  required
                  placeholder="Write a short note..."
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>

              {submitted && (
                <p className="form-status" role="status">
                  Opening your email app with a draft to {profile.email}.
                </p>
              )}

              <div>
                <button type="submit" className="btn-primary">
                  Open email draft
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
