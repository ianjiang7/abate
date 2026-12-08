// Fixed $9 pricing. Retired offers remain readable for historical cases and reporting.
// No checkout or payment collection during the pilot.

export type PriceArm = {
  /** Stored on the case and sent to PostHog as price_arm. */
  id: string;
  /** How often it's shown, relative to the others. 0 = retired. */
  weight: number;
  /** Short name for the team page. */
  label: string;
  /** The price line on the card. */
  line: string;
  /** The Buy button. 28 characters or fewer so it fits on one line at 375px. */
  button: string;
};

export const PRICE_ARMS: readonly PriceArm[] = [
  { id: "p29", weight: 0, label: "$29", line: "$29 one time, for this repair", button: "Buy now" },
  { id: "p9", weight: 1, label: "$9", line: "$9 one time, for this repair", button: "Buy now" },
  { id: "p49", weight: 0, label: "$49", line: "$49 one time, for this repair", button: "Buy now" },
  { id: "p19", weight: 0, label: "$19", line: "$19 one time, for this repair", button: "Buy now" },
  { id: "p29_fixed", weight: 0, label: "$29 once fixed", line: "$29, only once your repair is fixed", button: "Buy now" },
];

export const FULL_PLAN_PRICE = PRICE_ARMS.find((arm) => arm.id === "p9")!;

export const PRICE_COPY = {
  title: "Get the whole follow-up plan",
  subtitle: "The reminder, formal notice and 311 guide that follow your first letter, written and timed for you.",
  body: "You send each letter from your own email in one tap. We write and time them.",
  heat311: "No heat or hot water? You can file a free 311 complaint now, any time.",
  free: "Just the free first letter",
  bought: "The full follow-up plan is $9 per repair. During the pilot, it is free and nothing was charged.",
  /** On the price step after Back, once the free letter was picked. */
  freePicked: "You picked the free first letter.",
  /** Shown once they pick the free letter (it can't be undone either), so they know what they'll get. */
  freeChosen: "Your free plan includes the estimate and first letter only. You can unlock the full plan from your case page later.",
} as const;

/** Whether this is one of our arm ids, retired or not. */
export function isPriceArmId(v: unknown): v is string {
  return PRICE_ARMS.some((a) => a.id === v);
}

export function priceArmById(id?: string | null): PriceArm | null {
  return PRICE_ARMS.find((a) => a.id === id) ?? null;
}

/**
 * A price event's own properties: which price was shown, never an answer. (track() adds the tab's
 * ad tags, utm_source and the like, as it does to every event.)
 */
export function priceEventProps(arm: PriceArm): { price_arm: string } {
  return { price_arm: arm.id };
}
