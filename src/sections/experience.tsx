import Section from "@/components/section"
import * as React from "react"
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react"
import type { MotionValue } from "motion/react"

const items = [
  {
    role: "Backend Developer Intern",
    org: "RevvknewMedia",
    period: "2026",
    points: [
      "Building backend APIs using NestJS, Prisma, and SQLite, following modular service-based architecture",
    ],
  },
  {
    role: "Web Developer Intern",
    org: "Abhinav IT Solutions Pvt Ltd",
    period: "2025",
    points: [
      "Completed an in-office, stipend-based internship at a product-based company",
      "Contributed to building and maintaining company products",
      "Collaborated with teams and attended client meetings",
    ],
  },
  {
    role: "National Level Hackathon WINNER",
    org: "InnovateYou Techathon 2.0",
    period: "2025",
    points: [
      "Winner of a 24-hour national-level hackathon at AISSMS IoT College",
      "Competed in the healthcare domain",
      "Recognized for developing an AI-powered health solution",
    ],
  },
]

function TimelineDot({
  progress,
  timelineRef,
}: {
  progress: MotionValue<number>
  timelineRef: React.RefObject<HTMLOListElement | null>
}) {
  const dotRef = React.useRef<HTMLSpanElement>(null)
  const fillOpacity = useTransform(progress, (value) => {
    const timeline = timelineRef.current
    const dot = dotRef.current
    if (!timeline || !dot) return 0

    const lineBottom = timeline.getBoundingClientRect().top + timeline.clientHeight * value
    const dotRect = dot.getBoundingClientRect()
    const dotCenter = dotRect.top + dotRect.height / 2
    const fadeDistance = 18
    return Math.min(1, Math.max(0, (lineBottom - dotCenter + fadeDistance / 2) / fadeDistance))
  })

  return (
    <motion.span
      ref={dotRef}
      aria-hidden="true"
      className="absolute -left-7 top-5 size-3.5 rounded-full border-2 border-border bg-background ring-2 ring-background"
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-primary"
        style={{ opacity: fillOpacity }}
      />
    </motion.span>
  )
}

export default function Experience() {
  const timelineRef = React.useRef<HTMLOListElement>(null)
  const fillProgress = useMotionValue(0)
  const timelineInView = useInView(timelineRef, {
    once: true,
    amount: 0.08,
    margin: "0px 0px -8% 0px",
  })

  React.useEffect(() => {
    if (!timelineInView) return

    const controls = animate(fillProgress, 1, {
      duration: 2.6,
      ease: [0.25, 0.1, 0.25, 1],
    })

    return () => controls.stop()
  }, [timelineInView, fillProgress])

  return (
    <Section id="experience">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-10">Experience</h2>
      <ol ref={timelineRef} className="relative space-y-8 ps-7 sm:space-y-10">
        <li
          aria-hidden="true"
          role="presentation"
          className="pointer-events-none absolute inset-y-0 left-[6px] z-0 m-0 w-px list-none bg-border/70 p-0"
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-full origin-top bg-primary will-change-transform"
            style={{ scaleY: fillProgress }}
          />
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="group relative">
            <TimelineDot progress={fillProgress} timelineRef={timelineRef} />
            <div className="rounded-lg border border-border/60 dark:border-border/40 bg-card p-4 sm:p-5 md:p-6 transition-all duration-300 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-0.5">
              <div className="relative mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0 pr-14 sm:pr-0">
                  <h3 className="text-base font-semibold leading-tight sm:text-lg">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium leading-snug text-muted-foreground sm:text-base">{item.org}</p>
                </div>
                <span className="absolute right-0 top-0 rounded-md border border-border/40 bg-muted/50 px-2 py-1 text-xs font-medium text-muted-foreground sm:static sm:shrink-0 sm:text-sm">
                  {item.period}
                </span>
              </div>
              <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 list-disc ps-4 sm:ps-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.points.map((p) => (
                  <li key={p} className="transition-colors duration-200 group-hover:text-foreground/80">{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
