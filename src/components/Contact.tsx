import { ACTIVE_SOCIALS, SITE } from "@/data/site";
import ContactForm from "./ContactForm";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import FlipWord from "./FlipWord";
import SocialIcon from "./SocialIcon";

const FLIP_WORDS: Array<string> = ["fast.", "reliable.", "scalable.", "secure."];

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ink px-page pt-14 pb-14 text-paper md:pt-[120px] md:pb-[120px]"
    >
      <Reveal>
        <p className="font-mono text-sm tracking-[0.18em] text-paper/60 uppercase">(08) Contact</p>
      </Reveal>
      <Parallax speed={-0.05}>
        <Reveal>
          <h2
            id="contact-title"
            className="mt-8 max-w-[8.5em] font-display text-[clamp(3.2rem,11vw,10rem)] leading-[0.9] uppercase md:mt-10"
          >
            <span className="sr-only">Let’s build something fast and reliable.</span>
            <span aria-hidden>
              Let’s build something{" "}
              <span className="whitespace-nowrap">
                <FlipWord words={FLIP_WORDS} className="text-signal" />
              </span>
            </span>
          </h2>
        </Reveal>
      </Parallax>

      <div className="mt-16 grid gap-14 md:mt-[70px] md:grid-cols-[minmax(0,600px)_1fr] md:gap-20">
        <Reveal delay={0.05} className="flex min-w-0 flex-col gap-8">
          <p className="max-w-[28ch] text-2xl leading-[1.4]">
            Tell me what you are shipping, hiring for or fixing. You will hear back within two
            working days.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="w-fit text-[clamp(1.15rem,5.6vw,2.5rem)] font-semibold text-signal underline-offset-8 hover:underline break-all md:break-normal"
          >
            {SITE.email}
          </a>
          <dl className="flex flex-col gap-6">
            <div>
              <dt className="font-mono text-xs tracking-[0.2em] text-paper/55 uppercase">
                Elsewhere
              </dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-3">
                  {ACTIVE_SOCIALS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 rounded-full border border-paper/40 px-5 py-2.5 text-[15px] font-medium transition-colors duration-150 hover:border-signal hover:bg-signal hover:text-ink"
                      >
                        <SocialIcon name={item.label} />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[0.2em] text-paper/55 uppercase">
                Location
              </dt>
              <dd className="mt-1.5 text-xl font-medium">{SITE.location}. Open to remote.</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
