import Link from "next/link";
import { SERVICES, SERVICES_ALSO } from "@/data/site";

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="wrap section">
      <h2 id="services-title" className="text-section">
        Services
      </h2>
      <ul className="mt-6 grid gap-x-10 gap-y-9 md:grid-cols-3">
        {SERVICES.map((service) => (
          <li key={service.title}>
            <h3 className="text-lead">{service.title}</h3>
            <p className="mt-2 max-w-[44ch] text-text-2">{service.text}</p>
            <p className="mt-2">
              <Link href={service.proof.href} className="link inline-block py-1 font-medium">
                {service.proof.label}
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[62ch]">{SERVICES_ALSO}</p>
    </section>
  );
}

export default Services;
