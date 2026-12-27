import { FrameIcon } from "./BrandIcons";

const screenshotModules = import.meta.glob(
  "../assets/projects/*.{png,jpg,jpeg,webp,avif}",
  { eager: true, import: "default" }
);

function findScreenshot(id) {
  const entry = Object.entries(screenshotModules).find(([path]) => {
    const filename = path.split("/").pop() || "";
    const base = filename.replace(/\.[^.]+$/, "").toLowerCase();
    return base === id.toLowerCase();
  });
  return entry ? entry[1] : null;
}

export default function ProjectPreview({ id, title, screenshotHint }) {
  const src = findScreenshot(id);

  if (src) {
    return <img src={src} alt={`Screenshot of ${title}`} loading="lazy" />;
  }

  return (
    <div className="project-placeholder" aria-label={`Screenshot placeholder for ${title}`}>
      <FrameIcon size={24} />
      <span className="project-placeholder-title">{title}</span>
      <span className="project-placeholder-path">
        Drop screenshot at {screenshotHint || `src/assets/projects/${id}.png`}
      </span>
    </div>
  );
}
