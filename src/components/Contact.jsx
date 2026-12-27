import { useState } from "react";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    const subject = encodeURIComponent(`Hello from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="ed-section">
      <div className="container contact-grid">
        <Reveal className="contact-left">
          <span className="section-eyebrow">Contact</span>
          <h2 className="contact-huge">
            Let&apos;s <em>talk.</em>
          </h2>
          <p className="contact-lead">
            I&apos;m open to internships, junior full-stack roles, and web collaborations. Write directly or send a quick note using the form.
          </p>

          <a href={`mailto:${profile.email}`} className="contact-big-email">
            {profile.email}
          </a>

          <div className="contact-socials-row">
            <button type="button" className="btn-line btn-compact" onClick={handleCopy}>
              {copied ? "Copied!" : "Copy email"}
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-anchor"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
              <ArrowUpRightIcon size={13} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-anchor"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
              <ArrowUpRightIcon size={13} />
            </a>
          </div>

          <p className="contact-loc-note">{profile.location}</p>
        </Reveal>

        <Reveal className="contact-form-box" delay={0.08}>
          <form className="mail-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                type="text"
                required
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="4"
                required
                placeholder="Tell me about the role or project..."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              />
            </div>

            {sent && (
              <p className="form-confirm" role="status">
                Opening your email app with a draft to {profile.email}.
              </p>
            )}

            <div>
              <button type="submit" className="btn-solid">
                <span>Send message</span>
                <ArrowUpRightIcon size={15} />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
