import type { CSSProperties } from "react";

import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { useProjectShowcase } from "@/hooks/useProjectShowcase";
import { padIndex } from "@/lib/utils";

export default function Projects() {
  const total = projects.length;
  const { sectionRef, pinRef, trackRef } = useProjectShowcase();

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section projects"
      style={{ "--project-count": total } as CSSProperties}
    >
      <div ref={pinRef} className="projects-pin">
        <div ref={trackRef} className="shell projects-stage">
          <aside className="projects-heading">
            <div className="projects-heading-content">
              <h2 data-draft="set">
                Selected things
                <br />
                <em>I&apos;ve shaped.</em>
              </h2>
              <p className="projects-heading-description">
                Four projects from school and an internship: what each one
                was, what I did on it, and how it turned out.
              </p>
            </div>
          </aside>
          <div className="project-gallery">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                {...project}
                index={padIndex(i + 1)}
                position={i}
                total={total}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}