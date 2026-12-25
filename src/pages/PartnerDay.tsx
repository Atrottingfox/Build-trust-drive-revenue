import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import BrandDayOffer, { PARTNER_DAY } from './BrandDayOffer';
import PasswordGate from '../components/PasswordGate';

/*
  /partnerday. The Strategy Day a partner sells, kept apart from /brandday and
  /strategyday. Sean, 22 Dec 2026: "the partner offer day needs to be separate",
  "it should be password locked too with Scale".

  A partner sends founders to /partnerday?partner=<slug> with the password.
  Applying from here tags the founder partner-day, and /lock-in then charges
  $10,000. Sean pays the partner $5,000 once the payment clears (25 Dec).

  Sean, 25 Dec, later: the associate's own link (copied from their Hub,
  /partnerday?partner=<slug>&by=<name>) opens the page without the password and
  says who introduced them. Founders never see a password. The plain page still
  asks for Scale.
*/
const STORAGE_KEY = 'partnerday-unlocked';
const SLUG = /^[a-z0-9-]{2,40}$/;

export default function PartnerDay() {
  const { search } = useLocation();
  const [by] = useState(() => {
    const q = new URLSearchParams(search);
    if (!SLUG.test((q.get('partner') || '').toLowerCase())) return '';
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      /* ignore */
    }
    return (q.get('by') || '').trim().slice(0, 80);
  });

  return (
    <PasswordGate password="Scale" ignoreCase storageKey={STORAGE_KEY}>
      {by && (
        <div className="bg-[#0B0B0A] px-6 pt-24 pb-3 text-center text-[13px] uppercase tracking-[0.28em] text-[#ECE8E0] md:pt-28">
          Introduced by {by}
        </div>
      )}
      <BrandDayOffer offer={PARTNER_DAY} />
    </PasswordGate>
  );
}
