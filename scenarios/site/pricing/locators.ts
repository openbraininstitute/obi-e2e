import type { Page } from '@playwright/test';

/** Names of the plans, in page order. */
export const PLANS = ['Free', 'Pro', 'Enterprise', 'Education'] as const;

/** The name of one plan. */
export type Plan = (typeof PLANS)[number];

/** Link target of the contact buttons on the plans without a listed price. */
export const SUBSCRIPTION_ADDRESS = 'mailto:subscription@openbraininstitute.org';

/** Locators of the Pricing page. */
export function pricingLocators(page: Page) {
  const card = (plan: Plan) => page.getByTestId(`pricing-plan-${plan.toLowerCase()}`);

  return {
    heading: page.getByTestId('landing-pricing-hero-heading'),
    intro: page.getByText(/flexible subscription plans and different pricing/i),
    discoverPlans: page.getByTestId('landing-pricing-hero-next'),
    card,
    planCards: page.getByTestId(/^pricing-plan-(free|pro|enterprise|education)$/),
    contactUs: (plan: Plan) => page.getByTestId(`pricing-plan-${plan.toLowerCase()}-contact`),

    // A price such as "CHF 25/ Monthly" is two elements: the amount and the period.
    amount: (plan: Plan) => card(plan).getByText(/^CHF\s*[\d'.,]+$/),
    paidPer: (plan: Plan) => card(plan).getByText(/^\/\s*(Monthly|Yearly)$/),
    period: (plan: Plan, label: 'Switch to year subscription' | 'Switch to month subscription') =>
      card(plan).getByRole('button', { name: label }),
    startFree: card('Free').getByRole('link', { name: 'Start free' }),
  };
}
