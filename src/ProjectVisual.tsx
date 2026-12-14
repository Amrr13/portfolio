import {
  Bot,
  Cpu,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "./content";
import "./project-visual.css";

const scenes: Record<string, ReactNode> = {
  e3raab: (
    <div className="pv-language" lang="ar" dir="rtl">
      <span className="pv-language__mark" />
      <span className="pv-language__word">إِعْرَاب</span>
      <div className="pv-language__sentence">
        <span>قَرَأَ</span>
        <span>الطَّالِبُ</span>
        <span>الكِتَابَ</span>
      </div>
    </div>
  ),
  "exam-detector": (
    <div className="pv-recognition">
      <div className="pv-face">
        <UserRound strokeWidth={1.25} />
      </div>
      <div className="pv-scan-frame">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="pv-scan-line" />
      <span className="pv-recognition__point" />
    </div>
  ),
  ev3: (
    <div className="pv-robot-scene">
      <div className="pv-robot-route" />
      <div className="pv-robot">
        <Bot strokeWidth={1.6} />
      </div>
      <div className="pv-route-end" />
    </div>
  ),
};

export default function ProjectVisual({
  project,
  expanded = false,
}: {
  project: Project;
  expanded?: boolean;
}) {
  if (project.gallery) {
    const images = expanded ? project.gallery : project.gallery.slice(0, 2);
    return (
      <div className={expanded ? "project-gallery" : "project-gallery-preview"}>
        {images.map(({ src, alt, caption, width, height }) => (
          <figure key={src}>
            <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            {expanded && <figcaption>{caption}</figcaption>}
          </figure>
        ))}
      </div>
    );
  }

  if (project.screenshot) {
    return (
      <img
        className="project-screenshot"
        src={project.screenshot.src}
        alt={project.screenshot.alt}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div
      className={`project-visual project-visual--${project.id}`}
      aria-hidden="true"
    >
      {scenes[project.id] ?? <Cpu size={56} strokeWidth={1.7} />}
    </div>
  );
}
