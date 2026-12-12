# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/virtual-labs/onboarding/onboarding.spec.ts >> Onboarding user >> Onboarding user creates a project in the virtual lab
- Location: scenarios/virtual-labs/onboarding/onboarding.spec.ts:134:2

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('current-project-name')
Expected substring: "Onboarding project 48810978911-1 retry 1"
Error: strict mode violation: getByTestId('current-project-name') resolved to 2 elements:
    1) <button type="button" id="current-project-name" data-testid="current-project-name" title="Onboarding project 48810978911-1 retry 1" class="min-w-0 flex-1 truncate rounded-full px-3 py-1 text-left font-bold transition-colors text-primary-9 hover:underline">Onboarding project 48810978911-1 retry 1</button> aka getByRole('button', { name: 'Onboarding project' })
    2) <button type="button" id="current-project-name" data-testid="current-project-name" title="Onboarding project 48810978911-1" class="min-w-0 flex-1 truncate rounded-full px-3 py-1 text-left font-bold transition-colors text-primary-9 hover:underline">Onboarding project 48810978911-1</button> aka getByLabel('CI Test User Onboarding\'s virtual lab/Onboarding project 48810978911-1', { exact: true }).getByTestId('current-project-name')

Call log:
  - Expect "to.have.text" with timeout 30000ms
  - waiting for getByTestId('current-project-name')
    5 × locator resolved to <button type="button" id="current-project-name" data-testid="current-project-name" title="Onboarding project 48810978911-1" class="min-w-0 flex-1 truncate rounded-full px-3 py-1 text-left font-bold transition-colors text-primary-9 hover:underline">Onboarding project 48810978911-1</button>
      - unexpected value "Onboarding project 48810978911-1"

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e7]:
    - generic [ref=f3e9]:
      - generic [ref=f3e10]:
        - menubar "CI Test User Onboarding's virtual lab/Onboarding project 48810978911-1 retry 1" [ref=f3e13]:
          - button "CI Test User Onboarding" [ref=f3e14] [cursor=pointer]:
            - img "UserFilled" [ref=f3e15]
          - button [ref=f3e19] [cursor=pointer]:
            - heading "CI Test User Onboarding's virtual lab" [level=3] [ref=f3e20]
          - button "Onboarding project 48810978911-1 retry 1" [ref=f3e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=f3e24] [cursor=pointer]
        - link [disabled] [ref=f3e27] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/credits
          - img "Coins"
      - generic [ref=f3e30]:
        - link "Home" [ref=f3e33] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c
          - img "Home"
        - link "Learn Learn" [ref=f3e36] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/learn
          - generic [ref=f3e37]: Learn
          - img "Learn"
        - link "Data Explore" [ref=f3e40] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/data
          - generic [ref=f3e41]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=f3e44] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/workflows
          - generic [ref=f3e45]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=f3e48] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/notebooks
          - generic [ref=f3e49]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=f3e52] [cursor=pointer]:
          - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/reports
        - generic [ref=f3e55]:
          - generic [ref=f3e56] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=f3e57]: Feedback
    - generic [ref=f3e59]:
      - generic [ref=f3e72]:
        - button "active" [ref=f3e73] [cursor=pointer]: Get started
        - button "Quick access 16" [ref=f3e74] [cursor=pointer]:
          - text: Quick access
          - generic [ref=f3e75]: "16"
        - button "Tutorials 23" [ref=f3e76] [cursor=pointer]:
          - text: Tutorials
          - generic [ref=f3e77]: "23"
        - button "Activities" [ref=f3e78] [cursor=pointer]
      - generic [ref=f3e81]:
        - generic [ref=f3e82]:
          - generic [ref=f3e83]:
            - heading "Data" [level=3] [ref=f3e84]
            - paragraph [ref=f3e85]: Browse neuron morphologies, electrophysiology recordings, electrical models, synaptic properties, and microcircuit datasets through an interactive neuroscience data explorer.
            - link "Explore data" [ref=f3e88] [cursor=pointer]:
              - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/data
            - list [ref=f3e91]:
              - listitem [ref=f3e92]:
                - button "Male fruit fly CNS circuit" [ref=f3e93] [cursor=pointer]
              - listitem [ref=f3e97]:
                - button "MICrONS microcircuit" [ref=f3e99] [cursor=pointer]
              - listitem [ref=f3e103]:
                - button "Human neurons" [ref=f3e105] [cursor=pointer]
              - listitem [ref=f3e109]:
                - button "Rat neuron model with synapses" [ref=f3e111] [cursor=pointer]
          - generic [ref=f3e115]:
            - heading "Workflows" [level=3] [ref=f3e116]
            - paragraph [ref=f3e117]: Launch neuroscience workflows to build ion channels, single-neuron models, synaptomes, microcircuits, and large-scale brain circuit simulations.
            - link "Launch workflows" [ref=f3e120] [cursor=pointer]:
              - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/workflows
            - list [ref=f3e123]:
              - listitem [ref=f3e124]:
                - button "Small microcircuit simulation" [ref=f3e125] [cursor=pointer]
              - listitem [ref=f3e129]:
                - button "Microcircuit simulation" [ref=f3e131] [cursor=pointer]
              - listitem [ref=f3e135]:
                - button "Optimize neuron model" [ref=f3e137] [cursor=pointer]
              - listitem [ref=f3e141]:
                - button "Build ion channel" [ref=f3e143] [cursor=pointer]
          - generic [ref=f3e147]:
            - heading "Notebooks" [level=3] [ref=f3e148]
            - paragraph [ref=f3e149]: Discover, browse, execute, and adapt neuroscience notebooks to analyze datasets, reproduce experiments, and explore computational modeling methodologies.
            - link "Run notebooks" [ref=f3e152] [cursor=pointer]:
              - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/notebooks
            - list [ref=f3e155]:
              - listitem [ref=f3e156]:
                - button "MICrONS and extracted spines" [ref=f3e157] [cursor=pointer]
              - listitem [ref=f3e161]:
                - button "Single neuron IV and FI curves" [ref=f3e163] [cursor=pointer]
              - listitem [ref=f3e167]:
                - button "Currentscape plots" [ref=f3e169] [cursor=pointer]
              - listitem [ref=f3e173]:
                - button "Neuron morphology quality checks" [ref=f3e175] [cursor=pointer]
        - generic [ref=f3e179]:
          - generic [ref=f3e180]:
            - heading "Leveraging AI assistants" [level=2] [ref=f3e181]
            - paragraph [ref=f3e182]: Work with OBI data, models and simulations from the assistant you prefer.
          - generic [ref=f3e183]:
            - generic [ref=f3e184]:
              - generic [ref=f3e185]:
                - heading "OBI Assistant" [level=3] [ref=f3e189]
                - generic [ref=f3e190]: Built in
              - paragraph [ref=f3e191]: Ask questions right here on the platform. The assistant opens in the side panel and works in this project.
              - button "Open OBI Assistant" [ref=f3e192] [cursor=pointer]
            - generic [ref=f3e195]:
              - generic [ref=f3e196]:
                - heading "Claude" [level=3] [ref=f3e200]
                - generic [ref=f3e201]: New
              - paragraph [ref=f3e202]: Add the Open Brain Institute plugin to Claude and search data, build models and run simulations from your chats.
              - link "Set up the Claude plugin" [ref=f3e203] [cursor=pointer]:
                - /url: /app/virtual-lab/5081386c-3838-4886-992a-d89dfc2274b1/1c6e8e4d-e6e4-45a7-a0a6-f7f663b9753c/ai-assistants/claude
            - generic [ref=f3e206]:
              - generic [ref=f3e207]:
                - heading "ChatGPT" [level=3] [ref=f3e211]
                - generic [ref=f3e212]: Coming soon
              - paragraph [ref=f3e213]: Use OBI from ChatGPT. Setup instructions are on their way.
              - button "Instructions coming soon" [disabled] [ref=f3e214]
    - button "expand AI assistant" [ref=f3e216] [cursor=pointer]:
      - generic [ref=f3e219]: OBI Assistant
  - alert [ref=f3e220]: "Project: Onboarding project 48810978911-1 retry 1 - Get Started | Open Brain Institute"
  - generic [ref=f3e222]:
    - alert [ref=f3e224]:
      - img "check-circle" [ref=f3e225]
      - generic [ref=f3e228]: Your Project Onboarding project 48810978911-1 retry 1 has been created successfully and is now ready to use.
    - generic "Close" [ref=f3e229] [cursor=pointer]:
      - img "close" [ref=f3e230]
```

# Test source

```ts
  55  |   const match = new URL(url).pathname.match(WORKSPACE_PATH);
  56  |   if (!match?.[1] || !match[2]) {
  57  |     throw new Error(`The onboarding user did not reach a workspace: ${url}`);
  58  |   }
  59  |   return { labId: match[1], projectId: match[2] };
  60  | }
  61  | 
  62  | /**
  63  |  * Goes through the first-run wizard, and records what it created.
  64  |  *
  65  |  * The identity step wants a country and an affiliation; the names come
  66  |  * prefilled. The provisioning step runs by itself and hands over to the
  67  |  * customization step, whose button opens the new project. The lab and that
  68  |  * first project are tracked as the run's own, so the teardown removes both.
  69  |  */
  70  | async function createVirtualLab(page: OnboardingPage): Promise<void> {
  71  |   const locators = onboardingLocators(page);
  72  | 
  73  |   await locators.country.fill(COUNTRY);
  74  |   await locators.countryOption(COUNTRY).click();
  75  |   await locators.affiliation.fill(AFFILIATION);
  76  |   await expect(locators.createVirtualLab).toBeEnabled();
  77  |   await locators.createVirtualLab.click();
  78  | 
  79  |   await expect(locators.goToProject).toBeEnabled({ timeout: PROVISION_TIMEOUT });
  80  |   await locators.goToProject.click();
  81  |   // The URL, not the load event: the project home keeps loading long after it
  82  |   // is usable, and `waitForURL` would wait out its clock on a page that is there.
  83  |   await expect.poll(() => new URL(page.url()).pathname).toMatch(WORKSPACE_PATH);
  84  | 
  85  |   const { labId, projectId } = workspaceOf(page.url());
  86  |   await trackOnboardingLab(labId, true);
  87  |   await trackOnboardingProject(labId, projectId);
  88  | }
  89  | 
  90  | /**
  91  |  * Waits for the workspace, creating the virtual lab first when the user has none.
  92  |  *
  93  |  * `/app/virtual-lab/sync` sends a user with no virtual lab to the first-run
  94  |  * wizard, not to a workspace. The onboarding user is the one that goes through
  95  |  * it; a retry of this serial group finds the lab it made and skips the wizard.
  96  |  */
  97  | async function enterWorkspace(page: OnboardingPage): Promise<void> {
  98  |   const locators = onboardingLocators(page);
  99  | 
  100 |   await expect(locators.profileButton.or(locators.createVirtualLab)).toBeVisible();
  101 |   if (await locators.createVirtualLab.isVisible()) await createVirtualLab(page);
  102 | }
  103 | 
  104 | async function openCurrentWorkspace(page: OnboardingPage) {
  105 |   await page.goto('/app/virtual-lab/sync');
  106 |   await enterWorkspace(page);
  107 |   await expect.poll(() => new URL(page.url()).pathname).toMatch(WORKSPACE_PATH);
  108 |   return workspaceOf(page.url());
  109 | }
  110 | 
  111 | test.describe.configure({ mode: 'serial' });
  112 | 
  113 | test.describe('Onboarding user', () => {
  114 |   test(
  115 |     'Onboarding user reaches the authenticated application after opening the home page',
  116 |     { tag: ONBOARDING },
  117 |     async ({ page }) => {
  118 |       const locators = onboardingLocators(page);
  119 |       // Room for the wizard: provisioning alone may take most of a test's clock.
  120 |       test.slow();
  121 | 
  122 |       await page.goto('/');
  123 |       for (const line of homeLocators(page).headlineLines) await expect(line).toBeVisible();
  124 | 
  125 |       // The auth setup has already completed the real Keycloak sign-in for this project.
  126 |       await page.goto('/app/log-in');
  127 |       await enterWorkspace(page);
  128 |       await expect(page).toHaveURL(/\/app\/virtual-lab\//);
  129 |       await expect(locators.currentVirtualLab).toBeVisible();
  130 |       await expect(locators.currentProject).toBeVisible();
  131 |     }
  132 |   );
  133 | 
  134 |   test(
  135 |     'Onboarding user creates a project in the virtual lab',
  136 |     { tag: ONBOARDING },
  137 |     async ({ page }, testInfo) => {
  138 |       const locators = onboardingLocators(page);
  139 |       const { labId, projectId: initialProjectId } = await openCurrentWorkspace(page);
  140 |       // A serial group retries from its first test, and the first attempt may have
  141 |       // created its project already: a retry needs a name of its own.
  142 |       const retry = testInfo.retry ? ` retry ${testInfo.retry}` : '';
  143 |       const projectName = `Onboarding project ${RUN_ID}${retry}`;
  144 | 
  145 |       await clickUntil(locators.currentProject, locators.addProject);
  146 |       await locators.addProject.click();
  147 |       await expect(locators.modalShell).toBeVisible();
  148 | 
  149 |       await locators.projectName.fill(projectName);
  150 |       await locators.projectDescription.fill(
  151 |         'Created by the onboarding-user end-to-end scenario and removed after the run.'
  152 |       );
  153 |       await locators.createProject.click();
  154 | 
> 155 |       await expect(locators.currentProject).toContainText(projectName);
      |                                            ^ Error: expect(locator).toContainText(expected) failed
  156 |       await expect
  157 |         .poll(() => new URL(page.url()).pathname.match(WORKSPACE_PATH)?.[2] ?? '')
  158 |         .not.toBe(initialProjectId);
  159 | 
  160 |       await trackOnboardingProject(labId, workspaceOf(page.url()).projectId);
  161 |     }
  162 |   );
  163 | 
  164 |   test(
  165 |     'Onboarding user opens the project invitation form',
  166 |     { tag: ONBOARDING },
  167 |     async ({ page }) => {
  168 |       const locators = onboardingLocators(page);
  169 |       const { labId, projectId } = await openCurrentWorkspace(page);
  170 | 
  171 |       await page.goto(`/app/virtual-lab/${labId}/${projectId}/team`);
  172 |       await clickUntil(locators.addProjectMember, locators.projectInviteHeading);
  173 | 
  174 |       await expect(locators.projectInviteHeading).toBeVisible();
  175 |       const invitee = inviteAddress();
  176 |       await locators.projectInviteEmail.fill(invitee);
  177 |       await locators.sendProjectInvite.click();
  178 |       await expectPendingThenWithdraw(page, invitee);
  179 |     }
  180 |   );
  181 | 
  182 |   test(
  183 |     'Onboarding user opens the virtual lab administrator invitation controls',
  184 |     { tag: ONBOARDING },
  185 |     async ({ page }) => {
  186 |       const locators = onboardingLocators(page);
  187 |       const { labId, projectId } = await openCurrentWorkspace(page);
  188 | 
  189 |       await page.goto(`/app/virtual-lab/${labId}/${projectId}`);
  190 |       await clickUntil(locators.currentVirtualLab, locators.labMembersTab);
  191 |       await locators.labMembersTab.click();
  192 | 
  193 |       await expect(locators.teamMembers).toBeVisible();
  194 |       await expect(locators.addAdministrator).toBeVisible();
  195 |       await locators.addAdministrator.click();
  196 | 
  197 |       const invitee = inviteAddress();
  198 |       await locators.labAdminInviteEmail.fill(invitee);
  199 |       await locators.sendLabAdministratorInvite.click();
  200 |       await expectPendingThenWithdraw(page, invitee);
  201 |     }
  202 |   );
  203 | 
  204 |   test(
  205 |     'Onboarding user reaches the credit verification gate',
  206 |     { tag: ONBOARDING },
  207 |     async ({ page }) => {
  208 |       const locators = onboardingLocators(page);
  209 |       const { labId, projectId } = await openCurrentWorkspace(page);
  210 | 
  211 |       await page.goto(`/app/virtual-lab/${labId}/${projectId}/credits`);
  212 |       await clickUntil(locators.buyCredits, locators.purchaseCredits);
  213 |       await locators.purchaseCredits.click();
  214 | 
  215 |       await expect(locators.creditVerificationDialog).toBeVisible();
  216 |       await expect(locators.creditVerificationHeading).toBeVisible();
  217 |       await expect(locators.purchaseEmail).toBeVisible();
  218 |       await expect(locators.sendVerificationEmail).toBeVisible();
  219 |     }
  220 |   );
  221 | 
  222 |   test('Onboarding user can open subscription settings', { tag: ONBOARDING }, async ({ page }) => {
  223 |     const locators = onboardingLocators(page);
  224 |     await openCurrentWorkspace(page);
  225 | 
  226 |     await clickUntil(locators.profileButton, locators.subscriptionTab);
  227 |     await locators.subscriptionTab.click();
  228 | 
  229 |     await expect(locators.subscriptionSection).toBeVisible();
  230 |     await expect(locators.subscriptionTier).toHaveText('Free account');
  231 |     await expect(locators.changeSubscription).toBeVisible();
  232 |   });
  233 | });
  234 | 
```