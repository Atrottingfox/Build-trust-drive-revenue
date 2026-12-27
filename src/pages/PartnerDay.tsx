import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import BrandDayOffer, { PARTNER_DAY } from './BrandDayOffer';
import PasswordGate from '../components/PasswordGate';
import PartnerDayApply from '../components/PartnerDayApply';

/*
  /partnerday. The Strategy Day a partner sells, kept apart from /brandday and
  /strategyday. Sean, 22 Dec 2026: "the partner offer day needs to be separate",
  "it should be password locked too with Scale".

  A partner sends founders to /partnerday?partner=<slug> with the password.
  Sean pays the partner $5,000 once the payment clears (25 Dec).

  Sean, 27 Dec: "a specific funnel that's explicitly for founders going through the
  associates path", "not the same as the brand day pages i send myself". So the
  founder books the fit call here (PartnerDayApply), Sean approves them, and they
  pay on /partnerday/pay. They never see /builder, the Brand Day invite or /lock-in.

  Sean, 25 Dec, later: the associate's own link (copied from their Hub,
  /partnerday?partner=<slug>&by=<name>) opens the page without the password and
  says who introduced them. Founders never see a password. The plain page still
  asks for Scale.
*/
const STORAGE_KEY = 'partnerday-unlocked';
const SLUG = /^[a-z0-9-]{2,40}$/;

export default function PartnerDay() {
  const { search } = useLocation();
  const [{ partner, by }] = useState(() => {
    const q = new URLSearchParams(search);
    const slug = (q.get('partner') || '').trim().toLowerCase();
    if (!SLUG.test(slug)) return { partner: '', by: '' };
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      /* ignore */
    }
    return { partner: slug, by: (q.get('by') || '').trim().slice(0, 80) };
  });

  return (
    <PasswordGate password="Scale" ignoreCase storageKey={STORAGE_KEY}>
      {by && (
        <div className="bg-[#0B0B0A] px-6 pt-24 pb-3 text-center text-[13px] uppercase tracking-[0.28em] text-[#ECE8E0] md:pt-28">
          Introduced by {by}
        </div>
      )}
      <BrandDayOffer offer={PARTNER_DAY} apply={<PartnerDayApply partner={partner} by={by} />} />
    </PasswordGate>
  );
}
