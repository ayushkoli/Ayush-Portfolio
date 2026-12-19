import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import { PythonIcon } from "@/components/tech-icons"
import { getTechColor } from "@/lib/tech-colors"
import {
  SiNestjs,
  SiDocker,
  SiGit,
  SiJavascript,
  SiGithub,
  SiNextdotjs,
  SiPostgresql,
  SiHtml5,
  SiCss3,
  SiNotion,
  SiPostman,
  SiOpenai,
  SiClaude,
  SiMongodb,
} from "react-icons/si"
import { BiLogoMicrosoftTeams } from "react-icons/bi"
import { FcGoogle } from "react-icons/fc"

export function HeroTechOrbit() {
  return (
    <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden">
      <OrbitingCircles radius={200} iconSize={36}>
        <SiNestjs className="size-full" style={{ color: "#E0234E" }} />
        <SiDocker className="size-full" style={{ color: "#2496ED" }} />
        <SiGit className="size-full" style={{ color: "#F05032" }} />
        <SiMongodb className="size-full" style={{ color: "#47A248" }} />
        <SiNotion className="size-full" style={{ color: "#FFFFFF" }} />
        <FcGoogle className="size-full" />
      </OrbitingCircles>

      <OrbitingCircles iconSize={36} radius={145} duration={32} reverse>
        <SiNextdotjs className="size-full" style={{ color: getTechColor("next.js") }} />
        <SiPostgresql className="size-full" style={{ color: getTechColor("postgresql") }} />
        <SiHtml5 className="size-full" style={{ color: getTechColor("html5") }} />
        <SiCss3 className="size-full" style={{ color: getTechColor("css3") }} />
        <SiPostman className="size-full" style={{ color: "#FF6C37" }} />
        <SiOpenai className="size-full" style={{ color: "#FFFFFF" }} />
        <BiLogoMicrosoftTeams className="size-full" style={{ color: "#6264A7" }} />
      </OrbitingCircles>

      <OrbitingCircles iconSize={36} radius={96} reverse speed={2}>
        <SiJavascript className="size-full" style={{ color: getTechColor("javascript") }} />
        <PythonIcon aria-label="Python" className="size-full" />
        <SiGithub className="size-full text-foreground" />
        <SiClaude className="size-full" style={{ color: "#D97757" }} />
      </OrbitingCircles>
    </div>
  )
}
