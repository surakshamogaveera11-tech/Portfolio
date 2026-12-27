import { useState } from "react";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact">
      <div className="inner">
        <SectionHeading number="06" title="Contact" direction="right" />

        <Reveal className="contact-block" direction="right">
          <h3 className="contact-headline">Get in touch.</h3>
          <p className="contact-copy">
            I&apos;m currently open to internships and entry-level full-stack developer roles. Whether you have an opportunity or just want to connect, feel free to send an email.
          </p>

          <a href={`mailto:${profile.email}`} className="contact-email-large">
            {profile.email}
          </a>

          <div className="contact-utility-row">
            <button type="button" className="btn-ghost" onClick={handleCopy}>
              {copied ? "Email copied" : "Copy email"}
            </button>

            <div className="contact-small-socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={12} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
                <ArrowUpRightIcon size={12} />
              </a>
            </div>
          </div>

          <p className="contact-location">
            {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
