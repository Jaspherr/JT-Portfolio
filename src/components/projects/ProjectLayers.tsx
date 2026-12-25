import LayerComparison from "@/components/projects/LayerComparison";
import type { CaseStudyLayers } from "@/types";

type Props = {
  layers: CaseStudyLayers;
  number: string;
};

export default function ProjectLayers({ layers, number }: Props) {
  return (
    <section
      className="case-section shell case-layers"
      aria-labelledby="case-layers-label"
    >
      <div className="case-section-heading">
        <span>{number}</span>
        <p id="case-layers-label">{layers.label}</p>
      </div>
      <div className="case-features-header">
        <h2 data-draft="set">
          {layers.heading[0]}
          <br />
          <em>{layers.heading[1]}</em>
        </h2>
        <p>{layers.introduction}</p>
      </div>
      {layers.comparisons.map((comparison) => (
        <LayerComparison key={comparison.title} comparison={comparison} />
      ))}
    </section>
  );
}
