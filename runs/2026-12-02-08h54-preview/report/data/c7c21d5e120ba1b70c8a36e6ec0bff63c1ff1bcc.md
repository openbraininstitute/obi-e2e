# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/build-recording-array/build-recording-array.spec.ts >> Extracellular recording array build >> Generate a build campaign and launch it: one sixteen-electrode linear probe
- Location: scenarios/workflows/build-recording-array/build-recording-array.spec.ts:15:4

# Error details

```
Error: Generating the campaign sent no request.
The page also saw:
GET https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/reports?_rsc=Aw95D5Fs9flAXlwv → net::ERR_ABORTED
GET https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/help?_rsc=Aw95D5Fs9flAXlwv → net::ERR_ABORTED
GET https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/reports?_rsc=aFf2f7e4Ac9nZTa8 → net::ERR_ABORTED
GET https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/help?_rsc=1s-XDu9_fHNCnlFx → net::ERR_ABORTED
GET https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/credits?_rsc=mdmTNr4NighNyrF2 → net::ERR_ABORTED
GET https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/data/view/circuit/725c3edd-5503-48f5-ad91-76005af8d6cd/overview?_rsc=W_YN5amtS6EAU3us → net::ERR_ABORTED
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-46840026588-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-46840026588-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9
          - img "Home"
        - link "Data Explore" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/data
          - generic [ref=e36]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/workflows
          - generic [ref=e40]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/notebooks
          - generic [ref=e44]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/reports
        - generic [ref=e50]:
          - link [ref=e51] [cursor=pointer]:
            - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/help
          - generic [ref=e52]: Help
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e60]:
      - tablist "build workflow" [ref=e62]:
        - tab "configuration" [selected] [ref=e67] [cursor=pointer]
        - tab "results" [disabled] [ref=e75]
        - navigation "Breadcrumb" [ref=e83]:
          - list [ref=e84]:
            - listitem [ref=e85]:
              - link "Build" [ref=e86] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/workflows?activity=build
            - listitem [ref=e87]
            - listitem [ref=e90]:
              - link "Extracellular recording array" [ref=e91] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/30d3a56f-51e7-4ece-a657-31286e79d2a9/workflows?activity=build&type=extracellular_recording_array_campaign
            - listitem [ref=e92]
            - listitem [ref=e95]:
              - generic [ref=e97]:
                - generic [ref=e98]: nbS1-O1-E2PV-maxNsyn
                - generic [ref=e99]: "-HEX0-L2"
      - tabpanel "configuration" [ref=e100]:
        - generic [ref=e104]:
          - form "Configuration" [ref=e105]:
            - generic [ref=e107]:
              - generic [ref=e108]:
                - generic [ref=e109]:
                  - generic [ref=e110]:
                    - heading "Setup" [level=4] [ref=e111]
                    - button "Ask AI" [ref=e112] [cursor=pointer]
                  - button "Info" [ref=e119] [cursor=pointer]
                  - button "Initialization" [ref=e124] [cursor=pointer]
                - generic [ref=e126]:
                  - heading "Electrode positions" [level=4] [ref=e128]
                  - generic [ref=e129]:
                    - generic [ref=e130]:
                      - button "Electrode locations 1" [ref=e132] [cursor=pointer]:
                        - generic [ref=e133]: Electrode locations
                        - generic [ref=e134]: "1"
                      - button "Add electrode locations" [ref=e138] [cursor=pointer]
                    - button "Electrode locations 0" [ref=e144] [cursor=pointer]
              - button "Generate build(s)" [ref=e150] [cursor=pointer]
            - generic [ref=e155]:
              - generic [ref=e156]:
                - generic [ref=e157]: Linear probe
                - button "Close" [ref=e158] [cursor=pointer]:
                  - img "close" [ref=e159]
              - paragraph [ref=e163]: Extracellular locations arranged in a linear pattern.
              - generic [ref=e164]:
                - generic [ref=e165]:
                  - generic [ref=e166]: X origin
                  - group "X origin" [ref=e169]:
                    - generic [ref=e171]:
                      - spinbutton [ref=e174]: "0"
                      - button "Scan over several values" [ref=e176] [cursor=pointer]
                - generic [ref=e179]:
                  - generic [ref=e180]: Y origin
                  - group "Y origin" [ref=e183]:
                    - generic [ref=e185]:
                      - spinbutton [ref=e188]: "0"
                      - button "Scan over several values" [ref=e190] [cursor=pointer]
                - generic [ref=e193]:
                  - generic [ref=e194]: Z origin
                  - group "Z origin" [ref=e197]:
                    - generic [ref=e199]:
                      - spinbutton [ref=e202]: "0"
                      - button "Scan over several values" [ref=e204] [cursor=pointer]
                - generic [ref=e207]:
                  - generic [ref=e208]:
                    - generic [ref=e209]: X rotation
                    - generic [ref=e210]: °
                  - group "X rotation" [ref=e212]:
                    - generic [ref=e214]:
                      - spinbutton [ref=e217]: "0"
                      - button "Scan over several values" [ref=e219] [cursor=pointer]
                - generic [ref=e222]:
                  - generic [ref=e223]:
                    - generic [ref=e224]: Z rotation
                    - generic [ref=e225]: °
                  - group "Z rotation" [ref=e227]:
                    - generic [ref=e229]:
                      - spinbutton [ref=e232]: "0"
                      - button "Scan over several values" [ref=e234] [cursor=pointer]
                - generic [ref=e237]:
                  - generic [ref=e238]: Number of electrodes
                  - group "Number of electrodes" [ref=e241]:
                    - generic [ref=e243]:
                      - spinbutton [ref=e246]: "16"
                      - button "Scan over several values" [ref=e248] [cursor=pointer]
                - generic [ref=e251]:
                  - generic [ref=e252]: Spacing
                  - group "Spacing" [ref=e255]:
                    - generic [ref=e257]:
                      - spinbutton [ref=e260]: "20"
                      - button "Scan over several values" [ref=e262] [cursor=pointer]
          - generic [ref=e272]:
            - generic:
              - generic [ref=e275]:
                - generic:
                  - generic:
                    - button "View from +X" [ref=e278] [cursor=pointer]: X
                    - button "View from +Y" [ref=e279] [cursor=pointer]: "Y"
                    - button "View from +Z" [ref=e280] [cursor=pointer]: Z
                    - button "View from −X" [ref=e281] [cursor=pointer]
                    - button "View from −Y" [ref=e282] [cursor=pointer]
                    - button "View from −Z" [ref=e283] [cursor=pointer]
                  - generic: Hold Ctrl + scroll to zoom
              - generic:
                - generic:
                  - generic [ref=e284]:
                    - generic [ref=e285]:
                      - button "3D visualization" [pressed] [ref=e286] [cursor=pointer]
                      - button "Circuit visualization" [ref=e289] [cursor=pointer]
                      - button "Simulation designer image" [ref=e292] [cursor=pointer]
                    - button "Show nodes table" [ref=e295] [cursor=pointer]
                    - button "Full screen" [ref=e298] [cursor=pointer]
                    - generic [ref=e301]:
                      - button "Viewer settings" [ref=e302] [cursor=pointer]
                      - button "Populations 1 of 4" [ref=e305] [cursor=pointer]:
                        - generic [ref=e308]: Populations
                        - generic [ref=e309]: 1 of 4
                  - button "Re-centre view" [ref=e313] [cursor=pointer]
                - button "Colour by All" [ref=e318] [cursor=pointer]:
                  - generic [ref=e319]: Colour by
                  - generic [ref=e320]: All
    - button "expand AI assistant" [ref=e324] [cursor=pointer]:
      - generic [ref=e327]: OBI Assistant
  - alert [ref=e328]
  - dialog "Name your campaign" [ref=e330]:
    - generic [ref=e334]:
      - generic [ref=e335]: Both are needed before it is generated.
      - generic [ref=e336]:
        - generic [ref=e337]: Campaign name
        - textbox "Campaign name" [active] [ref=e338]:
          - /placeholder: e.g. VPM replay into the barrel column
          - text: E2E extracellular recording array
      - generic [ref=e339]:
        - generic [ref=e340]: Description
        - textbox "Description" [ref=e341]:
          - /placeholder: What this campaign is for
          - text: One linear probe of sixteen electrodes over a small circuit.
      - generic [ref=e342]:
        - button "Cancel" [ref=e343] [cursor=pointer]
        - button "Generate build(s)" [ref=e344] [cursor=pointer]
```

# Test source

```ts
  434 |       await expectAccepted(page, Promise.resolve(outcome), 'Generating the campaign')
  435 |     );
  436 |   }
  437 | 
  438 |   const replayed = await send(outcome.request.url(), {
  439 |     method: outcome.request.method(),
  440 |     headers: replayHeaders(outcome.request.headers()),
  441 |     body: outcome.request.postData(),
  442 |     timeoutMs: CALL_TIMEOUT,
  443 |   });
  444 | 
  445 |   if (Result.isError(replayed)) {
  446 |     throw new Error(
  447 |       `Generating the campaign never reached the service: ${outcome.dropped}. The grid count sent ` +
  448 |         `again from the runner got ${describe(replayed.error)}.${alsoSeen(page)}`
  449 |     );
  450 |   }
  451 | 
  452 |   const again = callSent(page, GENERATES_THE_CAMPAIGN, COUNTS_THE_GRID);
  453 |   await submit.click(NO_NAVIGATION);
  454 |   return campaignId(
  455 |     await expectAccepted(
  456 |       page,
  457 |       again,
  458 |       `Generating the campaign a second time, after the browser dropped the grid count (${outcome.dropped}),`
  459 |     )
  460 |   );
  461 | }
  462 | 
  463 | /** The ID a generating call answers with: a JSON string, the bare UUID. */
  464 | async function campaignId(response: Response): Promise<string> {
  465 |   const id: unknown = await response.json();
  466 |   if (typeof id !== 'string' || id === '') {
  467 |     throw new Error(`Generating the campaign answered ${JSON.stringify(id)}, not its ID.`);
  468 |   }
  469 |   return id;
  470 | }
  471 | 
  472 | /** Only what the app itself set, so a call can be sent again from outside the browser. */
  473 | export function replayHeaders(headers: Record<string, string>): Record<string, string> {
  474 |   return Object.fromEntries(
  475 |     Object.entries(headers).filter(([name]) => APP_HEADERS.has(name.toLowerCase()))
  476 |   );
  477 | }
  478 | 
  479 | /**
  480 |  * The call a button sends, watched from before the click.
  481 |  *
  482 |  * The app swallows what these answer — a 403 refusing a launch reaches the
  483 |  * console and nothing else, a 500 refusing to generate leaves the results tab
  484 |  * disabled and nothing on the page — so a run that watches only the editor
  485 |  * reports every backend refusal as an element that never moved. The call is
  486 |  * where the reason is. `page.waitForResponse()` resolves when response headers
  487 |  * arrive; `expectAccepted()` waits for the response body before allowing a UI
  488 |  * assertion that depends on it.
  489 |  */
  490 | function callSent(page: Page, url: RegExp, first?: RegExp): Promise<CallOutcome> {
  491 |   const matches = (request: Request) =>
  492 |     request.method() === 'POST' &&
  493 |     (url.test(request.url()) || (first?.test(request.url()) ?? false));
  494 | 
  495 |   // The call itself answering, or either call refused. A call that has to be
  496 |   // answered before it is not the answer.
  497 |   const answered = page
  498 |     .waitForResponse(
  499 |       (response) => matches(response.request()) && (!response.ok() || url.test(response.url())),
  500 |       { timeout: CALL_TIMEOUT }
  501 |     )
  502 |     .then((response): CallOutcome => ({ response }))
  503 |     .catch(() => null);
  504 | 
  505 |   // A request the browser drops answers nothing, so the response wait alone
  506 |   // reports it as a button that sent nothing at all.
  507 |   const dropped = page
  508 |     .waitForEvent('requestfailed', {
  509 |       predicate: matches,
  510 |       timeout: CALL_TIMEOUT,
  511 |     })
  512 |     .then((request): CallOutcome => ({
  513 |       dropped: request.failure()?.errorText ?? 'failed',
  514 |       request,
  515 |     }))
  516 |     .catch(() => null);
  517 | 
  518 |   return Promise.race([answered, dropped]);
  519 | }
  520 | 
  521 | /** What a call did: answered, dropped by the browser, or never sent. */
  522 | type CallOutcome = { response: Response } | { dropped: string; request: Request } | null;
  523 | 
  524 | /** Fails naming what the service said, rather than what the editor did not do. Returns the answer. */
  525 | async function expectAccepted(
  526 |   page: Page,
  527 |   call: Promise<CallOutcome>,
  528 |   what: string
  529 | ): Promise<Response> {
  530 |   const outcome = await call;
  531 | 
  532 |   if (outcome === null) {
  533 |     // The app refused before sending: no credits shows a notice and stops here.
> 534 |     throw new Error(`${what} sent no request${await whatTheAppSaid(page)}.${alsoSeen(page)}`);
      |              ^ Error: Generating the campaign sent no request.
  535 |   }
  536 | 
  537 |   if ('dropped' in outcome) {
  538 |     // The app catches this one and puts it in a notification.
  539 |     throw new Error(
  540 |       `${what} never reached the service: ${outcome.dropped}` +
  541 |         `${await whatTheAppSaid(page)}.${alsoSeen(page)}`
  542 |     );
  543 |   }
  544 | 
  545 |   // waitForResponse observes headers. The core API client decodes the body before
  546 |   // resolving api.post<string>(), so wait for that body before checking UI state.
  547 |   // A reload abandons the body, and `finished()` then never settles: a launch
  548 |   // waited out the rest of its test on one in a local run.
  549 |   const completionError = await onOnePage(
  550 |     page,
  551 |     () => outcome.response.finished(),
  552 |     `${what} was cut off: the page loaded again before the answer arrived.`
  553 |   );
  554 | 
  555 |   if (completionError) {
  556 |     throw new Error(`${what} response did not finish: ${completionError}`);
  557 |   }
  558 | 
  559 |   if (!outcome.response.ok()) {
  560 |     const said = await outcome.response
  561 |       .text()
  562 |       .then((body) => body.replaceAll(/\s+/g, ' ').trim())
  563 |       .catch(() => '');
  564 |     throw new Error(
  565 |       `${what} was refused: ${outcome.response.status()} ${outcome.response.url()} ${said}`
  566 |     );
  567 |   }
  568 | 
  569 |   return outcome.response;
  570 | }
  571 | 
  572 | async function whatTheAppSaid(page: Page): Promise<string> {
  573 |   // Next.js's route announcer is also role="alert" and holds the page title; the
  574 |   // app's error notification is the alert carrying antd's close-circle icon.
  575 |   const notice = lowCredits(page)
  576 |     .notice.or(
  577 |       page.getByRole('alert').filter({ has: page.getByRole('img', { name: 'close-circle' }) })
  578 |     )
  579 |     .first();
  580 | 
  581 |   const said = await notice
  582 |     .innerText()
  583 |     .then((text) => text.trim().replaceAll(/\s+/g, ' '))
  584 |     .catch(() => '');
  585 | 
  586 |   return said === '' ? '' : `, and said "${said}"`;
  587 | }
  588 | 
  589 | function alsoSeen(page: Page): string {
  590 |   const problems = pageProblems(page);
  591 |   return problems.length === 0 ? '' : `\nThe page also saw:\n${problems.join('\n')}`;
  592 | }
  593 | 
  594 | /**
  595 |  * Moves to one of the editor's tabs.
  596 |  *
  597 |  * The pointer is left wherever the last click landed, and a tooltip that opens
  598 |  * under it is drawn into a popper that can cover the tab bar and swallow every
  599 |  * click until the action gives up — thirty seconds spent being told that
  600 |  * "virtual" intercepts pointer events. Escape closes whatever is showing, and
  601 |  * what it dismissed stays shut until the pointer leaves and comes back, which
  602 |  * the click itself does.
  603 |  */
  604 | async function openTab(
  605 |   page: Page,
  606 |   editor: ReturnType<typeof scanConfigEditor>,
  607 |   id: string
  608 | ): Promise<void> {
  609 |   await page.keyboard.press('Escape');
  610 |   await editor.tab(id).click(NO_NAVIGATION);
  611 | }
  612 | 
  613 | /**
  614 |  * Waits for a coordinate to stop moving.
  615 |  *
  616 |  * The wait reads whatever the page shows; the editor asks the server itself.
  617 |  * A reload mid-wait sends the page back to the campaign (see `keepCampaign`),
  618 |  * and the locator then reads the reopened page. A run longer than the `@slow`
  619 |  * job can hold has to be picked up from the Workflows activity table instead
  620 |  * of followed from here.
  621 |  *
  622 |  * `toPass` rather than a single long `toHaveText`, so a run that ends in
  623 |  * "error" is reported as that instead of as a timeout with nothing to say.
  624 |  */
  625 | export async function waitForCampaign(status: Locator, minutes: number): Promise<void> {
  626 |   await expect(async () => {
  627 |     const text = (await status.innerText()).trim();
  628 |     expect(text, `The campaign is still "${text}".`).toMatch(SETTLED);
  629 |   }).toPass({ timeout: minutes * 60_000, intervals: [POLL_INTERVAL] });
  630 | }
  631 | 
```