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
          content="Your team has AI tools and no clear plan. I help businesses figure out where AI actually helps, set it up safely, and get people using it."
        />
        <meta name="og:title" content="Shaun Hartman | AI Systems Consulting" />
        <meta name="og:image" content="/shaun-portrait.jpg" />
      </Head>
      <SimpleLayout
        title="You have the AI tools. Now make them actually useful."
        intro="Most teams I talk to bought the tools and aren't sure what to do next. I help small and mid-sized businesses find where AI really saves time, set it up so it's safe, and get your people using it."
      >
        <div className="space-y-20">
          <Section title="The problem">
            <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                Everyone is told to &quot;use AI,&quot; and almost no one is
                told how. So people try a chatbot, get a mixed result, and go
                back to doing it the old way. Or they do use it, everyone
                does it differently, and nobody is sure what&apos;s safe to
                paste in.
              </p>
              <p>
                You don&apos;t need more tools or a bigger subscription. You
                need AI that knows your business, a few clear rules, and a
                plan for the work it should and shouldn&apos;t do. That&apos;s
                what I set up.
              </p>
            </div>
          </Section>
          <Offerings title="How I help">
            <Offering
              title="Teach it your business"
              problem="So you stop getting generic answers"
            >
              AI is only as useful as what it knows about you. I gather your
              documents, policies, and how you actually do things into one
              place the AI can use, so it answers like someone who works
              there. Your whole team uses the same source, so everyone gets
              the same answer.
            </Offering>
            <Offering
              title="Write down how your team works"
              problem="So good results are repeatable"
            >
              When one person finds a prompt that works, it usually stays in
              their head. I turn your best ways of doing things into short,
              shared instructions anyone can use, whether that&apos;s
              answering customers, scheduling, or writing up a report. New
              hires get up to speed faster, and the work looks the same no
              matter who does it.
            </Offering>
            <Offering
              title="Set clear limits"
              problem="So you can trust it"
            >
              People get nervous about letting AI do real work, and they
              should. I set up what it can do on its own, what needs a
              person&apos;s approval, and what it never touches. Anything
              important gets checked before it goes out. Your team works
              faster and you stay in control.
            </Offering>
            <Offering
              title="Know where to use it, and where not to"
              problem="So you spend effort where it pays"
            >
              Not every task is worth automating. I help you pick the
              repetitive, time-eating work that is, and leave the rest alone.
              Start with one painful problem, prove it works, then add more.
              Adding more AI doesn&apos;t help if your people can&apos;t keep
              up with checking what it produces.
            </Offering>
          </Offerings>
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
              Day to day, I help software teams use AI agents safely and well:
              shared written instructions, reusable workflows, and guardrails
              that keep people and agents on the same page and working
              without mistakes.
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
