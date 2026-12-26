import RollingIndex from "@/components/ui/RollingIndex";
import type { Service } from "@/types";
import type { ReactNode } from "react";

type ServiceCardProps = Omit<Service, "icon"> & {
  icon: ReactNode;
  scene?: ReactNode;
};

export default function ServiceCard({
  n,
  title,
  text,
  chips,
  icon,
  scene,
}: ServiceCardProps) {
  return (
    <article id={`service-${n}`} className={`service-card service-card-${n}`}>
      <div className="service-top">
        <div className="service-number">
          <RollingIndex value={Number(n)} />
        </div>

        <div className="service-icon">{icon}</div>
      </div>

      {scene}

      <div className="service-content">
        <h3 data-draft="set">{title}</h3>
        <p>{text}</p>

        <div className="service-divider" />

        <div className="service-tags">
          {chips.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>
      </div>

      <span className="service-watermark" aria-hidden="true">
        {n}
      </span>
    </article>
  );
}