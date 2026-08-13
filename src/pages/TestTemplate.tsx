import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import PasswordGate from '../components/PasswordGate';

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const Divider = () => <div className="gradient-line" />;

// The same engagement, reduced to one path. Pulled from the full Undeniable
// Next Steps page: Clarity is the leak (scored 3), and the 90 day roadmap
// collapses into three plain moves. Everything else becomes a hub link.
const STEPS = [
  {
    tag: 'First',
    title: 'Lock clarity.',
    action: 'Refine the brand voice, sharpen the positioning, swap the bio and pinned posts. A stranger lands and knows who it is for in one read.',
    when: 'Weeks 1 to 4',
  },
  {
    tag: 'Next',
    title: 'Go live.',
    action: 'Ship the character video and put the 5 lead magnets live with their landing pages.',
    when: 'By end of week 4',
  },
  {
    tag: 'Then',
    title: 'Run the engine.',
    action: 'Shoot Mon and Wed short form, Fri longform. Ship the Public VSL and run the 6 week longform rotation.',
    when: 'Ongoing',
  },
];

export default function TestTemplate() {
  return (
    <PasswordGate>
      <div className="min-h-screen bg-base">
        <SEO
          title="Test Template · Next Step"
          description="One leak. Three moves. Everything else in the hub."
          path="/testtemplate"
          noIndex
        />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        {/* HERO */}
        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <Reveal>
              <div className="accent-line mb-8" />
              <p className="text-[12px] font-medium text-zinc-500 uppercase tracking-widest mb-5">Rhys · your next step</p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] text-white leading-[1.05] mb-8">
                Do
                <br />
                <span className="text-blue-400">this.</span>
              </h1>
              <p className="text-zinc-300 text-[16px] md:text-[18px] leading-relaxed max-w-2xl">
                One leak. Clarity scored a 3. Your profile does not tell the right person they are in the right place. Everything else is already strong. Fix this and the attention you already have starts converting.
              </p>
            </Reveal>
          </div>
        </section>

        <Divider />

        {/* THE PATH */}
        <section className="py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="space-y-4">
              {STEPS.map((s) => (
                <Reveal key={s.tag}>
                  <div className="rounded-2xl border border-zinc-800 bg-elevated/40 p-7 md:p-9">
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="font-display text-[13px] font-extrabold text-blue-400 uppercase tracking-widest">{s.tag}</span>
                      <span className="text-[12px] font-medium text-zinc-500 uppercase tracking-widest">{s.when}</span>
                    </div>
                    <h2 className="font-display text-[26px] md:text-[32px] font-extrabold text-white tracking-[-0.02em] mb-3">{s.title}</h2>
                    <p className="text-zinc-300 text-[15px] md:text-[16px] leading-relaxed max-w-2xl">{s.action}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* THE HUB · everything else, available, not in front */}
        <section className="py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <Reveal>
              <a href="/undeniablenextsteps" className="group block rounded-2xl border border-zinc-800 bg-elevated/40 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-colors p-7 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-blue-300 text-[11px] uppercase tracking-widest font-semibold mb-2">Everything else lives here</p>
                    <h3 className="font-display text-[20px] md:text-[24px] font-extrabold text-white mb-2">Your hub</h3>
                    <p className="text-zinc-400 text-[14px] leading-relaxed max-w-xl">Brand workbook, content formula, pillars, formats, environments, hooks, operations, the full 90 day roadmap. It is all there when you want it. You do not need any of it to start.</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-zinc-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </div>
              </a>
            </Reveal>
          </div>
        </section>

        <Footer />
      </div>
    </PasswordGate>
  );
}
