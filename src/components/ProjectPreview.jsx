import { FrameIcon } from "./BrandIcons";

// Automatically picks up any real screenshots placed in src/assets/projects/
// named after the project id (e.g., navonmesh.png, attendance.jpg, hotd.webp).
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
      <div className="project-shot">
        <img src={imageSrc} alt={`Screenshot of ${title}`} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="project-shot">
      <div className="project-placeholder" aria-label={`Screenshot placeholder for ${title}`}>
        <FrameIcon size={22} />
        <span className="project-placeholder-title">{title}</span>
        <span className="project-placeholder-path">
          Add screenshot: {screenshotHint || `src/assets/projects/${id}.png`}
        </span>
      </div>
    </div>
  );
}
