import type { Page } from '@playwright/test';

/** The plans, in the order the page offers them. */
export const PLANS = ['Free', 'Pro', 'Enterprise', 'Education'] as const;

export type Plan = (typeof PLANS)[number];

export const SUBSCRIPTION_ADDRESS = 'mailto:subscription@openbraininstitute.org';

export function pricingLocators(page: Page) {
  const card = (plan: Plan) => page.getByTestId(`pricing-plan-${plan.toLowerCase()}`);

  return {
    heading: page.getByTestId('landing-pricing-hero-heading'),
    intro: page.getByText(/flexible subscription plans and different pricing/i),
    discoverPlans: page.getByTestId('landing-pricing-hero-next'),
    card,
    planCards: page.getByTestId(/^pricing-plan-(free|pro|enterprise|education)$/),
    contactUs: (plan: Plan) => page.getByTestId(`pricing-plan-${plan.toLowerCase()}-contact`),

    // The price reads "CHF 25/ Monthly", the amount and its period in two parts.
    amount: (plan: Plan) => card(plan).getByText(/^CHF\s*[\d'.,]+$/),
    paidPer: (plan: Plan) => card(plan).getByText(/^\/\s*(Monthly|Yearly)$/),
    period: (plan: Plan, label: 'Switch to year subscription' | 'Switch to month subscription') =>
      card(plan).getByRole('button', { name: label }),
    startFree: card('Free').getByRole('link', { name: 'Start free' }),
  };
}
