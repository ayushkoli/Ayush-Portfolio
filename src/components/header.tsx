import { Link, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import SocialLinks from "./social-links"
import * as React from "react"
import { motion, AnimatePresence, useScroll } from "motion/react"

const menuVariants = {
  open: {
    opacity: 1,
    height: "auto",
    transition: {
      height: { type: "tween", ease: "easeOut", duration: 0.3 },
      opacity: { duration: 0.28, ease: "easeOut" },
    }
  },
  closed: {
    opacity: 0,
    height: 0,
    transition: {
      height: { type: "tween", ease: "easeInOut", duration: 0.26 },
      opacity: { duration: 0.2, ease: "easeIn" },
    }
  }
} as const

const itemVariants = {
  open: { opacity: 1, y: 0, transition: { duration: 0.24, ease: "easeOut" } },
  closed: { opacity: 0, y: -5, transition: { duration: 0.16, ease: "easeIn" } }
} as const

const mobileLinks = [
  { href: "#hero", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
]

export default function Header() {
  const location = useLocation()
  const isHome = location.pathname === "/"
  const [linksOpen, setLinksOpen] = React.useState(false)
  const { scrollYProgress } = useScroll()

  // Handle smooth scrolling for anchor links with custom easing
  React.useEffect(() => {
    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    }

    const smoothScrollTo = (targetY: number, duration: number = 1000) => {
      const startY = window.pageYOffset || window.scrollY
      const distance = targetY - startY
      let startTime: number | null = null
      let rafId: number | null = null

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime
        const timeElapsed = currentTime - startTime
        const progress = Math.min(timeElapsed / duration, 1)
        const ease = easeInOutCubic(progress)

        const currentY = startY + distance * ease
        window.scrollTo({
          top: currentY,
          behavior: 'auto' // Use 'auto' to prevent browser smooth scroll interference
        })

        if (progress < 1) {
          rafId = requestAnimationFrame(animation)
        } else {
          rafId = null
        }
      }

      rafId = requestAnimationFrame(animation)
      
      // Return cleanup function if needed
      return () => {
        if (rafId !== null) {
          cancelAnimationFrame(rafId)
        }
      }
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest("a[href^='#']")
      if (anchor) {
        const href = anchor.getAttribute("href")
        if (href && href.startsWith("#")) {
          e.preventDefault()
          e.stopPropagation()
          
          const targetId = href.substring(1)
          const targetElement = document.getElementById(targetId)
          if (targetElement) {
            // Prevent any scroll jump by using instant scroll first
            const currentScroll = window.pageYOffset
            window.scrollTo({ top: currentScroll, behavior: 'auto' })
            
            // Calculate target position
            const headerOffset = 80
            const elementPosition = targetElement.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            // Start smooth scroll immediately on next frame
            requestAnimationFrame(() => {
              smoothScrollTo(offsetPosition)
            })
          }
        }
      }
    }

    document.addEventListener("click", handleAnchorClick)
    return () => document.removeEventListener("click", handleAnchorClick)
  }, [])

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/60">
      {/* Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="header-scroll-progress absolute bottom-0 left-0 h-0.5 w-full origin-left bg-primary"
        style={{ scaleX: scrollYProgress }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="font-mono text-xs sm:text-sm tracking-tight text-muted-foreground hover:text-foreground transition-colors"
        >
          {"<dev/>"} Ayushkoli.exe
        </Link>

        {/* NAVIGATION - Desktop */}
        {isHome && (
          <nav className="hidden md:flex items-center gap-3">
            <a href="#hero" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Home
            </a>
            <a href="#experience" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Experience
            </a>
            <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Skills
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
        )}
        
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Social Links - Desktop */}
          <SocialLinks className="hidden md:flex" />

          {/* Mobile Hamburger Navigation Menu */}
          <button
            onClick={() => setLinksOpen(!linksOpen)}
            className="md:hidden p-2 rounded-md border border-border/60 bg-card/50 hover:bg-card transition-colors text-muted-foreground hover:text-foreground relative flex items-center justify-center focus:outline-none w-9 h-9 overflow-hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={linksOpen}
            aria-controls="mobile-navigation"
          >
            <span aria-hidden="true" className="relative flex h-5 w-5 items-center justify-center">
              <span className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-out ${linksOpen ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-4 rounded-full bg-current transition-opacity duration-200 ease-out ${linksOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-out ${linksOpen ? "-rotate-45" : "translate-y-1.5"}`} />
            </span>
          </button>

          {/* <ThemeToggle /> */}

          {/* Hire Me button (only show on homepage) */}
          {isHome && (
            <Button asChild size="sm" className="hidden md:flex font-mono text-xs sm:text-sm px-2 sm:px-3">
              <a href="#contact" aria-label="Contact me">
                Hire me
              </a>
            </Button>
          )}
          
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {linksOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden border-t border-border/60 bg-card/95 backdrop-blur-md overflow-hidden"
            id="mobile-navigation"
          >
            <div className="mx-auto max-w-6xl px-5 py-6 flex flex-col gap-6">
              {/* Navigation Links */}
              <nav className="flex flex-col gap-1">
                {mobileLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setLinksOpen(false)}
                    variants={itemVariants}
                    className="block py-3 text-base font-medium text-muted-foreground hover:text-foreground transition-colors border-b border-border/10 last:border-0"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              {/* Separator */}
              <motion.div variants={itemVariants} className="border-t border-border/40" />

              {/* Social Links and CTA */}
              <motion.div variants={itemVariants} className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Find me on</span>
                  <SocialLinks size={18} />
                </div>
                {isHome && (
                  <Button asChild size="default" className="w-full font-mono text-xs mt-2">
                    <a href="#contact" onClick={() => setLinksOpen(false)} aria-label="Contact me">
                      Hire me
                    </a>
                  </Button>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
