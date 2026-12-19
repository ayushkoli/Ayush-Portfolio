import Section from "@/components/section"
import { Button } from "@/components/ui/button"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { SiJavascript, SiExpress, SiMongodb, SiReact } from "react-icons/si"
import { PythonIcon } from "@/components/tech-icons"
import { getTechColor } from "@/lib/tech-colors"
import { HeroTechOrbit } from "@/components/hero-tech-orbit"
import { HeroNameOrbit } from "@/components/hero-name-orbit"


export default function Hero() {

  return (
    <Section
      id="hero"
      className="min-h-[calc(100svh-56px)] md:min-h-[calc(100svh-64px)] flex items-center justify-center pt-4 pb-16 md:py-0 md:pb-16 md:-mt-4"
    >
      <div className="grid w-full translate-y-2 items-center gap-10 md:grid-cols-2 md:translate-y-0">
        <div className="order-2 -translate-y-1 flex flex-col items-center gap-5 text-center transition-transform md:order-1 md:translate-y-0 md:items-start md:text-left motion-reduce:transform-none sm:gap-6">

          {/* Title block */}
          <div className="relative isolate flex flex-col items-center gap-3 md:items-start md:gap-4">
            <HeroNameOrbit />

            <h1 className="relative z-10 whitespace-nowrap text-[2.65rem] font-semibold leading-[1.05] tracking-tight sm:text-[3.6rem] lg:text-[4.35rem]">
              Ayush Koli<span className="text-primary">.</span>
            </h1>

            {/* Status badge, right under the name */}
            <ShimmerButton
              className="relative z-10 inline-flex items-center gap-1 whitespace-nowrap text-[11px] tracking-tight sm:gap-2 sm:text-xs sm:tracking-normal font-mono px-2 py-1.5 sm:px-3 rounded-full
                bg-white text-black border border-gray-200 shadow-sm
                dark:bg-secondary dark:text-secondary-foreground dark:border-border/60"
            >
              <span aria-hidden="true" className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500/70" />
                <span className="relative size-1.5 rounded-full bg-green-500" />
              </span>
              Trainee @ Volkswagen Group Digital Solutions
            </ShimmerButton>
          </div>

          {/* Description */}
          <p className="mx-auto max-w-xs text-[15px] leading-relaxed text-muted-foreground text-balance sm:max-w-md sm:text-lg md:mx-0">
            Software engineer building reliable backend systems and fast, clean web apps. Ready to ship useful products with a great team.
          </p>

          {/* Buttons: 2+1 on mobile, inline on tablet, equal 3-col row on PC */}
          <div className="grid w-full max-w-[292px] grid-cols-2 gap-2 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center md:grid md:w-full md:max-w-lg md:grid-cols-[1fr_0.85fr_1.15fr] md:justify-start md:gap-3">
            <Button
              asChild
              size="sm"
              className="group h-9 w-full rounded-full px-2.5 text-[13px] font-medium shadow-sm transition-all hover:shadow-md sm:h-9 sm:w-auto sm:px-5 sm:text-sm md:h-10 md:w-full md:px-4"
            >
              <a href="#projects" aria-label="View projects" className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                See my work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-9 w-full rounded-full border-border/60 bg-background px-2.5 text-[13px] font-medium hover:bg-muted sm:h-9 sm:w-auto sm:px-5 sm:text-sm md:h-10 md:w-full md:px-4"
            >
              <a href="#contact" aria-label="Contact me" className="whitespace-nowrap">
                Contact me
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="col-span-2 h-9 w-[78%] justify-self-center rounded-full border border-border bg-muted px-4 text-[13px] font-medium text-foreground hover:bg-muted/80 sm:col-span-1 sm:h-9 sm:w-auto sm:text-sm md:h-10 md:w-full md:px-4"
            >
              <a
                href="/ayushkoliresume.pdf"
                download
                aria-label="Download resume"
                className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-y-0.5 motion-safe:group-hover:scale-110"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download resume
              </a>
            </Button>
          </div>

          {/* Tech row (same width as button row on PC) */}
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-lg border-t border-border/50 pt-5">
            <ul className="flex items-center justify-center gap-5 sm:gap-6 md:justify-start">
              <li><SiJavascript className="size-6 sm:size-7 transition-transform duration-300 hover:scale-110" style={{ color: getTechColor("javascript") }} /></li>
              <li><PythonIcon aria-label="Python" className="size-6 sm:size-7 transition-transform duration-300 hover:scale-110" /></li>
              <li><SiExpress className="size-6 sm:size-7 transition-transform duration-300 hover:scale-110" style={{ color: getTechColor("express") }} /></li>
              <li><SiMongodb className="size-6 sm:size-7 transition-transform duration-300 hover:scale-110" style={{ color: getTechColor("mongodb") }} /></li>
              <li><SiReact className="size-6 sm:size-7 transition-transform duration-300 hover:scale-110" style={{ color: getTechColor("react") }} /></li>
            </ul>
          </div>
        </div>

        {/* Tech Orbit - Hidden on mobile */}
        <div className="order-1 hidden min-w-0 items-center justify-center md:flex md:order-2 md:translate-x-6 md:-translate-y-4">
          <HeroTechOrbit />
        </div>

      </div>
    </Section>
  )
}
