# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/site/home/home.spec.ts >> Home page >> Open the home page
- Location: scenarios/site/home/home.spec.ts:8:2

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /Create your Virtual Lab/i, level: 1 })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "to.be.visible" with timeout 30000ms
  - waiting for getByRole('heading', { name: /Create your Virtual Lab/i, level: 1 })

```

```yaml
- region "Discover the Open Brain Platform":
  - heading "Explore, Build and Simulate Digital Brain Models." [level=1]
  - link "Try it now":
    - /url: /app/virtual-lab
  - paragraph: Start free · 100 credits included
  - paragraph: Neuroscience at the speed of thought
  - navigation "Platform sections":
    - button "Virtual Labs"
    - button "Explore"
    - button "Build"
    - button "Simulate"
    - button "Notebooks"
    - button "Leverage AI"
    - button "Learn & Teach"
    - button "Get Started"
    - button "See what you can do"
- button "Previous screen"
- button "Next screen"
- link "Open Brain Institute homepage":
  - /url: /
  - img "Open Brain Institute"
- link "Features":
  - /url: /features
- link "Pricing":
  - /url: /pricing
- button "Find out more":
  - text: Find out more
  - img
- button "Enter the platform"
- figure
- heading "Bring your research together" [level=1]
- paragraph: Organize data, models and experiments in one workspace. Invite collaborators to join you.
- button "Get Started"
- paragraph: Explore multiple species data
- heading "Find data for your next discovery" [level=1]
- paragraph: Explore morphologies, electrophysiological recordings and brain models across species and scales.
- link "Get Started":
  - /url: /app/virtual-lab
- figure
- heading "Turn data into brain models" [level=1]
- paragraph: Build neurons and circuits, or skeletonize EM meshes from MICrONS, H01 and your own data.
- link "Get Started":
  - /url: /app/virtual-lab
- heading "Put your hypotheses to the test" [level=1]
- paragraph: Configure stimuli and recordings, vary parameters and run simulation campaigns.
- link "Get Started":
  - /url: /app/virtual-lab
- heading "Turn results into insights" [level=1]
- paragraph: Analyse and visualize your data in cloud notebooks. Run ours or upload your own.
- link "Get Started":
  - /url: /app/virtual-lab
- heading "From prompts to experiments" [level=1]
- paragraph: Build models, run simulations and analyse results with your AI agent or the OBI Assistant.
- button "Get Started"
- heading "Learn by doing. Teach with ease." [level=1]
- paragraph: Teach through courses connected to Moodle and learn by joining OBI Summer Camps.
- link "Get Started":
  - /url: /app/virtual-lab
- heading "Start your next discovery" [level=1]
- paragraph: Start free with 100 credits included. Create your account, set up your Virtual Lab and start exploring.
- button "Get Started"
- alert
```

# Test source

```ts
  1  | import { VISITOR } from '@fixtures/tags';
  2  | import { expect, test } from '@fixtures/test';
  3  | import { navigation } from '@locators/navigation';
  4  | 
  5  | import { homeLocators } from './locators';
  6  | 
  7  | test.describe('Home page', () => {
  8  |   test('Open the home page', { tag: VISITOR }, async ({ page }) => {
  9  |     const home = homeLocators(page);
  10 |     const nav = navigation(page);
  11 | 
  12 |     await page.goto('/');
  13 | 
> 14 |     await expect(home.heroHeading).toBeVisible();
     |                                   ^ Error: expect(locator).toBeVisible() failed
  15 |     await expect(nav.login).toBeVisible();
  16 |     await expect(nav.virtualLabs).toBeVisible();
  17 |   });
  18 | });
  19 | 
```