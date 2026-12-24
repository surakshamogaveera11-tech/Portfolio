import { useState } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

const contactItems = [
  { Icon: Mail, label: "Email", text: profile.email, href: `mailto:${profile.email}` },
  { Icon: LinkedinIcon, label: "LinkedIn", text: profile.linkedinLabel, href: profile.linkedin, external: true },
  { Icon: GithubIcon, label: "GitHub", text: profile.githubLabel, href: profile.github, external: true },
  { Icon: MapPin, label: "Location", text: profile.location, href: profile.mapUrl, external: true },
];

export default function Contact({ onHoverSound }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    onHoverSound?.(700);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onHoverSound?.(740);
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="alt">
      <div className="wrap">
        <SectionHeading
          eyebrow="Get In Touch"
          before="Let's build something "
          highlight="extraordinary"
          subtitle="Open to internships, entry-level full-stack roles, and exciting web collaborations. Reach out directly or send a quick message."
        />

        <div className="contact-grid">
          <Reveal className="glass-card animated-border contact-info-card">
            <h3 style={{ fontSize: "1.4rem", marginBottom: 8 }}>Direct Channels</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>
              Connect via email, LinkedIn, or GitHub — or copy my address in one click.
            </p>

            <div className="contact-links-list">
              {contactItems.map(({ Icon, label, text, href, external }) => (
                <a
                  key={label}
                  href={href}
                  className="contact-link-row"
                  onMouseEnter={() => onHoverSound?.(580)}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <span className="contact-icon-wrap">
                    <Icon size={18} />
                  </span>
                  <div>
                    <small style={{ display: "block", color: "var(--muted)", fontSize: "0.75rem" }}>
                      {label}
                    </small>
                    <span style={{ fontSize: "0.92rem", fontWeight: 500 }}>{text}</span>
                  </div>
                </a>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
              <button type="button" className="btn ghost btn-sm" onClick={handleCopyEmail}>
                {copied ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
                <span>{copied ? "Email Copied" : "Copy Email"}</span>
              </button>
              <SocialLinks onHoverSound={onHoverSound} />
            </div>
          </Reveal>

          <Reveal className="glass-card animated-border contact-form-card" delay={0.08}>
            <h3 style={{ fontSize: "1.4rem", marginBottom: 8 }}>Send a Transmission</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", marginBottom: 20 }}>
              Fill out the form below to compose a pre-filled message straight to my inbox.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Recruiter / Collaborator Name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email Address</label>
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
                  rows="4"
                  required
                  placeholder="Tell me about the role, project, or collaboration..."
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>

              {submitted && (
                <div className="form-status">
                  Opening your email client with your message ready for {profile.email}.
                </div>
              )}

              <div>
                <MagneticButton type="submit" className="btn primary">
                  <Send size={17} />
                  <span>Send Message</span>
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
