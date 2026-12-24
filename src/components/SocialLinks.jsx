import { Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const items = [
  { key: "github", label: "GitHub", href: profile.github, Icon: GithubIcon, external: true },
  { key: "linkedin", label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { key: "email", label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
];

export default function SocialLinks({ onHoverSound }) {
  return (
    <div className="socials">
      {items.map(({ key, label, href, Icon, external }) => (
        <a
          key={key}
          href={href}
          className="social-link"
          aria-label={label}
          onMouseEnter={() => onHoverSound?.(580)}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
          <Icon size={19} />
        </a>
      ))}
    </div>
  );
}
