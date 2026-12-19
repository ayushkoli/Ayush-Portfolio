import Section from "@/components/section"
import { Button } from "@/components/ui/button"
import { MdOutlineMail } from "react-icons/md"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { FaSquareXTwitter } from "react-icons/fa6"

export default function Contact() {
  return (
    <Section id="contact" className="pt-4 sm:pt-6 md:pt-8 pb-16 sm:pb-24">
      <div className="rounded-xl border border-border/60 bg-card p-6 text-center sm:p-8 md:p-10">
        <h2 className="text-xl font-semibold sm:text-2xl md:text-3xl">Let’s build something good.</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Whether it’s an opportunity, a collaboration, or an idea to explore, I’d love to hear from you.
        </p>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 items-center justify-center gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:gap-3">
            <Button asChild size="sm" className="w-full text-sm sm:w-auto">
              <a href="mailto:ayushkoli0709@gmail.com" aria-label="Email me">
                Email me <MdOutlineMail className="ml-2" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="sm" className="w-full text-sm sm:w-auto">
              <a href="https://github.com/ayushkoli" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub">
                GitHub <FaGithub className="ml-2" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="sm" className="w-full text-sm sm:w-auto">
              <a href="https://www.linkedin.com/in/ayush-koli-445160299" target="_blank" rel="noreferrer" aria-label="Open LinkedIn">
                LinkedIn <FaLinkedin className="ml-2" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="sm" className="w-full text-sm sm:w-auto">
              <a href="https://x.com/Ayush_1874" target="_blank" rel="noreferrer" aria-label="Open Twitter">
                Twitter (X) <FaSquareXTwitter className="ml-2" />
              </a>
            </Button>
        </div>
      </div>
    </Section>
  )
}
