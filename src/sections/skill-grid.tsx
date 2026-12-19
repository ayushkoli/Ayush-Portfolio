"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Section from "@/components/section"
import IconBadge from "@/components/icon-badge"
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiGit,
  SiGithub,
  SiExpress,
  SiPostman,
  SiCss3,
  SiNotion,
  SiFigma,
  SiPostgresql,
  SiSupabase,
  SiGitlab,
  SiVercel,
  SiCloudinary,
  SiRender,
} from "react-icons/si"
import { FaHtml5 } from "react-icons/fa"
import { 
  JavaIcon, 
  PythonIcon, 
  MySQLIcon, 
  GoogleCloudIcon, 
  FirebaseIcon, 
  NetlifyIcon, 
  JWTIcon 
} from "@/components/tech-icons"

type SkillCategory = {
  title: string
  items: { name: string; icon: React.ComponentType<any> }[]
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: [
      { name: "Java", icon: JavaIcon },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Python", icon: PythonIcon },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: SiCss3 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      { name: "React", icon: SiReact },
      { name: "Express.js", icon: SiExpress },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", icon: MySQLIcon },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Supabase", icon: SiSupabase },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Cloud & Deployment",
    items: [
      { name: "Google Cloud", icon: GoogleCloudIcon },
      { name: "Render", icon: SiRender },
      { name: "Vercel", icon: SiVercel },
      { name: "Firebase", icon: FirebaseIcon },
      { name: "Cloudinary", icon: SiCloudinary },
      { name: "Netlify", icon: NetlifyIcon },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "GitLab", icon: SiGitlab },
      { name: "Postman", icon: SiPostman },
      { name: "Notion", icon: SiNotion },
      { name: "Figma", icon: SiFigma },
      { name: "JWT", icon: JWTIcon },
    ],
  },
]

export default function SkillsGrid() {
  return (
    <Section id="skills">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">Technical Skills</h2>

      <div className="flex flex-col gap-6">
        {skillCategories.map((category) => (
          <Card
            key={category.title}
            className="gap-0 overflow-hidden rounded-2xl border-border/60 bg-card/80 py-0 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5"
          >
            <CardHeader className="px-4 pb-3 pt-4 sm:px-5 sm:pt-5">
              <CardTitle className="flex items-center gap-2.5 text-base font-semibold tracking-tight sm:text-lg">
                <span aria-hidden="true" className="h-4 w-1 rounded-full bg-primary/70" />
                {category.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
              {/* Responsive grid for better layout */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
                {category.items.map((skill) => (
                  <IconBadge key={skill.name} icon={skill.icon} label={skill.name} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
