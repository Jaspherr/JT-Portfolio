import ServiceCard from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="section shell services">
      <div className="services-heading">
        <h2 data-draft="set">
          Design, code &amp;
          <br />
          <em>everything between.</em>
        </h2>

        <p>
          AI helps me move faster when I&apos;m exploring, testing ideas and
          writing code. Deciding what&apos;s actually good is still my job.
        </p>
      </div>

      <div className="service-list">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
