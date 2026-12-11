import { ArrowUpRight } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiGmail, SiUpwork, SiWhatsapp } from 'react-icons/si'
import { profile } from '@/lib/portfolio-data'

const contactLinks = [
  { label: 'Email', handle: profile.email, href: profile.links.email, external: false, Logo: SiGmail },
  { label: 'LinkedIn', handle: 'in/fardin-haider', href: profile.links.linkedin, external: true, Logo: FaLinkedin },
  { label: 'WhatsApp', handle: 'Message me directly', href: profile.links.whatsapp, external: true, Logo: SiWhatsapp },
  { label: 'GitHub', handle: 'fardin-haider', href: profile.links.github, external: true, Logo: SiGithub },
  { label: 'Upwork', handle: 'Workflow automation', href: profile.links.upwork, external: true, Logo: SiUpwork },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-sm text-primary">Contact</p>
          <h2 id="contact-title" className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Have a repetitive task that should run itself?
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {"I'm open to scoped automation work, student tech teams and internship conversations."}
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {contactLinks.map((link) => {
            const { Logo } = link
            return (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group flex h-full flex-col gap-6 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <span className="flex items-center justify-between">
                  <Logo
                    className="size-6 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                  {link.external && (
                    <ArrowUpRight
                      className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">{link.label}</span>
                  <span className="font-mono text-xs break-words text-muted-foreground">
                    {link.handle.includes('@') ? (
                      <>
                        {link.handle.split('@')[0]}@<wbr />
                        {link.handle.split('@')[1]}
                      </>
                    ) : (
                      link.handle
                    )}
                  </span>
                </span>
              </a>
            </li>
            )
          })}
        </ul>
      </div>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-6 font-mono text-xs text-muted-foreground md:flex-row md:px-8">
          <span>
            {'© 2026 '}
            {profile.name}
          </span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </section>
  )
}
