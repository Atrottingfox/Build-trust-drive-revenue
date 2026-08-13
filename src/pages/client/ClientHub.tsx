import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useParams, Navigate } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import PasswordGate from '../../components/PasswordGate';
import { getClient } from '../../clients';
import { ICONS } from './icons';
import type { ClientConfig, IconCard, SplitHeading } from '../../clients/types';

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">{children}</p>
);

const Heading = ({ heading }: { heading: SplitHeading }) => (
  <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.02em] text-white leading-[1.1] mb-8">
    {heading.title}
    {heading.titleMuted && (
      <>
        <br />
        <span className="text-zinc-500">{heading.titleMuted}</span>
      </>
    )}
  </h2>
);

const Dot = () => <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />;

// Standard icon card used across the output, connective, invisible-hand and
// deliverables grids.
function Card({ card, delay = 0 }: { card: IconCard; delay?: number }) {
  const Icon = ICONS[card.icon];
  return (
    <motion.div
      className="glow-card p-8"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <Icon className="w-5 h-5 text-blue-400 mb-4" />
      <h3 className="text-white font-semibold mb-2">{card.title}</h3>
      <p className="text-zinc-500 text-sm leading-relaxed">{card.description}</p>
    </motion.div>
  );
}

const GLine = () => <div className="gradient-line" />;

export default function ClientHub() {
  const { slug } = useParams();
  const client = slug ? getClient(slug) : undefined;
  if (!client) return <Navigate to="/" replace />;

  const c: ClientConfig = client;

  return (
    <PasswordGate>
      <div className="min-h-screen bg-base">
        <SEO title={c.seoTitle} description={c.seoDescription} path={`/c/${c.slug}`} noIndex />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        {/* HERO */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <div className="max-w-3xl">
                <div className="accent-line mb-8" />
                <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">{c.hero.kicker}</p>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-white leading-[1.05] mb-6">
                  {c.hero.titleLines.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < c.hero.titleLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </h1>
                <p className="text-zinc-300 text-lg md:text-xl leading-relaxed max-w-2xl">{c.hero.sub}</p>
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 01 · GOAL */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.goal.kicker}</Kicker>
              <Heading heading={c.goal.heading} />
              <div className="space-y-4 text-zinc-400 leading-relaxed max-w-3xl">
                {c.goal.paras.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <div className="max-w-3xl mt-12 space-y-4">
                {c.goal.steps.map((s, i) => (
                  <p key={i} className="text-zinc-300 font-medium leading-relaxed">
                    <span className="text-zinc-500">{s.n}</span> {s.text}
                  </p>
                ))}
              </div>
              <div className="max-w-3xl mt-12">
                <p className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] text-white leading-[1.15]">
                  {c.goal.closerLead}
                  <br />
                  <span className="text-blue-400">{c.goal.closerAccent}</span>
                </p>
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 02 · CHALLENGE */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.challenge.kicker}</Kicker>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.02em] text-white leading-[1.1] mb-12">
                {c.challenge.heading.title}
                {c.challenge.heading.titleMuted && (
                  <>
                    <br />
                    <span className="text-zinc-500">{c.challenge.heading.titleMuted}</span>
                  </>
                )}
              </h2>

              <div className="glow-card p-8 md:p-10 mb-10 max-w-3xl">
                <ul className="space-y-4 mb-6">
                  {c.challenge.proof.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                      <span className="text-white text-lg leading-relaxed font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-zinc-500 text-sm italic pl-8">{c.challenge.proofNote}</p>
              </div>

              <p className="text-zinc-300 text-base leading-relaxed max-w-3xl mb-10 font-medium">{c.challenge.body}</p>

              <div className="glow-card border-blue-500/20 p-8 max-w-3xl">
                <p className="text-blue-400 font-semibold text-sm mb-3">{c.challenge.gapLabel}</p>
                <p className="text-white text-base leading-relaxed font-medium">{c.challenge.gap}</p>
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 03 · OPPORTUNITY */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.opportunity.kicker}</Kicker>
              <Heading heading={c.opportunity.heading} />
              <div className="space-y-5 text-zinc-400 leading-relaxed max-w-3xl mb-16">
                {c.opportunity.intro.map((p, i) => (
                  <p key={i} className={p.strong ? 'text-zinc-300 font-medium' : undefined}>{p.text}</p>
                ))}
              </div>

              <Kicker>{c.opportunity.successKicker}</Kicker>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] text-white leading-[1.1] mb-10">
                {c.opportunity.successTitle}
              </h3>
              <ul className="space-y-4 max-w-3xl mb-10">
                {c.opportunity.success.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                    <span className="text-zinc-300 text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-2 text-zinc-300 leading-relaxed max-w-3xl font-medium">
                {c.opportunity.closers.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 04 · DIAGNOSTIC */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.diagnostic.kicker}</Kicker>
              <Heading heading={c.diagnostic.heading} />
              <div className="grid md:grid-cols-3 gap-6">
                <div className="glow-card p-8">
                  <Check className="w-5 h-5 text-blue-400 mb-4" />
                  <p className="text-white font-semibold text-base mb-4">Strengths</p>
                  <ul className="space-y-3">
                    {c.diagnostic.strengths.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Dot />
                        <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glow-card p-8">
                  {React.createElement(ICONS.Compass, { className: 'w-5 h-5 text-blue-400 mb-4' })}
                  <p className="text-white font-semibold text-base mb-4">Gaps</p>
                  <ul className="space-y-3">
                    {c.diagnostic.gaps.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Dot />
                        <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glow-card p-8">
                  {React.createElement(ICONS.Zap, { className: 'w-5 h-5 text-blue-400 mb-4' })}
                  <p className="text-white font-semibold text-base mb-4">{c.diagnostic.opportunitiesLabel}</p>
                  <ul className="space-y-3">
                    {c.diagnostic.opportunities.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Dot />
                        <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 05 · THE 90 DAY PLAN */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.plan.kicker}</Kicker>
              <Heading heading={c.plan.heading} />
              <p className="text-zinc-400 leading-relaxed max-w-3xl mb-12">{c.plan.intro}</p>

              <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-4">{c.plan.outputsLabel}</p>
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {c.plan.outputs.map((card, i) => <Card key={i} card={card} delay={i * 0.06} />)}
              </div>

              <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-4">{c.plan.connectiveLabel}</p>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {c.plan.connective.map((card, i) => <Card key={i} card={card} delay={i * 0.06} />)}
              </div>

              <div className="glow-card border-blue-500/20 p-6 mb-16 max-w-3xl">
                <p className="text-white text-sm leading-relaxed font-medium">{c.plan.closer}</p>
              </div>

              <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-4">{c.plan.phasesLabel}</p>
              <div className="space-y-8">
                {c.plan.phases.map((phase, i) => (
                  <div key={i} className="glow-card p-8 md:p-10">
                    <div className="flex items-center gap-3 mb-4">
                      <p className="font-display text-4xl md:text-5xl font-extrabold text-zinc-800 tracking-tight">{phase.num}</p>
                      <div>
                        <p className="text-zinc-600 text-xs uppercase tracking-widest">{phase.meta}</p>
                        <h3 className="font-display text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-white leading-[1.1]">{phase.title}</h3>
                      </div>
                    </div>
                    <div className="space-y-4 text-zinc-400 text-sm leading-relaxed mb-6">
                      {phase.paras.map((p, j) => <p key={j}>{p}</p>)}
                    </div>
                    {phase.byEnd && phase.byEnd.length > 0 && (
                      <>
                        <p className="text-zinc-500 text-xs uppercase tracking-widest mb-3">{phase.byEndLabel}</p>
                        <ul className="space-y-2">
                          {phase.byEnd.map((item, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <Dot />
                              <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 06 · STRATEGIC RISK */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.risk.kicker}</Kicker>
              <Heading heading={c.risk.heading} />
              <div className="space-y-5 text-zinc-400 leading-relaxed max-w-3xl mb-10">
                {c.risk.intro.map((p, i) => (
                  <p key={i} className={p.strong ? 'text-zinc-300 font-medium' : undefined}>{p.text}</p>
                ))}
              </div>
              <ul className="space-y-3 max-w-3xl mb-10">
                {c.risk.points.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {React.createElement(ICONS.AlertCircle, { className: 'w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0', strokeWidth: 2.5 })}
                    <span className="text-zinc-300 text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="glow-card border-blue-500/20 p-8 max-w-3xl">
                <p className="text-blue-400 font-semibold text-sm mb-3">{c.risk.firstGoalLabel}</p>
                <p className="text-white text-base leading-relaxed font-medium">{c.risk.firstGoal}</p>
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 07 · INVISIBLE HAND */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.invisibleHand.kicker}</Kicker>
              <Heading heading={c.invisibleHand.heading} />
              <p className="text-zinc-400 leading-relaxed max-w-3xl mb-10">{c.invisibleHand.intro}</p>
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                {c.invisibleHand.cards.map((card, i) => <Card key={i} card={card} delay={i * 0.06} />)}
              </div>
              <div className="space-y-5 text-zinc-300 leading-relaxed max-w-3xl">
                {c.invisibleHand.closers.map((p, i) => (
                  <p key={i} className={p.strong ? 'font-medium' : undefined}>{p.text}</p>
                ))}
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 08 · DELIVERABLES */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.deliverables.kicker}</Kicker>
              <Heading heading={c.deliverables.heading} />
              <p className="text-zinc-400 leading-relaxed max-w-3xl mb-12">{c.deliverables.intro}</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {c.deliverables.items.map((card, i) => <Card key={i} card={card} delay={i * 0.05} />)}
              </div>
              {c.deliverables.footnote && (
                <div className="mt-10 p-6 bg-surface border border-zinc-800/50 rounded-2xl max-w-3xl">
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {c.deliverables.footnote.text}{' '}
                    <a href={c.deliverables.footnote.linkHref} className="text-blue-400 hover:text-blue-300 transition-colors">
                      {c.deliverables.footnote.linkLabel}
                    </a>
                  </p>
                </div>
              )}
            </Section>
          </div>
        </section>

        <GLine />

        {/* 09 · HOW WE WORK */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.howWeWork.kicker}</Kicker>
              <Heading heading={c.howWeWork.heading} />
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="glow-card p-8">
                  {React.createElement(ICONS.Shield, { className: 'w-5 h-5 text-blue-400 mb-4' })}
                  <p className="text-blue-400 font-semibold text-sm mb-4">{c.howWeWork.myRoleLabel}</p>
                  <ul className="space-y-3">
                    {c.howWeWork.myRole.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1 h-1 rounded-full bg-zinc-600 mt-2 flex-shrink-0" />
                        <span className="text-zinc-400 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glow-card p-8">
                  {React.createElement(ICONS.Users, { className: 'w-5 h-5 text-blue-400 mb-4' })}
                  <p className="text-blue-400 font-semibold text-sm mb-4">{c.howWeWork.teamRoleLabel}</p>
                  <ul className="space-y-3">
                    {c.howWeWork.teamRole.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1 h-1 rounded-full bg-zinc-600 mt-2 flex-shrink-0" />
                        <span className="text-zinc-400 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">{c.howWeWork.eventsKicker}</p>
              <div className="glow-card p-8 mb-12 max-w-3xl">
                <p className="text-zinc-400 leading-relaxed mb-5">{c.howWeWork.eventsIntro}</p>
                <ul className="space-y-3 mb-5">
                  {c.howWeWork.events.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Dot />
                      <span className="text-zinc-300 text-base leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-zinc-300 text-sm leading-relaxed font-medium">{c.howWeWork.eventsCloser}</p>
              </div>

              <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">{c.howWeWork.cadenceKicker}</p>
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {c.howWeWork.cadence.map((card, i) => (
                  <div key={i} className="glow-card p-8">
                    <p className="text-blue-400 font-semibold text-sm mb-1">{card.label}</p>
                    <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">{card.meta}</p>
                    {card.body && <p className="text-zinc-300 text-sm leading-relaxed">{card.body}</p>}
                    {card.items && (
                      <ul className="space-y-2">
                        {card.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <Dot />
                            <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 10 · BOUNDARIES */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.boundaries.kicker}</Kicker>
              <Heading heading={c.boundaries.heading} />
              <p className="text-zinc-400 leading-relaxed max-w-3xl mb-10">{c.boundaries.intro}</p>
              <div className="glow-card p-8 md:p-10 max-w-3xl">
                <ul className="space-y-5">
                  {c.boundaries.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <X className="w-5 h-5 text-zinc-500 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                      <span className="text-zinc-300 text-base leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* 11 · DAY 90 DECISION */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Section>
              <Kicker>{c.day90.kicker}</Kicker>
              <Heading heading={c.day90.heading} />
              <p className="text-zinc-400 leading-relaxed max-w-3xl mb-10">{c.day90.intro}</p>
              <div className="space-y-6 mb-10">
                {c.day90.choices.map((choice, i) => {
                  const Icon = ICONS[choice.icon];
                  return (
                    <motion.div
                      key={i}
                      className="glow-card p-8"
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                        <div className="flex-shrink-0 mb-3 md:mb-0">
                          <p className="font-display text-4xl md:text-5xl font-extrabold text-zinc-800 tracking-tight">{choice.num}</p>
                        </div>
                        <div className="flex-1">
                          <Icon className="w-5 h-5 text-blue-400 mb-3" />
                          <h3 className="text-white font-semibold text-lg mb-2">{choice.title}</h3>
                          <p className="text-zinc-400 text-sm leading-relaxed">{choice.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Section>
          </div>
        </section>

        <GLine />

        {/* CTA */}
        <section className="py-24 md:py-32">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <Section>
              <div className="accent-line mx-auto mb-10" />
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.02em] text-white mb-4 leading-[1.1]">
                {c.cta.heading}
              </h2>
              {c.cta.lines.map((line, i) =>
                i === 0 ? (
                  <p key={i} className="text-zinc-500 italic mb-6 leading-relaxed">{line.text}</p>
                ) : (
                  <p key={i} className={`text-zinc-400 leading-relaxed ${i === c.cta.lines.length - 1 ? 'mb-10' : 'mb-3'}`}>{line.text}</p>
                )
              )}
              <a
                href={c.cta.buttonHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-zinc-100 transition-colors shadow-[0_0_30px_-5px_rgba(255,255,255,0.12)]"
              >
                {c.cta.buttonLabel}
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-zinc-600 text-sm mt-6">{c.cta.subnote}</p>
              {c.cta.notesHref && (
                <p className="text-zinc-600 text-sm mt-8">
                  <a href={c.cta.notesHref} className="text-blue-400 hover:text-blue-300 transition-colors">
                    {c.cta.notesLabel}
                  </a>
                </p>
              )}
            </Section>
          </div>
        </section>

        <Footer />
      </div>
    </PasswordGate>
  );
}
