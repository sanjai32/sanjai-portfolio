import { useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectComparison from './ProjectComparison'
import CaseStudy from './caseStudy/CaseStudy'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { SectionGlow } from './ui/Ambient'
import { projects } from '../data/projects'

export default function Projects() {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-pad relative">
      <SectionGlow tone="cyan" className="right-[-10%] top-[6%] h-[52vh] w-[52vh]" />
      <SectionGlow tone="violet" className="left-[-10%] bottom-[10%] h-[52vh] w-[52vh]" />

      <div className="shell relative">
        <SectionHeading
          index="05"
          eyebrow="Featured Projects"
          title="Four systems,"
          accentWord="all in real use."
          lede="A face-verified IT asset system, an AI-assisted assessment platform, a multi-tenant court case automation platform, and a document-processing platform on web and mobile. Open any one for the full architecture."
          accent="cyan"
        />

        <div className="mt-14 space-y-6 lg:space-y-8">
          {projects.map((project, i) => (
            <Reveal key={project.id} from="up" amount={0.12} delay={i * 0.04}>
              <ProjectCard project={project} onOpen={setOpenId} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <ProjectComparison onOpen={setOpenId} />
      </div>

      <CaseStudy projectId={openId} onClose={() => setOpenId(null)} />
    </section>
  )
}
