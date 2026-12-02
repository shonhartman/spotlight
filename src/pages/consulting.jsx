import Head from 'next/head'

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

function Offering({ title, problem, children }) {
  return (
    <Card as="li">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Eyebrow decorate>{problem}</Card.Eyebrow>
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

function ProofPoint({ title, event, children }) {
  return (
    <Card as="li">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Eyebrow decorate>{event}</Card.Eyebrow>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export default function Consulting() {
  return (
    <>
      <Head>
        <title>AI Systems Consulting - Shaun Hartman</title>
        <meta
          name="description"
          content="I build the system around your AI agents so your team gets the speed without the mess: guardrails, written instructions, and sane orchestration."
        />
        <meta name="og:title" content="Shaun Hartman | AI Systems Consulting" />
        <meta name="og:image" content="/shaun-portrait.jpg" />
      </Head>
      <SimpleLayout
        title="AI writes fast. Steering it, checking it, and keeping it safe is the hard part."
        intro="I build the system around your AI agents, so your team gets the speed without the mess. For business owners who want results, and for engineering teams who want the details."
      >
        <div className="space-y-20">
          <Section title="The problem">
            <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                Getting an AI agent to produce work is now cheap. Knowing the
                work is right is not. Teams end up reviewing piles of
                plausible-looking output, repeating the same instructions in
                every chat, and wondering what the agent is allowed to touch.
              </p>
              <p>
                More tools and bigger models don&apos;t fix that. What does is
                the structure around the agent: what it knows, what it can do,
                and how its work gets checked. That&apos;s what I build.
              </p>
            </div>
          </Section>
          <Offerings title="What I build">
            <Offering
              title="Harnesses"
              problem="So your agents stay on track and stay safe"
            >
              The setup around the model: short, human-written context it
              loads as needed, a small set of tools, and permissions the agent
              can&apos;t talk its way past. Safety lives in deny rules,
              pre-tool hooks, CI, budgets, and stop conditions rather than in
              hopeful instructions. On hard tasks, a separate evaluator checks
              the worker&apos;s output.
            </Offering>
            <Offering
              title="Specs and skills"
              problem="So your team stops re-explaining how you work"
            >
              A spec states what must be true: inputs, outputs, edge cases,
              and what is out of scope. A skill captures how your team does a
              repeatable job and loads only when needed, so anyone, human or
              agent, starts from the same page. Instructions alone don&apos;t
              guarantee compliance, so I pair them with hooks and checks that
              do.
            </Offering>
            <Offering
              title="Multi-agent orchestration"
              problem="So you add agents only where they pay off"
            >
              The default is one agent. Several agents help when work splits
              cleanly: read and research in parallel, write in one place.
              Sub-agents gather evidence and one agent decides and acts. Each
              gets least-privilege access, fan-out is capped, and everything
              leaves a shared trace you can inspect.
            </Offering>
          </Offerings>
          <Section title="Before you scale">
            <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                Agents amplify whatever they&apos;re dropped into. A codebase
                with flaky tests or a slow build gets messier faster, so
                build and tests come first. And the real ceiling on how many
                agents you can run is how much output your people can
                actually review. I size the system to that, not to what is
                technically possible.
              </p>
            </div>
          </Section>
          <ProofPoints title="Experience">
            <ProofPoint
              title="Knowledge base and scheduling integration for a small business"
              event="Three New York locations, run remotely"
            >
              Built a knowledge base that answers questions already covered
              in the business&apos;s own documentation, and a scheduling
              integration for the same small business.
            </ProofPoint>
            <ProofPoint
              title="AI systems for software product teams"
              event="Clients and internal systems"
            >
              Day to day, I build the structure around AI agents for software
              teams: a library of reusable skills, agent workflows that take a
              ticket through to a reviewed pull request, and written context
              files that give agents and humans what they need to work
              securely and without mistakes.
            </ProofPoint>
          </ProofPoints>
          <Section title="How it works">
            <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                It starts with a free intro call to understand the problem.
                If it&apos;s a fit, I&apos;ll scope it to your project.
              </p>
            </div>
          </Section>
          <Section title="Get in touch">
            <div className="space-y-6">
              <p className="text-base text-zinc-600 dark:text-zinc-400">
                Tell me how I can make your life easier.
              </p>
              <Button href="mailto:shaunhartman@icloud.com?subject=AI%20Systems%20Consulting%20inquiry">
                Email me
              </Button>
            </div>
          </Section>
        </div>
      </SimpleLayout>
    </>
  )
}
