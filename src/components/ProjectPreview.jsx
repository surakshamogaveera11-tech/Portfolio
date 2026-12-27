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
  const imageSrc = findScreenshot(id);

  if (imageSrc) {
    return (
      <div className="project-frame">
        <img src={imageSrc} alt={`Screenshot of ${title}`} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="project-frame">
      <div className="project-placeholder" aria-label={`Screenshot placeholder for ${title}`}>
        <FrameIcon size={24} />
        <span className="project-placeholder-name">{title}</span>
        <span className="project-placeholder-hint">
          {screenshotHint || `src/assets/projects/${id}.png`}
        </span>
      </div>
    </div>
  );
}
