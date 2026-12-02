import Head from 'next/head'
import Link from 'next/link'

import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'
import { Button } from '@/components/Button'

function Offerings({ children, ...props }) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Offering({ title, children }) {
  return (
    <Card as="li">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

function ProofPoints({ children, ...props }) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function ProofPoint({ title, children }) {
  return (
    <Card as="li">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export default function Engineering() {
  return (
    <>
      <Head>
        <title>Engineering - Shaun Hartman</title>
        <meta
          name="description"
          content="Fixed-scope engineering packages for agencies, fractional CTOs and small SaaS teams: a codebase diagnostic, a legacy rescue sprint, an accessibility and page speed pass, and a fractional tech lead."
        />
        <meta name="og:title" content="Shaun Hartman | Engineering" />
        <meta name="og:image" content="/shaun-portrait.jpg" />
      </Head>
      <SimpleLayout
        title="Engineering help with a set scope and a set number of hours."
        intro="So your team has a backlog that keeps growing, a codebase nobody wants to touch, or a project that needs one more senior engineer. I'm a full-stack engineer (React, Next.js, TypeScript, Node) with about ten years of agency work. I offer four packages, each with a defined scope, so you know what you get and how many hours it takes before we start."
      >
        <div className="space-y-20">
          <Section title="Who this is for">
            <div className="space-y-6 text-sm text-zinc-600 dark:text-zinc-400">
              <p>
                Agencies that are full and need someone who can pick up a
                project without a long ramp-up. Fractional CTOs and technical
                founders who want another pair of hands on the code. Small
                SaaS teams sitting on a codebase they inherited or outgrew.
              </p>
              <p>
                I work mostly in JavaScript, TypeScript, React, Next.js and
                Node. I also work with Express, Firebase, Postgres and
                Supabase, and in WordPress, WooCommerce, Shopify and
                Webflow, which is where a lot of agency work lives.
              </p>
            </div>
          </Section>
          <Offerings title="The packages">
            <Offering title="Codebase and architecture diagnostic">
              So you know what you have before you decide what to do with
              it. I read the code, run it, and look at how it is built and
              deployed. You get a written summary of how the system fits
              together, where it is fragile, and a prioritized list of what
              to fix first. About 10&ndash;15 hours of work over a week.
            </Offering>
            <Offering title="Legacy rescue and stabilization sprint">
              So a codebase that keeps breaking becomes one you can ship
              from. Focused time on the worst problems: the bugs that keep
              coming back, the deploy that makes everyone nervous, the
              module nobody understands. We pick the targets up front and
              I tell you what I changed as I go. About 25&ndash;40 hours of
              work over 2&ndash;4 weeks.
            </Offering>
            <Offering title="Accessibility and Core Web Vitals pass">
              So your site works for everyone who visits it and doesn&apos;t
              make them wait. I audit against WCAG and fix what I find. Then
              I measure page speed with Core Web Vitals, fix the biggest
              items, and measure again. Accessibility comes first.
              About 20&ndash;35 hours of work over 2&ndash;4 weeks.
            </Offering>
            <Offering title="Fractional tech lead">
              So your team has someone setting standards without a
              full-time hire. Up to about 10 hours a week: code review and
              mentoring through review, PR and QA standards, deploy
              discipline, and covering when your lead is out. It runs for
              as long as it helps.
            </Offering>
          </Offerings>
          <ProofPoints title="Experience">
            <ProofPoint title="Rescuing a struggling B2B platform for equipment dealers">
              The platform had a long bug backlog. I cleared the backlog,
              rebuilt the platform, and helped architect a configurator.
            </ProofPoint>
            <ProofPoint title="De facto tech lead on agency client teams">
              On client teams at an agency, I led as de facto tech lead. I
              set PR and QA standards, ran peer review, kept deploy windows
              disciplined, and covered for leads who were out. It was never
              my title. It was the work that needed doing.
            </ProofPoint>
            <ProofPoint title="Keeping a legal-AI client's production site steady">
              I stabilized the production site through a busy deploy window
              with hotfixes, and reviewed code with accessibility in mind.
            </ProofPoint>
          </ProofPoints>
          <Section title="How it works">
            <div className="space-y-6 text-sm text-zinc-600 dark:text-zinc-400">
              <p>
                It starts with a free intro call to understand the problem.
                If it&apos;s a fit, I&apos;ll scope it and give you a fixed
                price and a schedule for the package.
              </p>
              <p>
                If what you need is AI tooling set up for your team, that
                lives on the{' '}
                <Link
                  href="/consulting"
                  className="text-zinc-800 underline dark:text-zinc-100"
                >
                  consulting page
                </Link>
                .
              </p>
            </div>
          </Section>
          <Section title="Get in touch">
            <div className="space-y-6">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Tell me what you&apos;re stuck on.
              </p>
              <Button href="mailto:shaunhartman@icloud.com?subject=Engineering%20inquiry">
                Email me
              </Button>
            </div>
          </Section>
        </div>
      </SimpleLayout>
    </>
  )
}
