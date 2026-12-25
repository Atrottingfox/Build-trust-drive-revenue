import BrandDayOffer, { PARTNER_DAY } from './BrandDayOffer';
import PasswordGate from '../components/PasswordGate';

/*
  /partnerday. The Strategy Day a partner sells, kept apart from /brandday and
  /strategyday. Sean, 22 Dec 2026: "the partner offer day needs to be separate",
  "it should be password locked too with Scale".

  A partner sends founders to /partnerday?partner=<slug> with the password.
  Applying from here tags the founder partner-day, and /lock-in then charges
  $10,000. Sean pays the partner $5,000 once the payment clears (25 Dec).
*/
export default function PartnerDay() {
  return (
    <PasswordGate password="Scale" ignoreCase storageKey="partnerday-unlocked">
      <BrandDayOffer offer={PARTNER_DAY} />
    </PasswordGate>
  );
}
