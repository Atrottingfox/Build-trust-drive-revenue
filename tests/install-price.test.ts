import { describe, it, expect } from "vitest";
import { STEPS, brisbaneMonth, installCents, splitTwo, totalCents } from "../netlify/functions/_installPrice";

/* Sean, 22 Dec 2026: day included, $15k in January (so $10k after the day), and a
   partner's founder pays $10k more whatever the month. The monthly steps are not
   switched on until the agreement states the price (see _installPrice.ts). */
describe("90 day price", () => {
  it("charges $10,000 after the day now, in two $5,000 payments", () => {
    const jan = new Date("2027-01-15T02:00:00Z");
    expect(totalCents(jan)).toBe(1_500_000);
    expect(splitTwo(installCents(jan))).toEqual([500_000, 500_000]);
  });

  it("charges a partner's founder $10,000 more whatever the month", () => {
    expect(installCents(new Date("2027-06-01T02:00:00Z"), true)).toBe(1_000_000);
  });

  it("keeps the steps off until the agreement states the price", () => {
    expect(STEPS).toEqual([]);
    expect(totalCents(new Date("2027-05-01T02:00:00Z"))).toBe(1_500_000);
  });

  it("uses Brisbane's month, not UTC's", () => {
    /* 31 Jan 15:00 UTC is 1 Feb 01:00 in Brisbane. */
    expect(brisbaneMonth(new Date("2027-01-31T15:00:00Z"))).toBe("2027-02");
  });

  it("splits odd amounts in whole dollars, first payment the larger", () => {
    expect(splitTwo(1_500_100)).toEqual([750_100, 750_000]);
  });
});
