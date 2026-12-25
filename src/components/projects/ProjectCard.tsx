import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Lock } from "lucide-react";
import { Fragment, type CSSProperties, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router";

import Image from "@/components/ui/Image";
import { caseStudies } from "@/data/caseStudies";
import { useDragCarousel } from "@/hooks/useDragCarousel";
import { getImageRatio, preloadImage } from "@/lib/image-srcset";
import { HERO_SIZES, startProjectTransition } from "@/lib/project-transition";
import { cn, padIndex } from "@/lib/utils";
import type { Project } from "@/types";

const SIZES = {
  web: "(max-width: 800px) 90vw, 60vw",
  mobile: "(max-width: 800px) 45vw, 20vw",
};

type ProjectCardProps = Project & {
  index: string;
};

export default function ProjectCard({
  slug,
  title,
  type,
  githubUrl,
  repoNote,
  images,
  startImage = 0,
  description,
  role,
  outcome,
  awards,
  index,
}: ProjectCardProps) {
  const { active, isDragging, frameRef, previous, next, handlers } =
    useDragCarousel(images.length, startImage);
  const navigate = useNavigate();
  const path = `/projects/${slug}`;

  function preloadHero() {
    const hero = caseStudies[slug]?.heroImage;

    if (hero) preloadImage(hero, HERO_SIZES);
  }

  function openCaseStudy(event: MouseEvent<HTMLAnchorElement>) {
    const card = event.currentTarget.closest(".project-case");

    if (
      !card ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    startProjectTransition(card, () => navigate(path));
  }

  return (
    <article className="project-case">
      <div className="project-case-inner">
        <div className="project-case-heading">
          <span className="project-case-number" aria-hidden="true">
            {index}
          </span>
          <h3>{title}</h3>
          <p className="project-case-type">{type}</p>
          <div
            className="project-media-controls"
            role="group"
            aria-label={`${title} project image controls`}
          >
            <button
              type="button"
              onClick={previous}
              disabled={active === 0}
              aria-label={`Previous ${title} image`}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <span
              className="project-media-count"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="sr-only">
                Image {active + 1} of {images.length}
              </span>
              <b aria-hidden="true">{padIndex(active + 1)}</b>
              <i aria-hidden="true">/</i>
              <span aria-hidden="true">{padIndex(images.length)}</span>
            </span>
            <button
              type="button"
              onClick={next}
              disabled={active === images.length - 1}
              aria-label={`Next ${title} image`}
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={frameRef}
          className={cn(
            "project-visual-frame",
            images[active].type === "mobile" && "is-mobile",
            isDragging && "is-dragging",
          )}
          role="group"
          aria-roledescription="carousel"
          aria-label={`${title} project previews`}
          {...handlers}
          data-draft="frame"
        >
          <span className="draft-spec" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <b />
          </span>
          <div className="project-carousel">
            {images.map((image, imageIndex) => {
              const offset = imageIndex - active;
              const distance = Math.abs(offset);
              const reach =
                image.type === "mobile" && images[active].type === "mobile"
                  ? 2
                  : 1;

              return (
                <div
                  key={image.src}
                  className={cn(
                    "project-slide",
                    `is-${image.type}`,
                    offset === 0 && "is-active",
                    distance > reach && "is-hidden",
                  )}
                  aria-hidden={offset !== 0}
                  style={
                    {
                      "--slide-offset": offset,
                      "--slide-distance": distance,
                      "--ratio": getImageRatio(image.src),
                    } as CSSProperties
                  }
                >
                  {distance <= reach + 1 && (
                    <Image
                      src={image.src}
                      alt={`${title} ${image.type} project preview ${imageIndex + 1}`}
                      fill
                      sizes={SIZES[image.type]}
                      draggable={false}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="project-details">
          <dl className="project-facts">
            <div>
              <dt>What it is</dt>
              <dd>{description}</dd>
            </div>
            <div className="project-role">
              <dt>My role</dt>
              <dd>
                {role.split(" · ").map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && " · "}
                    <span>{part}</span>
                  </Fragment>
                ))}
              </dd>
            </div>
            <div>
              <dt>How it turned out</dt>
              <dd>
                {outcome}
                {awards && (
                  <ul className="project-awards" aria-label="Awards">
                    {awards.map((award) => (
                      <li key={award}>
                        <Award aria-hidden="true" />
                        {award}
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          </dl>
          <div className="project-actions">
            <Link
              to={path}
              onClick={openCaseStudy}
              onPointerEnter={preloadHero}
              onFocus={preloadHero}
              className="project-case-study-link"
              aria-label={`Read the case study for ${title}`}
            >
              <span>Read the case study</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
            {githubUrl && (
              <a
                href={githubUrl}
                className="project-github-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Code on GitHub for ${title}, opens in a new tab`}
              >
                <span>Code on GitHub</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {!githubUrl && repoNote && (
              <p className="project-repo-note">
                <Lock aria-hidden="true" />
                {repoNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
