# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/site/navigation/navigation.spec.ts >> Site navigation >> The About menu reaches each of its pages
- Location: scenarios/site/navigation/navigation.spec.ts:67:2

# Error details

```
TimeoutError: click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByTestId('site-header').getByTestId('header-desktop-menu-about-toggle')

```

# Page snapshot

```yaml
- generic [active]:
  - generic [ref=f2e2]:
    - region "Discover the Open Brain Platform" [ref=f2e4]:
      - generic [ref=f2e6]:
        - generic [ref=f2e8]:
          - heading "Explore, Build and Simulate Digital Brain Models." [level=1]:
            - generic [ref=f2e9]: Explore, Build and Simulate
            - generic [ref=f2e10]: Digital Brain Models.
          - generic [ref=f2e12]:
            - link "Try it now" [ref=f2e13] [cursor=pointer]:
              - /url: /app/virtual-lab
            - paragraph [ref=f2e14]: Start free · 100 credits included
        - paragraph: Neuroscience at the speed of thought
      - navigation "Platform sections":
        - generic:
          - generic:
            - generic:
              - button "Virtual Labs" [ref=f2e15] [cursor=pointer]
              - button "Explore" [ref=f2e19] [cursor=pointer]
              - button "Build" [ref=f2e23] [cursor=pointer]
              - button "Simulate" [ref=f2e27] [cursor=pointer]
              - button "Notebooks" [ref=f2e31] [cursor=pointer]
              - button "Leverage AI" [ref=f2e35] [cursor=pointer]
              - button "Learn & Teach" [ref=f2e39] [cursor=pointer]
              - button "Get Started" [ref=f2e43] [cursor=pointer]
          - button "See what you can do" [ref=f2e47] [cursor=pointer]
    - generic:
      - button "Previous screen" [ref=f2e51] [cursor=pointer]
      - button "Next screen" [ref=f2e54] [cursor=pointer]
    - generic:
      - link "Open Brain Institute homepage" [ref=f2e57] [cursor=pointer]:
        - /url: /
        - img "Open Brain Institute" [ref=f2e58]
      - generic [ref=f2e60]:
        - generic [ref=f2e61]:
          - link "Features" [ref=f2e62] [cursor=pointer]:
            - /url: /features
          - link "Pricing" [ref=f2e63] [cursor=pointer]:
            - /url: /pricing
          - button "Find out more" [ref=f2e64] [cursor=pointer]
        - button "Enter the platform" [ref=f2e68] [cursor=pointer]
    - generic:
      - generic:
        - generic:
          - generic:
            - figure:
              - generic "Virtual Labs platform walkthrough"
        - generic [ref=f2e70]:
          - heading "Bring your research together" [level=1] [ref=f2e71]
          - generic [ref=f2e72]:
            - paragraph [ref=f2e73]: Organize data, models and experiments in one workspace. Invite collaborators to join you.
            - button "Get Started" [ref=f2e75] [cursor=pointer]
      - generic:
        - generic:
          - generic:
            - generic:
              - generic:
                - paragraph: Explore multiple species data
        - generic:
          - heading "Find data for your next discovery" [level=1]
          - generic:
            - paragraph: Explore morphologies, electrophysiological recordings and brain models across species and scales.
          - generic:
            - link "Get Started":
              - /url: /app/virtual-lab
      - generic:
        - generic:
          - generic:
            - generic:
              - figure:
                - generic "Animated mosaic of brain models, including a cortical microcircuit, FlyWire, a reconstructed neuron and MICrONS"
        - generic:
          - heading "Turn data into brain models" [level=1]
          - generic:
            - paragraph: Build neurons and circuits, or skeletonize EM meshes from MICrONS, H01 and your own data.
          - generic:
            - link "Get Started":
              - /url: /app/virtual-lab
      - generic:
        - generic:
          - heading "Put your hypotheses to the test" [level=1]
          - generic:
            - paragraph: Configure stimuli and recordings, vary parameters and run simulation campaigns.
          - generic:
            - link "Get Started":
              - /url: /app/virtual-lab
      - generic:
        - generic:
          - heading "Turn results into insights" [level=1]
          - generic:
            - paragraph: Analyse and visualize your data in cloud notebooks. Run ours or upload your own.
          - generic:
            - link "Get Started":
              - /url: /app/virtual-lab
      - generic:
        - generic:
          - heading "From prompts to experiments" [level=1]
          - generic:
            - paragraph: Build models, run simulations and analyse results with your AI agent or the OBI Assistant.
          - generic:
            - button "Get Started"
      - generic:
        - generic:
          - heading "Learn by doing. Teach with ease." [level=1]
          - generic:
            - paragraph: Teach through courses connected to Moodle and learn by joining OBI Summer Camps.
          - generic:
            - link "Get Started":
              - /url: /app/virtual-lab
      - generic:
        - generic:
          - generic:
            - generic:
              - generic "An animated mosaic of platform workflows, brain models, simulation results and teaching"
        - generic:
          - heading "Start your next discovery" [level=1]
          - generic:
            - paragraph: Start free with 100 credits included.Create your account, set up your Virtual Lab and start exploring.
            - generic:
              - button "Get Started"
  - alert [ref=f2e76]
```

# Test source

```ts
  1  | import { VISITOR } from '@fixtures/tags';
  2  | import { expect, test } from '@fixtures/test';
  3  | import type { Page } from '@playwright/test';
  4  | 
  5  | import { ABOUT_MENU, type Entry, PLATFORM_MENU, SIGN_IN_PROVIDERS, siteMenu } from './locators';
  6  | 
  7  | /**
  8  |  * A Next dev server floats its own toolbar over the page, and it lands on top of
  9  |  * the "Login" link in the corner. Nothing renders it on a deployed build, so
  10 |  * hiding it changes nothing there.
  11 |  */
  12 | function hideDevToolbar(): void {
  13 |   const style = document.createElement('style');
  14 |   style.textContent = 'nextjs-portal { display: none !important; }';
  15 | 
  16 |   // This runs before the document is built, so it waits if there is no root yet.
  17 |   if (document.documentElement) document.documentElement.append(style);
  18 |   else document.addEventListener('DOMContentLoaded', () => document.head.append(style));
  19 | }
  20 | 
  21 | /**
  22 |  * Walks a menu, following every entry and coming back.
  23 |  *
  24 |  * The submenu is hidden by opacity rather than by visibility, so a closed one
  25 |  * still counts as visible to Playwright. Following the entry and checking where
  26 |  * it lands is what actually says the menu works.
  27 |  */
  28 | async function followEach(
  29 |   page: Page,
  30 |   within: 'About' | 'The Platform',
  31 |   entries: readonly Entry[]
  32 | ): Promise<void> {
  33 |   const menu = siteMenu(page);
  34 |   const open = within === 'About' ? menu.aboutButton : menu.platformButton;
  35 | 
  36 |   for (const entry of entries) {
  37 |     await page.goto('/');
> 38 |     await open.click();
     |               ^ TimeoutError: click: Timeout 30000ms exceeded.
  39 | 
  40 |     await menu.entry(within, entry.label).click();
  41 | 
  42 |     await page.waitForURL(`**${entry.path}`);
  43 |     await expect(
  44 |       page.getByRole('heading', { name: entry.heading, exact: true, level: 1 })
  45 |     ).toBeVisible();
  46 |   }
  47 | }
  48 | 
  49 | test.describe('Site navigation', () => {
  50 |   test.beforeEach(async ({ page }) => {
  51 |     // In an init script, because this file navigates several times per test.
  52 |     await page.addInitScript(hideDevToolbar);
  53 | 
  54 |     await page.goto('/');
  55 |   });
  56 | 
  57 |   test('The top menu offers the same entries everywhere', { tag: VISITOR }, async ({ page }) => {
  58 |     const menu = siteMenu(page);
  59 | 
  60 |     await expect(menu.aboutButton).toBeVisible();
  61 |     await expect(menu.platformButton).toBeVisible();
  62 |     await expect(menu.news).toBeVisible();
  63 |     await expect(menu.contact).toBeVisible();
  64 |     await expect(menu.login).toBeVisible();
  65 |   });
  66 | 
  67 |   test('The About menu reaches each of its pages', { tag: VISITOR }, async ({ page }) => {
  68 |     await followEach(page, 'About', ABOUT_MENU);
  69 |   });
  70 | 
  71 |   test('The Platform menu reaches each of its pages', { tag: VISITOR }, async ({ page }) => {
  72 |     await followEach(page, 'The Platform', PLATFORM_MENU);
  73 |   });
  74 | 
  75 |   test('Login asks the visitor to sign in', { tag: VISITOR }, async ({ page }) => {
  76 |     const menu = siteMenu(page);
  77 | 
  78 |     await menu.login.click();
  79 | 
  80 |     await page.waitForURL('**/auth/realms/**');
  81 |     await expect(page.getByText('Log in or sign up')).toBeVisible();
  82 | 
  83 |     /*
  84 |      * Each provider is a bare icon with no caption, so it is matched by the
  85 |      * broker it hands off to. The theme keeps a username and password form in
  86 |      * the page as well, but hidden — signing in that way is not offered.
  87 |      */
  88 |     for (const broker of SIGN_IN_PROVIDERS) {
  89 |       await expect(page.locator(`a[href*="/broker/${broker}/login"]`)).toHaveCount(1);
  90 |     }
  91 |   });
  92 | });
  93 | 
```