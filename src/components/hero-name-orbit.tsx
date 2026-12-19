import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import {
  SiMongodb,
  SiDocker,
  SiGithub,
  SiOpenai,
  SiClaude,
  SiReact,
  SiGit,
  SiNextdotjs,
} from "react-icons/si"
import { FcGoogle } from "react-icons/fc"
import { FaAws } from "react-icons/fa"
import { getTechColor } from "@/lib/tech-colors"

export function HeroNameOrbit() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 z-0 flex h-[360px] w-[360px] max-w-[calc(100vw+1.5rem)] -translate-x-1/2 items-center justify-center overflow-hidden opacity-50 md:hidden"
      style={{
        top: "calc(50% - 144px)",
        maskImage: "linear-gradient(to bottom, #000 0%, #000 42%, transparent 56%)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 42%, transparent 56%)",
      }}
    >
      <OrbitingCircles iconSize={20} radius={168} duration={28}>
        <SiMongodb className="size-full" style={{ color: "#47A248" }} />
        <SiDocker className="size-full" style={{ color: "#2496ED" }} />
        <SiGithub className="size-full text-foreground" />
        <FaAws className="size-full" style={{ color: "#FF9900" }} />
        <SiReact className="size-full" style={{ color: getTechColor("react") }} />
        <SiGit className="size-full" style={{ color: "#F05032" }} />
        <SiNextdotjs className="size-full" style={{ color: getTechColor("next.js") }} />
      </OrbitingCircles>

        <OrbitingCircles iconSize={16} radius={136} duration={20} reverse>
        <SiOpenai className="size-full" style={{ color: "#FFFFFF" }} />
        <FcGoogle className="size-full" />
        <SiClaude className="size-full" style={{ color: "#D97757" }} />
      </OrbitingCircles>
    </div>
  )
}
