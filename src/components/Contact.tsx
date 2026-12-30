import { ACTIVE_SOCIALS, CAL_LINK, SITE } from "@/data/site";
import { CLOSING } from "@/data/story";
import BookCall from "./BookCall";
import ContactForm from "./ContactForm";
import Drawing from "./Drawing";

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-ground="deep"
      className="overflow-hidden bg-deep text-on-deep"
    >
      <div className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 id="contact-title" className="max-w-[12em] text-section">
            {CLOSING.title}
          </h2>
          <p className="mt-4 max-w-[44ch] text-on-deep-2">{CLOSING.text}</p>
          <div className="mt-7">
            <BookCall className="bg-gold text-text hover:bg-gold-hover" />
            {CAL_LINK ? null : (
              <p className="mt-2 text-small text-on-deep-2">Opens an email so we can agree a time.</p>
            )}
          </div>
          <p className="mt-7">
            <a href={`mailto:${SITE.email}`} className="link text-lead font-medium max-[359px]:text-body [overflow-wrap:anywhere]">
              {SITE.email}
            </a>
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {ACTIVE_SOCIALS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div data-scene="contact" className="min-w-0">
          <div className="h-44 overflow-hidden sm:h-52">
            <Drawing
              name="avatar"
              width={350}
              height={300}
              part="avatar"
              alt="Doodle of Sikandar waving from behind the form."
              className="ml-6 w-64 sm:ml-10 sm:w-72"
            />
          </div>
          <div data-ground="paper" className="relative bg-paper p-6 text-text sm:p-8">
            <Drawing
              name="pencil"
              width={220}
              height={150}
              className="absolute -top-14 right-4 hidden w-32 sm:block"
            />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
