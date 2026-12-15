import Footer from '../components/Footer';
import SEO from '../components/SEO';
import PasswordGate from '../components/PasswordGate';
import { PositioningTen } from '../components/PositioningTen';

/*
  The Positioning 10 (Sean, 15 Dec 2026). The positioning tab of /tom, pulled out as an
  exercise anyone can run: the same frame (category, idea, mechanism), the same ten pieces,
  the same core statement shape, with a short example and a box to fill in your own.

  The example throughout is Tom's positioning, in the words on /tom (Sean, 15 Dec: use Tom
  as the example). The story example is a short cut of his, on purpose.

  Answers are kept in this browser only (localStorage). Nothing is sent anywhere.
  The pieces, example and form live in components/PositioningTen.tsx (shared with /brandon).
*/

export default function Positioning() {
  return (
    <PasswordGate password="scale" ignoreCase storageKey="positioning-unlocked">
      <div className="min-h-screen bg-base">
        <SEO title="The Positioning 10" description="The ten pieces of positioning." path="/positioning" noIndex />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        <section className="pt-32 pb-10 md:pt-40 md:pb-12">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">The Authority Engine</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08]">
              Positioning.
              <br />
              <span className="text-zinc-500">10 pieces</span>
            </h1>
          </div>
        </section>

        <PositioningTen />

        <div className="gradient-line" />
        <Footer />
      </div>
    </PasswordGate>
  );
}
