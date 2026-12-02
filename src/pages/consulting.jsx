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
        title="You have the AI tools. Now make them useful."
        intro="So you bought the tools. Congrats to the AI companies, their bottom line just got better. What about yours? I help small and mid-sized businesses find where AI really saves time, set it up so it's safe, and get your people using it effectively."
      >
        <div className="space-y-20">
          <Section title="The problem">
            <div className="space-y-6 text-sm text-zinc-600 dark:text-zinc-400">
              <p>
                Everyone is &quot;using AI,&quot; very few understand how to
                maximize it. Most are just burning tokens, which is great for
                providers but maybe not so much for you. I&apos;m seeing a lot
                of companies handing out a premium AI seat, and their team
                members use it to make a grocery list. You&apos;ve got a
                rocket ship used as a shopping cart.
              </p>
              <p>
                Or your team hits a wall and assumes the fix is more tools or
                a bigger subscription. It usually isn&apos;t. You need AI that
                knows your business, a few clear rules, and a plan for the
                work it should and shouldn&apos;t do. That&apos;s what I set
                up. A few hours of my time can save your team money, hours,
                and headaches, without an AI bill that keeps growing.
              </p>
            </div>
          </Section>
          <Offerings title="How I help">
            <Offering title="Teach it your business">
              So you stop getting generic answers and confused agents. AI is
              only as useful as what it knows about your business. I can
              help you organize documents, policies, and processes to become
              a strong harness that gets AI working like you want it to. I
              can also coordinate your team to reduce friction and boost
              productivity around these tools.
            </Offering>
            <Offering title="Show me how your team works">
              So good results are repeatable. A prompt might work once and
              not the next time, and when one person finds a good one it
              usually stays with them. A skill works every time, and it
              informs itself before it does anything. I build skills your
              whole team shares. For one product team, I built a suite that
              pulls business decisions out of meeting transcripts and adds
              them to the business rules automatically, so everyone&apos;s
              context stays current. Another set takes over repetitive QA
              checks, so people spend their effort where a human is actually
              appreciated. Whether it&apos;s answering customers,
              scheduling, or writing up a report, new hires get up to speed
              faster, and the work stays consistent no matter who does it.
            </Offering>
            <Offering title="Set clear limits">
              So you can trust it. People get nervous about letting AI do
              real work, and they should. I set up what it can do on its own,
              what needs a person&apos;s approval, and what it never touches.
              Anything important gets checked before it goes out. Your team
              works faster and you stay in control.
            </Offering>
            <Offering title="Know where to use it, and where not to">
              So you spend effort where it pays. Not every task is worth
              automating. I help you pick the repetitive, time-eating work
              that is, and leave the rest alone. Start with one painful
              problem, prove it works, then add more. More AI agents
              aren&apos;t helpful if your people can&apos;t check what they
              produce. You
              just get a firehose and one guy with a Dixie cup.
            </Offering>
          </Offerings>
          <ProofPoints title="Experience">
            <ProofPoint title="Scheduling, a knowledge base, and email triage for a small business owner">
              An owner running three New York locations remotely was holding
              too much in her head. I started with a company-wide custom agent
              that answers staff questions from her detailed instruction
              manuals, so she doesn&apos;t have to answer them again and
              again and again. The bigger win was scheduling: a tool that handles a
              crew of part-time workers, covers shift changes and
              reschedules, and builds the week around everything that needs
              doing and the usual customer traffic. I also built a tool that
              surfaces the important emails as they arrive, so her inbox
              stops overwhelming her. Her work runs smoother, and she no
              longer has to keep all of it in her head.
            </ProofPoint>
            <ProofPoint title="AI systems inside an agency building for enterprise clients">
              I work in an elite agency that builds products for enterprise
              clients, and I help pioneer how our teams use AI. I&apos;ve been
              a major contributor to the shared knowledge our teams work
              from. Strong instructions, workflows, and guardrails that boost
              our velocity through the roof. Clients hire our teams because we
              know how to set up the system, and next to the engineers we
              work alongside, we&apos;re at the top for performance and
              speed. By the time we send the post-meeting &quot;next
              steps&quot; email, the next steps are done.
            </ProofPoint>
          </ProofPoints>
          <Section title="How it works">
            <div className="space-y-6 text-sm text-zinc-600 dark:text-zinc-400">
              <p>
                It starts with a free intro call to understand the problem.
                If it&apos;s a fit, I&apos;ll scope it to your project.
              </p>
              <p>
                If what you need is an engineer for your codebase, not AI
                tooling, see the{' '}
                <Link
                  href="/engineering"
                  className="text-zinc-800 underline dark:text-zinc-100"
                >
                  engineering page
                </Link>
                .
              </p>
            </div>
          </Section>
          <Section title="Get in touch">
            <div className="space-y-6">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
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
