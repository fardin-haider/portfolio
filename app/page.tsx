import { About } from '@/components/portfolio/about'
import { AcademicWork } from '@/components/portfolio/academic-work'
import { Automations } from '@/components/portfolio/automations'
import { Contact } from '@/components/portfolio/contact'
import { EducationLearning } from '@/components/portfolio/education-learning'
import { Experience } from '@/components/portfolio/experience'
import { FlagshipProject } from '@/components/portfolio/flagship-project'
import { Hero } from '@/components/portfolio/hero'
import { SiteHeader } from '@/components/portfolio/site-header'
import { Skills } from '@/components/portfolio/skills'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <FlagshipProject />
        <Automations />
        <AcademicWork />
        <Skills />
        <Experience />
        <EducationLearning />
      </main>
      <Contact />
    </>
  )
}
