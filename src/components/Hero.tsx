import Link from "next/link";
import { HERO } from "@/data/story";
import BookCall from "./BookCall";
import Drawing from "./Drawing";

function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="wrap grid items-center gap-10 overflow-x-clip pt-10 pb-14 md:pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-12"
    >
      <div className="lg:col-span-7">
        <h1 id="hero-title" className="max-w-[14em] text-page tracking-[-0.02em]">
          {HERO.title}
        </h1>
        {HERO.text.map((text) => (
          <p key={text} className="mt-4 max-w-[52ch] text-lead text-text-2">
            {text}
          </p>
        ))}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link href="/#contact" className="button button-main">
            Get in touch
          </Link>
          <BookCall />
          <Link href="/#about" className="link py-2 sm:ml-2 font-medium">
            Skip to the short version
          </Link>
        </div>
        <p className="mt-6 text-small text-text-2">Mostly in TypeScript, React, Next.js and Node.js.</p>
      </div>
      <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none">
        <Drawing
          name="hello"
          width={490}
          height={490}
          priority
          alt="Doodle of Sikandar waving, with a finished form under one arm and a paper plane flying past."
          className="w-full"
        />
        <Drawing name="hello-plane" width={490} height={490} priority part="plane" className="absolute inset-0 w-full" />
      </div>
    </section>
  );
}

export default Hero;
