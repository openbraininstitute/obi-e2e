# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/extract-circuit/rca1-cylinder-ref/rca1-cylinder-ref.spec.ts >> Circuit extraction from rCA1-CYLINDER-REF >> Generate an extraction campaign and launch it: the single neuron with ID 0
- Location: scenarios/workflows/extract-circuit/rca1-cylinder-ref/rca1-cylinder-ref.spec.ts:51:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 1

  Array [
    "Task Log",
-   "rCA1-CYLINDER-REF__E2E-single-neuron-extraction",
+   "rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__5745__cAC__SP_CCKBC__E2E-single-neuron-extraction",
  ]

Call Log:
- Timeout 60000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-50296868242-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-50296868242-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 1855.50" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/credits
          - img "Coins"
          - generic [ref=e28]: "1855.50"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/reports
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e60]:
      - tablist "extract workflow" [ref=e62]:
        - tab "configuration" [ref=e67] [cursor=pointer]
        - tab "extractions" [selected] [ref=e75] [cursor=pointer]
        - generic:
          - navigation "Breadcrumb" [ref=e83]:
            - list [ref=e84]:
              - listitem [ref=e85]:
                - link "Extract" [ref=e86] [cursor=pointer]:
                  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/workflows?activity=extract
              - listitem [aria-hidden] [ref=e87]
              - listitem [ref=e90]:
                - link "Circuit" [ref=e91] [cursor=pointer]:
                  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/workflows?activity=extract&type=circuit_extraction_campaign
              - listitem [aria-hidden] [ref=e92]
              - listitem [ref=e95]:
                - generic [ref=e97]:
                  - generic [ref=e98]: rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__5745__cAC__
                  - generic [ref=e99]: SP_CCKBC
          - button "Copy E2E single neuron extraction" [ref=e102] [cursor=pointer]:
            - generic [ref=e104]:
              - generic [ref=e105]: E2E single neuron ex
              - generic [ref=e106]: traction
      - tabpanel "extractions" [ref=e108]:
        - generic [ref=e110]:
          - generic [ref=e113]:
            - generic [ref=e114]:
              - generic:
                - checkbox "Select all" [disabled]
              - generic [ref=e115]: Select all
            - button "Circuit extraction 0" [ref=e117] [cursor=pointer]:
              - generic [ref=e119]:
                - generic [ref=e120]: Circuit extraction 0
                - generic [ref=e122]:
                  - generic [ref=e123]: done
                  - button "Copy ID" [ref=e126]
            - button "Launch extractions" [disabled] [ref=e131]
          - generic [ref=e137]:
            - generic [ref=e138]:
              - button "Inputs More information about input files" [disabled] [expanded] [ref=e139]:
                - generic [ref=e141]:
                  - generic [ref=e142]: Inputs
                  - button "More information about input files" [disabled] [ref=e143]:
                    - img "info-circle" [ref=e144]
              - generic [ref=e150]:
                - button "Launch Config config" [ref=e151] [cursor=pointer]:
                  - generic [ref=e152]: Launch Config
                  - generic [ref=e154]: config
                - button "OBI-ONE Config json" [ref=e155] [cursor=pointer]:
                  - generic [ref=e156]: OBI-ONE Config
                  - generic [ref=e158]: json
                - button "Circuit directory folder" [ref=e159] [cursor=pointer]:
                  - generic [ref=e160]: Circuit directory
                  - generic [ref=e162]: folder
            - generic [ref=e163]:
              - button "Outputs More information about output files" [disabled] [expanded] [ref=e164]:
                - generic [ref=e166]:
                  - generic [ref=e167]: Outputs
                  - button "More information about output files" [disabled] [ref=e168]:
                    - img "info-circle" [ref=e169]
              - generic [ref=e175]:
                - button "Task Log log" [ref=e176] [cursor=pointer]:
                  - generic [ref=e177]: Task Log
                  - generic [ref=e179]: log
                - button "rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__5745__cAC__SP_CCKBC__E2E-single-neuron -extraction CIRCUIT" [ref=e180] [cursor=pointer]:
                  - generic [ref=e181]:
                    - generic [ref=e182]: rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__5745__cAC__SP_CCKBC__E2E-single-neuron
                    - generic [ref=e183]: "-extraction"
                  - generic [ref=e184]: CIRCUIT
          - generic [ref=e187]:
            - generic [ref=e189]:
              - textbox "Search logs" [ref=e191]
              - combobox [ref=e192] [cursor=pointer]:
                - generic [ref=e193]: Copy
              - combobox [ref=e194] [cursor=pointer]:
                - generic [ref=e195]: Download
            - generic [ref=e196]:
              - generic [ref=e199]:
                - generic [ref=e200]:
                  - generic [ref=e201]:
                    - button "LOG 1:22:16 PM – 1:22:40 PM 7 lines" [expanded] [ref=e202] [cursor=pointer]:
                      - generic [ref=e205]: LOG
                      - generic [ref=e206]: 1:22:16 PM – 1:22:40 PM
                      - generic [ref=e207]: 7 lines
                    - button "Copy these lines" [ref=e208] [cursor=pointer]
                  - generic [ref=e211]:
                    - generic [ref=e212]:
                      - generic "12/18/2026, 1:22:16 PM" [ref=e213]: 1:22:16 PM
                      - generic [ref=e214]: "[PHASE] EXECUTOR: Wrapper started at 1797600136.14"
                      - button "Copy log message" [ref=e215] [cursor=pointer]
                    - generic [ref=e218]:
                      - generic [ref=e220]: "Running in executor: python_3_12_compiler"
                      - button "Copy log message" [ref=e221] [cursor=pointer]
                    - generic [ref=e224]:
                      - generic [ref=e226]: "[PHASE] Clone repository: https://github.com/openbraininstitute/obi-one.git at tag:2026.12.13"
                      - button "Copy log message" [ref=e227] [cursor=pointer]
                    - generic [ref=e230]:
                      - generic "12/18/2026, 1:22:17 PM" [ref=e231]: 1:22:17 PM
                      - generic [ref=e232]: "[PHASE] Clone repository completed in 0.85s"
                      - button "Copy log message" [ref=e233] [cursor=pointer]
                    - generic [ref=e236]:
                      - generic [ref=e238]: "[PHASE] Install dependencies: launch_scripts/launch_task_for_single_config_asset/dependencies/circuit_extraction.txt"
                      - button "Copy log message" [ref=e239] [cursor=pointer]
                    - generic [ref=e242]:
                      - generic "12/18/2026, 1:22:40 PM" [ref=e243]: 1:22:40 PM
                      - generic [ref=e244]: "[PHASE] Install dependencies completed in 23.07s"
                      - button "Copy log message" [ref=e245] [cursor=pointer]
                    - generic [ref=e248]:
                      - generic [ref=e250]: Task is running.
                      - button "Copy log message" [ref=e251] [cursor=pointer]
                - generic [ref=e254]:
                  - generic [ref=e255]:
                    - button "STATUS 1:22:40 PM" [expanded] [ref=e256] [cursor=pointer]:
                      - generic [ref=e259]: STATUS
                      - generic [ref=e260]: 1:22:40 PM
                    - button "Copy these lines" [ref=e261] [cursor=pointer]
                  - generic [ref=e265]:
                    - generic "12/18/2026, 1:22:40 PM" [ref=e266]: 1:22:40 PM
                    - generic [ref=e267]: running
                    - button "Copy log message" [ref=e268] [cursor=pointer]
                - generic [ref=e271]:
                  - generic [ref=e272]:
                    - button "LOG 1:22:40 PM" [expanded] [ref=e273] [cursor=pointer]:
                      - generic [ref=e276]: LOG
                      - generic [ref=e277]: 1:22:40 PM
                    - button "Copy these lines" [ref=e278] [cursor=pointer]
                  - generic [ref=e282]:
                    - generic "12/18/2026, 1:22:40 PM" [ref=e283]: 1:22:40 PM
                    - generic [ref=e284]: "[PHASE] Task execution: Command: /workspace/user_venv/bin/python -u launch_scripts/launch_task_for_single_config_asset/main.py --task-type circuit_extraction --config_entity_id 26419fc9-3ff6-4bfd-9258-23970526300e --entity_cache True --scan_output_root ./obi-output --virtual_lab_id 0f1a91f7-e871-4780-8f94-79ae61d32d51 --project_id 3a5d6884-368c-41f9-b09e-5b615a1e9aa9 --execution_activity_id cc6c334d-054a-4408-a1b4-a35a1f28e93e"
                    - button "Copy log message" [ref=e285] [cursor=pointer]
                - generic [ref=e288]:
                  - generic [ref=e289]:
                    - button "STDERR 1:22:42 PM – 1:22:52 PM 155 lines" [expanded] [ref=e290] [cursor=pointer]:
                      - generic [ref=e293]: STDERR
                      - generic [ref=e294]: 1:22:42 PM – 1:22:52 PM
                      - generic [ref=e295]: 155 lines
                    - button "Copy these lines" [ref=e296] [cursor=pointer]
                  - generic [ref=e299]:
                    - generic [ref=e300]:
                      - generic "12/18/2026, 1:22:42 PM" [ref=e301]: 1:22:42 PM
                      - generic [ref=e302]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/auth-manager/v1/access-token \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e303] [cursor=pointer]
                    - generic [ref=e306]:
                      - generic [ref=e308]: "INFO:httpx2:HTTP Request: PATCH https://staging.cell-a.openbraininstitute.org/api/entitycore/task-activity/cc6c334d-054a-4408-a1b4-a35a1f28e93e \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e309] [cursor=pointer]
                    - generic [ref=e312]:
                      - generic [ref=e314]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/task-config/26419fc9-3ff6-4bfd-9258-23970526300e \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e315] [cursor=pointer]
                    - generic [ref=e318]:
                      - generic [ref=e320]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/task-config/26419fc9-3ff6-4bfd-9258-23970526300e/assets/c7c5b3fa-3102-4559-a06d-130de89918e9/download \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e321] [cursor=pointer]
                    - generic [ref=e324]:
                      - generic [ref=e326]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/task_config/26419fc9-3ff6-4bfd-9258-23970526300e/obi_one_coordinate.json?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132242Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e327] [cursor=pointer]
                    - generic [ref=e330]:
                      - generic "12/18/2026, 1:22:43 PM" [ref=e331]: 1:22:43 PM
                      - generic [ref=e332]: INFO:numexpr.utils:NumExpr defaulting to 2 threads.
                      - button "Copy log message" [ref=e333] [cursor=pointer]
                    - generic [ref=e336]:
                      - generic "12/18/2026, 1:22:46 PM" [ref=e337]: 1:22:46 PM
                      - generic [ref=e338]: INFO:obi_one.utils.benchmark:[BENCHMARK] Started tracking overall execution time
                      - button "Copy log message" [ref=e339] [cursor=pointer]
                    - generic [ref=e342]:
                      - generic [ref=e344]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/task-activity/cc6c334d-054a-4408-a1b4-a35a1f28e93e \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e345] [cursor=pointer]
                    - generic [ref=e348]:
                      - generic [ref=e350]: INFO:obi_one.db_sdk.circuit:Circuit is a CircuitFromID instance.
                      - button "Copy log message" [ref=e351] [cursor=pointer]
                    - generic [ref=e354]:
                      - generic [ref=e356]: INFO:obi_one.db_sdk.circuit:Use entity cache
                      - button "Copy log message" [ref=e357] [cursor=pointer]
                    - generic [ref=e360]:
                      - generic [ref=e362]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555 \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e363] [cursor=pointer]
                    - generic [ref=e366]:
                      - generic [ref=e368]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/list \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e369] [cursor=pointer]
                    - generic [ref=e372]:
                      - generic [ref=e374]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=CA3_projections%2Fnodes.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e375] [cursor=pointer]
                    - generic [ref=e378]:
                      - generic [ref=e380]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=CA3_projections__hippocampus_neurons__chemical_synapse%2Fedges.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e381] [cursor=pointer]
                    - generic [ref=e384]:
                      - generic [ref=e386]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=circuit_config.json \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e387] [cursor=pointer]
                    - generic [ref=e390]:
                      - generic [ref=e392]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=components%2Fbiophysical_neuron_models%2FCA1_int_cAC_031031AM1_2019032815001.hoc \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e393] [cursor=pointer]
                    - generic [ref=e396]:
                      - generic [ref=e398]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/CA3_projections/nodes.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e399] [cursor=pointer]
                    - generic [ref=e402]:
                      - generic [ref=e404]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=components%2Fmerged-morphologies.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e405] [cursor=pointer]
                    - generic [ref=e408]:
                      - generic [ref=e410]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/circuit_config.json?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e411] [cursor=pointer]
                    - generic [ref=e414]:
                      - generic [ref=e416]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=external_hippocampus_neurons%2Fnodes.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e417] [cursor=pointer]
                    - generic [ref=e420]:
                      - generic [ref=e422]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/components/biophysical_neuron_models/CA1_int_cAC_031031AM1_2019032815001.hoc?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e423] [cursor=pointer]
                    - generic [ref=e426]:
                      - generic [ref=e428]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/CA3_projections__hippocampus_neurons__chemical_synapse/edges.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e429] [cursor=pointer]
                    - generic [ref=e432]:
                      - generic [ref=e434]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=external_hippocampus_neurons__hippocampus_neurons__chemical_synapse.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e435] [cursor=pointer]
                    - generic [ref=e438]:
                      - generic [ref=e440]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/components/merged-morphologies.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e441] [cursor=pointer]
                    - generic [ref=e444]:
                      - generic [ref=e446]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=hippocampus_neurons%2Fnodes.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e447] [cursor=pointer]
                    - generic [ref=e450]:
                      - generic [ref=e452]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=hippocampus_neurons__hippocampus_neurons__chemical_synapse%2Fedges.h5 \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e453] [cursor=pointer]
                    - generic [ref=e456]:
                      - generic [ref=e458]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/hippocampus_neurons/nodes.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e459] [cursor=pointer]
                    - generic [ref=e462]:
                      - generic [ref=e464]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/external_hippocampus_neurons/nodes.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e465] [cursor=pointer]
                    - generic [ref=e468]:
                      - generic [ref=e470]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=id_mapping.json \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e471] [cursor=pointer]
                    - generic [ref=e474]:
                      - generic [ref=e476]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/external_hippocampus_neurons__hippocampus_neurons__chemical_synapse.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e477] [cursor=pointer]
                    - generic [ref=e480]:
                      - generic [ref=e482]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2FProbAMPANMDA_EMS.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e483] [cursor=pointer]
                    - generic [ref=e486]:
                      - generic [ref=e488]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/hippocampus_neurons__hippocampus_neurons__chemical_synapse/edges.h5?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e489] [cursor=pointer]
                    - generic [ref=e492]:
                      - generic [ref=e494]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2FProbGABAAB_EMS.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e495] [cursor=pointer]
                    - generic [ref=e498]:
                      - generic [ref=e500]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fcacumm.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e501] [cursor=pointer]
                    - generic [ref=e504]:
                      - generic [ref=e506]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/ProbGABAAB_EMS.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e507] [cursor=pointer]
                    - generic [ref=e510]:
                      - generic [ref=e512]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/ProbAMPANMDA_EMS.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e513] [cursor=pointer]
                    - generic [ref=e516]:
                      - generic [ref=e518]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/cacumm.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e519] [cursor=pointer]
                    - generic [ref=e522]:
                      - generic "12/18/2026, 1:22:47 PM" [ref=e523]: 1:22:47 PM
                      - generic [ref=e524]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fcacummb.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e525] [cursor=pointer]
                    - generic [ref=e528]:
                      - generic [ref=e530]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fcagk.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e531] [cursor=pointer]
                    - generic [ref=e534]:
                      - generic [ref=e536]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fcal2.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e537] [cursor=pointer]
                    - generic [ref=e540]:
                      - generic [ref=e542]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/cacummb.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e543] [cursor=pointer]
                    - generic [ref=e546]:
                      - generic [ref=e548]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/cagk.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e549] [cursor=pointer]
                    - generic [ref=e552]:
                      - generic [ref=e554]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fcat.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e555] [cursor=pointer]
                    - generic [ref=e558]:
                      - generic [ref=e560]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fcan2.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e561] [cursor=pointer]
                    - generic [ref=e564]:
                      - generic [ref=e566]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/id_mapping.json?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e567] [cursor=pointer]
                    - generic [ref=e570]:
                      - generic [ref=e572]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fgap.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e573] [cursor=pointer]
                    - generic [ref=e576]:
                      - generic [ref=e578]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/can2.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e579] [cursor=pointer]
                    - generic [ref=e582]:
                      - generic [ref=e584]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/gap.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e585] [cursor=pointer]
                    - generic [ref=e588]:
                      - generic [ref=e590]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fh.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e591] [cursor=pointer]
                    - generic [ref=e594]:
                      - generic [ref=e596]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/cal2.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e597] [cursor=pointer]
                    - generic [ref=e600]:
                      - generic [ref=e602]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/cat.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132246Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e603] [cursor=pointer]
                    - generic [ref=e606]:
                      - generic [ref=e608]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkaprox.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e609] [cursor=pointer]
                    - generic [ref=e612]:
                      - generic [ref=e614]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkadist.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e615] [cursor=pointer]
                    - generic [ref=e618]:
                      - generic [ref=e620]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkca.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e621] [cursor=pointer]
                    - generic [ref=e624]:
                      - generic [ref=e626]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/h.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e627] [cursor=pointer]
                    - generic [ref=e630]:
                      - generic [ref=e632]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kadist.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e633] [cursor=pointer]
                    - generic [ref=e636]:
                      - generic [ref=e638]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkd.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e639] [cursor=pointer]
                    - generic [ref=e642]:
                      - generic [ref=e644]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kaprox.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e645] [cursor=pointer]
                    - generic [ref=e648]:
                      - generic [ref=e650]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkd2.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e651] [cursor=pointer]
                    - generic [ref=e654]:
                      - generic [ref=e656]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkdb.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e657] [cursor=pointer]
                    - generic [ref=e660]:
                      - generic [ref=e662]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kd2.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e663] [cursor=pointer]
                    - generic [ref=e666]:
                      - generic [ref=e668]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kdb.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e669] [cursor=pointer]
                    - generic [ref=e672]:
                      - generic [ref=e674]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kca.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e675] [cursor=pointer]
                    - generic [ref=e678]:
                      - generic [ref=e680]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kd.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e681] [cursor=pointer]
                    - generic [ref=e684]:
                      - generic [ref=e686]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkdrca1.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e687] [cursor=pointer]
                    - generic [ref=e690]:
                      - generic [ref=e692]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkdrbca1.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e693] [cursor=pointer]
                    - generic [ref=e696]:
                      - generic [ref=e698]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkm.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e699] [cursor=pointer]
                    - generic [ref=e702]:
                      - generic [ref=e704]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fkmb.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e705] [cursor=pointer]
                    - generic [ref=e708]:
                      - generic [ref=e710]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kdrbca1.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e711] [cursor=pointer]
                    - generic [ref=e714]:
                      - generic [ref=e716]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kdrca1.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e717] [cursor=pointer]
                    - generic [ref=e720]:
                      - generic [ref=e722]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/kmb.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e723] [cursor=pointer]
                    - generic [ref=e726]:
                      - generic [ref=e728]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fnaxn.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e729] [cursor=pointer]
                    - generic [ref=e732]:
                      - generic [ref=e734]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=mod%2Fna3n.mod \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e735] [cursor=pointer]
                    - generic [ref=e738]:
                      - generic [ref=e740]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/assets/618b7707-de22-46aa-9c94-2cc9c01d2f99/download?asset_path=node_sets.json \"HTTP/1.1 307 Temporary Redirect\""
                      - button "Copy log message" [ref=e741] [cursor=pointer]
                    - generic [ref=e744]:
                      - generic [ref=e746]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/naxn.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e747] [cursor=pointer]
                    - generic [ref=e750]:
                      - generic [ref=e752]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/km.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e753] [cursor=pointer]
                    - generic [ref=e756]:
                      - generic [ref=e758]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/node_sets.json?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e759] [cursor=pointer]
                    - generic [ref=e762]:
                      - generic [ref=e764]: "INFO:httpx2:HTTP Request: GET https://entitycore-data-staging.s3.amazonaws.com/public/c16be625-0049-49ff-bcb9-b83833057e12/654d234b-c740-4364-bf71-485e10990325/assets/circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/sonata_circuit/mod/na3n.mod?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132247Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e765] [cursor=pointer]
                    - generic [ref=e768]:
                      - generic [ref=e770]: INFO:entitysdk.staging.circuit:Circuit e99df8a3-2f86-481d-82da-6c2ce3a5d555 staged at obi-output/entity_cache/sonata_circuit/e99df8a3-2f86-481d-82da-6c2ce3a5d555/circuit_config.json
                      - button "Copy log message" [ref=e771] [cursor=pointer]
                    - generic [ref=e774]:
                      - generic [ref=e776]: "INFO:obi_one.utils.benchmark:[BENCHMARK] {\"resolve_circuit\": {\"duration_s\": 0.81, \"mem_before_mb\": 202.74, \"mem_after_mb\": 210.97, \"mem_delta_mb\": 8.23, \"peak_mem_mb\": 210.97}}"
                      - button "Copy log message" [ref=e777] [cursor=pointer]
                    - generic [ref=e780]:
                      - generic [ref=e782]: "INFO:obi_one.utils.benchmark:[BENCHMARK] {\"add_node_set\": {\"duration_s\": 0.1, \"mem_before_mb\": 210.97, \"mem_after_mb\": 213.8, \"mem_delta_mb\": 2.83, \"peak_mem_mb\": 213.8}}"
                      - button "Copy log message" [ref=e783] [cursor=pointer]
                    - generic [ref=e786]:
                      - generic [ref=e788]: INFO:obi_one.scientific.tasks.circuit_extraction.task:Extracting subcircuit from 'CircuitFromID_e99df8a3-2f86-481d-82da-6c2ce3a5d555'
                      - button "Copy log message" [ref=e789] [cursor=pointer]
                    - generic [ref=e792]:
                      - generic [ref=e794]: "WARNING:brainbuilder.utils.sonata.split_population:Population 'external_hippocampus_neurons': dropping properties not present in all merged sources: ['model_template']"
                      - button "Copy log message" [ref=e795] [cursor=pointer]
                    - generic [ref=e798]:
                      - generic [ref=e800]: "INFO:obi_one.utils.benchmark:[BENCHMARK] {\"split_subcircuit\": {\"duration_s\": 0.33, \"mem_before_mb\": 213.8, \"mem_after_mb\": 224.95, \"mem_delta_mb\": 11.15, \"peak_mem_mb\": 224.95}}"
                      - button "Copy log message" [ref=e801] [cursor=pointer]
                    - generic [ref=e804]:
                      - generic [ref=e806]: INFO:obi_one.utils.circuit:Copying morphologies for population 'hippocampus_neurons' (1)
                      - button "Copy log message" [ref=e807] [cursor=pointer]
                    - generic [ref=e810]:
                      - generic "12/18/2026, 1:22:48 PM" [ref=e811]: 1:22:48 PM
                      - generic [ref=e812]: INFO:obi_one.utils.circuit:Copying 1 containerized .h5 morphologies
                      - button "Copy log message" [ref=e813] [cursor=pointer]
                    - generic [ref=e816]:
                      - generic [ref=e818]: INFO:obi_one.utils.circuit:Copied 1 morphologies into container (0 already existed)
                      - button "Copy log message" [ref=e819] [cursor=pointer]
                    - generic [ref=e822]:
                      - generic [ref=e824]: INFO:obi_one.utils.circuit:Copying 22 mechanisms (.mod) for population 'hippocampus_neurons' (1)
                      - button "Copy log message" [ref=e825] [cursor=pointer]
                    - generic [ref=e828]:
                      - generic [ref=e830]: INFO:obi_one.utils.circuit:Copying 1 biophysical neuron models (.hoc) for population 'hippocampus_neurons' (1)
                      - button "Copy log message" [ref=e831] [cursor=pointer]
                    - generic [ref=e834]:
                      - generic [ref=e836]: "INFO:obi_one.utils.benchmark:[BENCHMARK] {\"copy_morph_hoc_mod\": {\"duration_s\": 0.55, \"mem_before_mb\": 224.95, \"mem_after_mb\": 237.74, \"mem_delta_mb\": 12.79, \"peak_mem_mb\": 237.74}}"
                      - button "Copy log message" [ref=e837] [cursor=pointer]
                    - generic [ref=e840]:
                      - generic [ref=e842]: INFO:obi_one.scientific.tasks.circuit_extraction.task:Extraction DONE
                      - button "Copy log message" [ref=e843] [cursor=pointer]
                    - generic [ref=e846]:
                      - generic [ref=e848]: WARNING:obi_one.utils.circuit_validation:SONATA validation found 5 warning(s)
                      - button "Copy log message" [ref=e849] [cursor=pointer]
                    - generic [ref=e852]:
                      - generic "12/18/2026, 1:22:49 PM" [ref=e853]: 1:22:49 PM
                      - generic [ref=e854]: "INFO:obi_one.db_sdk.registration.circuit.register:Circuit size & properties: scale=single, neurons=1, synapses=10498, connections=9357, has_morphologies=True, has_point_neurons=False, has_electrical_cell_models=True, has_spines=False"
                      - button "Copy log message" [ref=e855] [cursor=pointer]
                    - generic [ref=e858]:
                      - generic [ref=e860]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e861] [cursor=pointer]
                    - generic [ref=e864]:
                      - generic [ref=e866]: INFO:obi_one.db_sdk.registration.circuit.register:Circuit 'rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__5745__cAC__SP_CCKBC__E2E-single-neuron-extraction' registered under ID 74701341-5efb-4ef9-8bfb-bb2fa286e271
                      - button "Copy log message" [ref=e867] [cursor=pointer]
                    - generic [ref=e870]:
                      - generic [ref=e872]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/entitycore/derivation \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e873] [cursor=pointer]
                    - generic [ref=e876]:
                      - generic [ref=e878]: INFO:obi_one.db_sdk.registration.circuit.links:Derivation link 'circuit_extraction' registered
                      - button "Copy log message" [ref=e879] [cursor=pointer]
                    - generic [ref=e882]:
                      - generic [ref=e884]: "INFO:httpx2:HTTP Request: GET https://staging.cell-a.openbraininstitute.org/api/entitycore/derivation?generated__id=e99df8a3-2f86-481d-82da-6c2ce3a5d555&derivation_type=emodel_circuit&page=1 \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e885] [cursor=pointer]
                    - generic [ref=e888]:
                      - generic [ref=e890]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/entitycore/derivation \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e891] [cursor=pointer]
                    - generic [ref=e894]:
                      - generic [ref=e896]: INFO:obi_one.db_sdk.registration.circuit.links:Derivation link 'emodel_circuit' registered
                      - button "Copy log message" [ref=e897] [cursor=pointer]
                    - generic [ref=e900]:
                      - generic [ref=e902]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/assets/directory/multipart-upload/initiate \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e903] [cursor=pointer]
                    - generic [ref=e906]:
                      - generic [ref=e908]: INFO:entitysdk.multipart_upload:Parts are concurrently uploaded using threads.
                      - button "Copy log message" [ref=e909] [cursor=pointer]
                    - generic [ref=e912]:
                      - generic [ref=e914]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/circuit_config.json?uploadId=_iBe4KwDN6BMQiAQz5lBpMKCQX8szf3bWONRt0dKPhu.jzdnz5DQOcE38TgnVXcQLvptK_9hj6vXFm80R3g6CZU6bpSQugbl4nVEXQDg2Hl7gQtfnmLOhpvF5Vs1AFU6XtIGJRmhPqABF7gPuJEHlHbTMcV3AePqQl0CzRF2hr8-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e915] [cursor=pointer]
                    - generic [ref=e918]:
                      - generic [ref=e920]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/node_sets.json?uploadId=8Iqrp3N4m_9OPopxttQ9EWvFfnQbIVroyJ4HPa7kbwyEzvp3QEFpx2Ofhj2HpmtU8tuJrIF2n7jmY0LX2e9gMKmxgwZJRgNAb5BrhTVerg90wjSLkLo6d2EdurqkWDON8FWaj6l3PpXRDWOxCoGgFQLbNflLmhy50n1TwIGthDI-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e921] [cursor=pointer]
                    - generic [ref=e924]:
                      - generic [ref=e926]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/id_mapping.json?uploadId=BTc1WAZO5uGu1OqhXqLms.Q_xJdDYXWS2AX4zsndJZK2Zh2.n8.eOHavMIqgz0lSI6LBZm3HM3Z.Mlc1ga4.ndjKVfuPZ3G.hY83WoU7yY82uZj7UN_hVbw0wYRWT2rDQOuhVpGQfuOSZwj7xzKr66w8zboo6pxEe2e0TqCa9G0-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e927] [cursor=pointer]
                    - generic [ref=e930]:
                      - generic [ref=e932]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/hippocampus_neurons/nodes.h5?uploadId=FoPGSSYguAV_ITYX0pkwLpDomt8O53UM8NvAmcZN84eRug4E4c73Wtg0qpqz5qL4dtOuziF.***REDACTED***-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e933] [cursor=pointer]
                    - generic [ref=e936]:
                      - generic [ref=e938]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kadist.mod?uploadId=tnUTS0z6_GCgZTQ.WwOT2wxy.X_W4873hBe30IO5KL6fXjADFKepBtGeeFKMzfxSXsF0OONA8tfPYW463jj1bDH774WtABygSA9caJNsApcn0gXqvGUSH82VdxB.iUs9y2YaEPa8N8sOw.bnh_vDYdhN.8yL6f0gwHOX9kcEnQQ-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e939] [cursor=pointer]
                    - generic [ref=e942]:
                      - generic [ref=e944]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/external_hippocampus_neurons__hippocampus_neurons__chemical_synapse.h5?uploadId=RBd.KsWlRdeziRf5o_sCl4IwNBxtFZVcBqa92pEp9PsQrD9420UCAsYDZO12j0KqE26gqodApXSK.f5k690TcKIXuZ1Gz030QTOQlrvmzMwL.LlhasVHW1XQesUq8JWqXBMnkxYRY54Ktuk0giIAbP8S6WbcGitIGBPayYGHWaU-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e945] [cursor=pointer]
                    - generic [ref=e948]:
                      - generic [ref=e950]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/cacummb.mod?uploadId=8a41FdPDGQZJc3iWn9onuCRunR5sjA0Dlj9BQ1KTIkE_f1Cyypf33MuNIfCRY6_WRLXcTcwG4tUeUQhdUICtq5G9eEBnwHN45CZFzRNZLCOqcc.Nm2AJVv51ViCZ1x0j79zdndsEr44EIA22mQBe4ucUHZ9qlAZJy_J0zK2r.s8-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e951] [cursor=pointer]
                    - generic [ref=e954]:
                      - generic [ref=e956]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/naxn.mod?uploadId=8Vg_DfvHtBJFcoXA7FwF2mkvqgW5nRhq4LwU8o7U.K8gqMwUN2oEZWAzVrW5ziPUi__bMTgh..2jUCLOooarKMG4YI39bYjhkWrUeliUn2opprn2Bv27wTLCXbZzK.ZQeDHgrYoclR3huMV5syeXmGbZFgPlJpoxftYIMjcJVn4-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e957] [cursor=pointer]
                    - generic [ref=e960]:
                      - generic [ref=e962]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/na3n.mod?uploadId=uPXKlKJne.8kQl9UXdl3AfdMTFf7RjCdYONqHHHH8Go28IsrL6oE0OYdeuJzDx.pteUokCzxx3NDZMA343cjRqb.***REDACTED***-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e963] [cursor=pointer]
                    - generic [ref=e966]:
                      - generic [ref=e968]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/cal2.mod?uploadId=KHgbbsgL68PhxqB.sslgMA1N43IDta4a7Uw5a5xTgbS9lnDly78vXXX.***REDACTED***.kbuspnmT.bDCvfr3CnaXFU-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e969] [cursor=pointer]
                    - generic [ref=e972]:
                      - generic [ref=e974]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kd2.mod?uploadId=gKRxrv2_J0QmZqyCrRsI.LwEfCdTkrkTfENw9puNhUT_IniyRkOmgUSHCiNSK8oZ2dXYtPQLM3R_BXe4_URtwRcTBttFE80DX2Z.vdsFZ0pbNDHehEse2QhExGqX64crAwOHvsVr4Nn2V1Jrf_CkZSOXhyyLDR4cn3a20RvA9UM-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e975] [cursor=pointer]
                    - generic [ref=e978]:
                      - generic [ref=e980]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/cat.mod?uploadId=V_k3Xg.Ohc8H05Q8JVGu8._xXrNOK3nIYIeZr5kN5pRWWtH8oZ9ED.OdrSm96RExtwedktukkYvrP5vLzE7HCbAO21OfBa.***REDACTED***.vqA-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e981] [cursor=pointer]
                    - generic [ref=e984]:
                      - generic [ref=e986]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/ProbGABAAB_EMS.mod?uploadId=qXUN1.TSzWZym7MVxA8XJVQW45wNk0O0LBlpvbL4mE8M1nv6kuaA_qmIEQiHmDGbAaso7uycXMLQbXT8DdVKR5.Q8E5Fy4lWBCwbIcMSRuM2OZW.Y7__EzoWS0zbv5vJ2tijSCcZyYFo2UCSJipyPIObIE.5b6w4I.Xwwo50yR4-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e987] [cursor=pointer]
                    - generic [ref=e990]:
                      - generic [ref=e992]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kdb.mod?uploadId=HQYJZuzyxPpg.***REDACTED***.URe_DGc9ncNdo8OWE8mEiE6TQUJFZAsyGihbPKrtM0f4BCxP5ozvMVlJsr0Eq2UMimHlJA-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e993] [cursor=pointer]
                    - generic [ref=e996]:
                      - generic [ref=e998]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kdrbca1.mod?uploadId=XR0gllrRAGS48HjtOHnpKRzOviTVWxv68EQYc6W.p.gcyRntIQw3xb8f8H_K4WXSROt_CzY0bnxQ9mWChBGBUOn6SwT0gvryPrr88yzg3MChZW95kFIJYTXZV7QppvUcCNiJpeCssUYR70DV_z0vOvvOyJg2nZ0OPdl39zOYXxA-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e999] [cursor=pointer]
                    - generic [ref=e1002]:
                      - generic [ref=e1004]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/cagk.mod?uploadId=4KjVNfw4tP9K2WvJIWIM5unTdZ_pMXUlDvzAkuKjRIvwkcYb8a0GcHTCMx8nFSTTYTUPTZiNx7iLO7NZ47x6s43SJG6RACzJHhaiaREJO5s1jlHgbGupprvvSmg20e.Q8Uwaf3ruQ0ZTp1q3ZNYrusHDUeYPKhW2PpxYdEakTZ0-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1005] [cursor=pointer]
                    - generic [ref=e1008]:
                      - generic "12/18/2026, 1:22:50 PM" [ref=e1009]: 1:22:50 PM
                      - generic [ref=e1010]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kd.mod?uploadId=YQY.cnY8SUEmAtFX76Ot6EoC3v2D87ykV91p2Hgumi.EZSifd19u3Q6VemsU.0SPdpw2mUS79NAyDqA_IZatKvk1a4FsT3gjqVQOxaxA1anvfdSAvJ6k6f1128WNQPGGefxzx.eNaSW0K..oNpGZvhekXeMREvGtfbF0WDRrABs-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1011] [cursor=pointer]
                    - generic [ref=e1014]:
                      - generic [ref=e1016]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/km.mod?uploadId=JUtef8GEVS9H56XDqv_ojo5QxEsLEXYJFD.hm6BB4ZLIwryiXlVdznPK8gEuH0IcS9bsSw5N.Ymji_HAvzGiPN5ItMdpWzBrx2ELkOmCM3IUUn9h_NBawqQg0KZ6a3LNd6Doq.VU9YoOvcAoy_5iHSqa5TN3..ZrLALR_KUjopg-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1017] [cursor=pointer]
                    - generic [ref=e1020]:
                      - generic [ref=e1022]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kmb.mod?uploadId=aWSJ.4.SLn7avcEscWQ9H5C_2gl3usKplA_6JMi.E2aarkNogwxQcMoSLb0ZIpfAXaB4fAnMmCQk3FnwQIyucRkbySgAAiw_1dLPIzlAjKSBxcuXU035e_TN_NE3KPl68TNosDJeyBzu_bDn0p5WJLqK4dCHFUmJcJjbdRm5P5Q-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1023] [cursor=pointer]
                    - generic [ref=e1026]:
                      - generic [ref=e1028]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/gap.mod?uploadId=X2.eG91g3iDu8FQC0CfSuDnhG9EnclbFbmsLCi1YQ3uifinwOmYMpMyR42lusWlOjB5rKsaDx8Lgs9ROz2nE_M9Knp3e_8jjc5Ro5JKJaaNlcyIjDmOo6IWCoCrjxVMn3NT5PS0IXleLiiCj4k3LiR07PZIU9heBKjB7wmz5aog-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1029] [cursor=pointer]
                    - generic [ref=e1032]:
                      - generic [ref=e1034]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kdrca1.mod?uploadId=dk6fJ7uCzSfWD1BGYip.54n4KvmzybAiLc3inxx17SlHGYjzEch0Rr99Vh7DGVA3vnfKPPAsLOWF50.nsBxBgansK9vFlq5hRCZxr9Qywr_pkMqzI4Ri5UbYHQalD.Tf3Wwj2juMSi3CD9Mt5d.hmA37rMW44kFQxpoBBBMZy84-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1035] [cursor=pointer]
                    - generic [ref=e1038]:
                      - generic [ref=e1040]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/h.mod?uploadId=ioTvSpREHdmPhhjqiUGij8K.5FALi.rpPSZ6_QD33RsXPbfy9jYVuERGYIHR5eLtYWNy2pfcBEZ2hi_wnltoTshtRL0866xLUhlA7VwTeFeHf.fTgIuzOhKTS3A8fhdqZY4.gJn.PN37fZQ.fR1Ytwtf0lE5h3fPMSFXb_CcqEE-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1041] [cursor=pointer]
                    - generic [ref=e1044]:
                      - generic [ref=e1046]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/cacumm.mod?uploadId=YPQkkkpGWkdURqI8OvAY3z4PcPQd_eRG2vuSup.45IROEoCpK6N_hrYA_O.bqhvjxu6jFvw24LFzG9x9HxP33K3_KEwNmlXs6S3Ft6mRW3U0v1YoXjdXZuaTixJF9lg417mQuHpGdtDmb4TMaHgn1DuGKFXc_n2HB14JrS1Re6U-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1047] [cursor=pointer]
                    - generic [ref=e1050]:
                      - generic [ref=e1052]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/can2.mod?uploadId=Ll542PyzAYJhyrgYv0dgELst38K34Kc77Dq4ZwqVj0K_nW.FcbRl536UJM0VQOkrI_ZAGsw_JvoCnU4ehPDTFzOHGjp0KqpCYCVFh79gePrlyxC.tTxrEvkONtiCOYAsOJ61shdbo3_TAFICpXyPTW.0G1G4JCIMQ5q9xKRbfvM-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1053] [cursor=pointer]
                    - generic [ref=e1056]:
                      - generic [ref=e1058]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kca.mod?uploadId=QfYCkol5GnXgTsrjlY769tJepHcQqeA4zITSkYt5k53BcSjd3IwDuzej65n13bQt4RHAHRdGHTysj20QvQFDdQC9CgG0M4x8EzfyWq0_XvFRzrVzY5JS8CbUkH89VX0FXPOk8Q37I7SsQl6Q_jZtINHgpBRwz_pn_vTESK78xyU-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1059] [cursor=pointer]
                    - generic [ref=e1062]:
                      - generic [ref=e1064]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/ProbAMPANMDA_EMS.mod?uploadId=Olrpppvexoc1sZw5oDIDmklauJoz6oKRnxLwY6cNF5WH6aDVTON.2T.97MLTPhghQvj1hlBiXEHs41nXHcXnDoDpCH3Zd64y7Xq6NngHjZXHKQndWqvtava3yTTntea0ApGsTHy0u_UuC2.QLnqA8lx39GWpExfZTCTo4QnuAgY-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1065] [cursor=pointer]
                    - generic [ref=e1068]:
                      - generic [ref=e1070]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/mod/kaprox.mod?uploadId=***REDACTED***.26LlfWr2W7hJGlyDODSvcjwYakkFe1nH8zG96XRoPq9y_bR8c8l_DzH9F1rD4q3o-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1071] [cursor=pointer]
                    - generic [ref=e1074]:
                      - generic [ref=e1076]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/external_hippocampus_neurons/nodes.h5?uploadId=IywlumSQo74PyMC8Prp1h3fvxesptHH8_H9U7WTwCxDl_LSVajRADaJ7g5sRSEkybM.qPRsTfeV5gooxLp._KWnvaH87ODrFsHsqB0.1gyXglUx7UkZ0JLrlCkqaNOPXM3dYakld3XmhS2xpZuFWvE23ksZjH0IHI.CdbKgehaA-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1077] [cursor=pointer]
                    - generic [ref=e1080]:
                      - generic [ref=e1082]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/CA3_projections/nodes.h5?uploadId=U7D2iN9SBTH9.QDPHjS3icTeEUTqixTyj9dsm579uoDaQPGLRDGfSIEKHfnr.H5JaTPCHRmb.d0CANPrDBvHU1NqDXqFQGIdoha207psDoL4nmiCqZo_Z7S4sbbFZ_2cAdmTINh6wTe_uevfCFOJzvovss3wPXDb.YTs2PmG_VM-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1083] [cursor=pointer]
                    - generic [ref=e1086]:
                      - generic [ref=e1088]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/CA3_projections__hippocampus_neurons__chemical_synapse/edges.h5?uploadId=0SGkgI_0NwyftPB0oI2qcf_C0wds3E9jdDKy33AyVoivIsNilZBB316PUP0wAevOK7nFGS0YzsfrKmKfZodryjwilgkXIYbofIB47gNWZkDLlEYTo9KcWr_wevO593OH6Mkr6pYMsnMUE37yNc5qc99WfxUZRjS4ziqMC1mNYkw-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1089] [cursor=pointer]
                    - generic [ref=e1092]:
                      - generic [ref=e1094]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/components/biophysical_neuron_models/CA1_int_cAC_031031AM1_2019032815001.hoc?uploadId=MYJyTCe7lnh0cqreA4RNfWaTeRFr6uet40lW0.XVPOAcsqd2gMd62fTIo_8wc4gQnDrFAxxjfwlzdvUiAWS.m6xyURzelkJH4u67kbNUiSMRl8I6d4Htd3QBTa_.tZet6WFDSBikwgC._UBVbusRarp6LdelVCjiu.JIv9I6WoI-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1095] [cursor=pointer]
                    - generic [ref=e1098]:
                      - generic [ref=e1100]: "INFO:httpx2:HTTP Request: PUT https://entitycore-data-staging.s3.amazonaws.com/private/0f1a91f7-e871-4780-8f94-79ae61d32d51/3a5d6884-368c-41f9-b09e-5b615a1e9aa9/assets/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/sonata_circuit/components/merged-morphologies.h5?uploadId=1dw_yCWTgpZ5UKmAsaIjYcYA1M2ZZj_XyHJ1Mo.***REDACTED***.31IyzznIcSCmTaReRqXLhOBC0nqH2R6IujTQ-&partNumber=1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=[REDACTED_AWS_KEY]%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T132249Z&X-Amz-Expires=21600&X-Amz-SignedHeaders=host&X-Amz-Security-Token=[REDACTED] \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1101] [cursor=pointer]
                    - generic [ref=e1104]:
                      - generic [ref=e1106]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/assets/346a0220-884c-44e3-b0af-1c664bc1fa6a/directory/multipart-upload/complete \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1107] [cursor=pointer]
                    - generic [ref=e1110]:
                      - generic [ref=e1112]: INFO:obi_one.db_sdk.circuit:'sonata_circuit' asset uploaded under asset ID 346a0220-884c-44e3-b0af-1c664bc1fa6a
                      - button "Copy log message" [ref=e1113] [cursor=pointer]
                    - generic [ref=e1116]:
                      - generic [ref=e1118]: INFO:obi_one.db_sdk.registration.circuit.assets:'sonata_circuit' asset uploaded under ID 346a0220-884c-44e3-b0af-1c664bc1fa6a
                      - button "Copy log message" [ref=e1119] [cursor=pointer]
                    - generic [ref=e1122]:
                      - generic [ref=e1124]: INFO:obi_one.utils.circuit:No overview figure available; skipping generation.
                      - button "Copy log message" [ref=e1125] [cursor=pointer]
                    - generic [ref=e1128]:
                      - generic "12/18/2026, 1:22:51 PM" [ref=e1129]: 1:22:51 PM
                      - generic [ref=e1130]: INFO:obi_one.db_sdk.registration.circuit.generate:No overview image generated; skipping registration.
                      - button "Copy log message" [ref=e1131] [cursor=pointer]
                    - generic [ref=e1134]:
                      - generic [ref=e1136]: INFO:obi_one.utils.circuit:No overview figure available; skipping generation.
                      - button "Copy log message" [ref=e1137] [cursor=pointer]
                    - generic [ref=e1140]:
                      - generic [ref=e1142]: INFO:obi_one.db_sdk.registration.circuit.generate:No sim designer image generated; skipping registration.
                      - button "Copy log message" [ref=e1143] [cursor=pointer]
                    - generic [ref=e1146]:
                      - generic [ref=e1148]: "INFO:obi_one.scientific.tasks.folder_compression.task:Info: Running gz compression on 'circuit_folder'..."
                      - button "Copy log message" [ref=e1149] [cursor=pointer]
                    - generic [ref=e1152]:
                      - generic [ref=e1154]: INFO:obi_one.scientific.tasks.folder_compression.task:DONE (Duration 00h:00min:00s; File size 1.6MB)
                      - button "Copy log message" [ref=e1155] [cursor=pointer]
                    - generic [ref=e1158]:
                      - generic [ref=e1160]: INFO:obi_one.utils.circuit:Circuit folder compressed into obi-output/0__COMPRESSED__/circuit.tar.gz
                      - button "Copy log message" [ref=e1161] [cursor=pointer]
                    - generic [ref=e1164]:
                      - generic [ref=e1166]: "INFO:httpx2:HTTP Request: POST https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit/74701341-5efb-4ef9-8bfb-bb2fa286e271/assets \"HTTP/1.1 201 Created\""
                      - button "Copy log message" [ref=e1167] [cursor=pointer]
                    - generic [ref=e1170]:
                      - generic [ref=e1172]: INFO:obi_one.db_sdk.circuit:'compressed_sonata_circuit' asset uploaded under asset ID 791d9ceb-b2ce-4a4a-a11a-c28cd6701044
                      - button "Copy log message" [ref=e1173] [cursor=pointer]
                    - generic [ref=e1176]:
                      - generic [ref=e1178]: INFO:obi_one.db_sdk.registration.circuit.assets:'compressed_sonata_circuit' asset uploaded under asset ID 791d9ceb-b2ce-4a4a-a11a-c28cd6701044
                      - button "Copy log message" [ref=e1179] [cursor=pointer]
                    - generic [ref=e1182]:
                      - generic [ref=e1184]: "INFO:obi_one.utils.benchmark:[BENCHMARK] {\"register_circuit\": {\"duration_s\": 3.61, \"mem_before_mb\": 237.74, \"mem_after_mb\": 253.03, \"mem_delta_mb\": 15.29, \"peak_mem_mb\": 253.04}}"
                      - button "Copy log message" [ref=e1185] [cursor=pointer]
                    - generic [ref=e1188]:
                      - generic [ref=e1190]: "INFO:httpx2:HTTP Request: PATCH https://staging.cell-a.openbraininstitute.org/api/entitycore/task-activity/cc6c334d-054a-4408-a1b4-a35a1f28e93e \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1191] [cursor=pointer]
                    - generic [ref=e1194]:
                      - generic "12/18/2026, 1:22:52 PM" [ref=e1195]: 1:22:52 PM
                      - generic [ref=e1196]: INFO:obi_one.db_sdk.db_sdk:TaskActivity updated with generated_ids
                      - button "Copy log message" [ref=e1197] [cursor=pointer]
                    - generic [ref=e1200]:
                      - generic [ref=e1202]: INFO:obi_one.scientific.tasks.circuit_extraction.task:Registration DONE
                      - button "Copy log message" [ref=e1203] [cursor=pointer]
                    - generic [ref=e1206]:
                      - generic [ref=e1208]: "INFO:obi_one.utils.benchmark:[BENCHMARK] {\"cleanup\": {\"duration_s\": 0.1, \"mem_before_mb\": 253.03, \"mem_after_mb\": 253.03, \"mem_delta_mb\": 0.0, \"peak_mem_mb\": 253.03}}"
                      - button "Copy log message" [ref=e1209] [cursor=pointer]
                    - generic [ref=e1212]:
                      - generic [ref=e1214]: "INFO:obi_one.utils.benchmark:[BENCHMARK SUMMARY] {\"benchmarks\": {\"resolve_circuit\": {\"duration_s\": 0.81, \"mem_before_mb\": 202.74, \"mem_after_mb\": 210.97, \"mem_delta_mb\": 8.23, \"peak_mem_mb\": 210.97}, \"add_node_set\": {\"duration_s\": 0.1, \"mem_before_mb\": 210.97, \"mem_after_mb\": 213.8, \"mem_delta_mb\": 2.83, \"peak_mem_mb\": 213.8}, \"split_subcircuit\": {\"duration_s\": 0.33, \"mem_before_mb\": 213.8, \"mem_after_mb\": 224.95, \"mem_delta_mb\": 11.15, \"peak_mem_mb\": 224.95}, \"copy_morph_hoc_mod\": {\"duration_s\": 0.55, \"mem_before_mb\": 224.95, \"mem_after_mb\": 237.74, \"mem_delta_mb\": 12.79, \"peak_mem_mb\": 237.74}, \"register_circuit\": {\"duration_s\": 3.61, \"mem_before_mb\": 237.74, \"mem_after_mb\": 253.03, \"mem_delta_mb\": 15.29, \"peak_mem_mb\": 253.04}, \"cleanup\": {\"duration_s\": 0.1, \"mem_before_mb\": 253.03, \"mem_after_mb\": 253.03, \"mem_delta_mb\": 0.0, \"peak_mem_mb\": 253.03}}, \"benchmarked_time_s\": 5.5, \"total_execution_time_s\": 5.56, \"unbenchmarked_time_s\": 0.06, \"unbenchmarked_percentage\": 1.1}"
                      - button "Copy log message" [ref=e1215] [cursor=pointer]
                    - generic [ref=e1218]:
                      - generic [ref=e1220]: INFO:obi_one.utils.benchmark:Benchmark results saved to obi-output/0__BENCHMARK__/benchmark_results.json
                      - button "Copy log message" [ref=e1221] [cursor=pointer]
                    - generic [ref=e1224]:
                      - generic [ref=e1226]: "INFO:httpx2:HTTP Request: PATCH https://staging.cell-a.openbraininstitute.org/api/entitycore/task-activity/cc6c334d-054a-4408-a1b4-a35a1f28e93e \"HTTP/1.1 200 OK\""
                      - button "Copy log message" [ref=e1227] [cursor=pointer]
                - generic [ref=e1230]:
                  - generic [ref=e1231]:
                    - button "LOG 1:22:52 PM 2 lines" [expanded] [ref=e1232] [cursor=pointer]:
                      - generic [ref=e1235]: LOG
                      - generic [ref=e1236]: 1:22:52 PM
                      - generic [ref=e1237]: 2 lines
                    - button "Copy these lines" [ref=e1238] [cursor=pointer]
                  - generic [ref=e1241]:
                    - generic [ref=e1242]:
                      - generic "12/18/2026, 1:22:52 PM" [ref=e1243]: 1:22:52 PM
                      - generic [ref=e1244]: "[PHASE] Task execution completed in 12.30s"
                      - button "Copy log message" [ref=e1245] [cursor=pointer]
                    - generic [ref=e1248]:
                      - generic [ref=e1250]: Task execution completed.
                      - button "Copy log message" [ref=e1251] [cursor=pointer]
                - generic [ref=e1254]:
                  - generic [ref=e1255]:
                    - button "STATUS 1:22:52 PM" [expanded] [ref=e1256] [cursor=pointer]:
                      - generic [ref=e1259]: STATUS
                      - generic [ref=e1260]: 1:22:52 PM
                    - button "Copy these lines" [ref=e1261] [cursor=pointer]
                  - generic [ref=e1265]:
                    - generic "12/18/2026, 1:22:52 PM" [ref=e1266]: 1:22:52 PM
                    - generic [ref=e1267]: done
                    - button "Copy log message" [ref=e1268] [cursor=pointer]
              - button "Scroll to top" [ref=e1271] [cursor=pointer]
          - generic:
            - button "Back to the results"
    - button "expand AI assistant" [ref=e1273] [cursor=pointer]:
      - generic [ref=e1276]: OBI Assistant
  - alert [ref=e1277]: Category
  - generic [ref=e1278]:
    - alert
    - alert
```

# Test source

```ts
  1   | /** Checks the files a campaign shows, before and after it runs. */
  2   | 
  3   | import { scanConfigResults } from '@locators/scan-config';
  4   | import { expect, type Locator, type Page } from '@playwright/test';
  5   | 
  6   | import { NO_NAVIGATION } from '../interactions';
  7   | import type { ScanConfigCase, ScanConfigCompleted, ScanConfigView } from '../scan-config';
  8   | 
  9   | /** The file every run logs to. */
  10  | export const LOG_FILE = 'Task Log';
  11  | 
  12  | /**
  13  |  * How long a file list may take to settle once the run has finished. The
  14  |  * outputs are fetched one by one after "done", and a circuit's polls for its
  15  |  * visualization for twenty seconds.
  16  |  */
  17  | const FILES_SETTLE_WITHIN = 60_000;
  18  | 
  19  | /**
  20  |  * A seed names a file exactly, or by its start with a trailing `*`: the
  21  |  * recording array obi-one registers is named after the circuit's id, which
  22  |  * differs on every deployment.
  23  |  */
  24  | const PREFIX = '*';
  25  | 
  26  | function fileSelector(name: string): string {
  27  |   return name.endsWith(PREFIX)
  28  |     ? `[data-file-name^="${name.slice(0, -PREFIX.length)}"]`
  29  |     : `[data-file-name="${name}"]`;
  30  | }
  31  | 
  32  | /**
  33  |  * Opens every shut group in a panel.
  34  |  *
  35  |  * A simulation folds its files into groups — "Circuit", "Simulation",
  36  |  * "Simulation Result" — that start shut and render no file row until opened;
  37  |  * a build lists its files flat, and then there is nothing to open. A group's
  38  |  * button is the only one in the panel that says whether it is expanded.
  39  |  *
  40  |  * Picked by the attribute, not its value: a locator re-resolves on every use,
  41  |  * so one filtered to the shut groups points at the next shut group as soon as
  42  |  * the clicked one opens, and the check that it opened then reads the wrong one.
  43  |  */
  44  | export async function openGroups(panel: Locator): Promise<void> {
  45  |   for (const group of await panel.locator('button[aria-expanded]').all()) {
  46  |     if ((await group.getAttribute('aria-expanded')) === 'true') continue;
  47  |     await group.click(NO_NAVIGATION);
  48  |     await expect(group).toHaveAttribute('aria-expanded', 'true');
  49  |   }
  50  | }
  51  | 
  52  | /**
  53  |  * Opens a simulation's spike file, so its row reads as its population.
  54  |  *
  55  |  * A spike row is named after the population the spike viewer reads from the
  56  |  * file, or the circuit's config before that. An ME-model has no circuit, so its
  57  |  * row reads as the bare file, "spikes", until the file is opened, then "All"
  58  |  * (core-web-app `simulation-files/index.tsx`). The tab used to open on the
  59  |  * spikes; since the Task Log arrives first (core-web-app #2047) it opens on
  60  |  * that, so the row is opened here, as a scientist would. A circuit's row already
  61  |  * carries its population, and opening it changes nothing.
  62  |  *
  63  |  * Picked by its tag: the row's own name is what is about to change.
  64  |  */
  65  | async function openSpikes(panel: Locator): Promise<boolean> {
  66  |   const spikes = panel
  67  |     .locator('[data-file-name]')
  68  |     .filter({ has: panel.page().getByText('Spikes', { exact: true }) });
  69  |   if ((await spikes.count()) === 0) return false;
  70  |   // The first: a circuit's spike file is a row per population, all one file.
  71  |   await spikes.first().click(NO_NAVIGATION);
  72  |   return true;
  73  | }
  74  | 
  75  | async function checkFiles(
  76  |   panel: Locator,
  77  |   names: string[],
  78  |   { opensSpikes = false }: { opensSpikes?: boolean } = {}
  79  | ): Promise<void> {
  80  |   const files = panel.locator('[data-file-name]');
  81  |   let spikesOpened = false;
  82  | 
  83  |   // Comparing the names, not the count, so a changed output prints what changed.
  84  |   // A bounded retry: `toPass()` alone retries until the test runs out of clock,
  85  |   // so a list that will never match held an optimization's page for half an hour.
  86  |   // The groups are opened inside the retry: a result's group arrives, shut,
  87  |   // once the run's files are in.
  88  |   await expect(async () => {
  89  |     await openGroups(panel);
  90  |     // Once: the spike row arrives with the run's other files, and a second
  91  |     // click would only take the selection off a view checked later.
  92  |     if (opensSpikes && !spikesOpened) spikesOpened = await openSpikes(panel);
  93  |     const shown = await files.evaluateAll((items) =>
  94  |       items.map((item) => item.getAttribute('data-file-name') ?? '')
  95  |     );
  96  |     expect(shown.map((file) => asNamed(file, names)).toSorted()).toEqual(names.toSorted());
> 97  |   }).toPass({ timeout: FILES_SETTLE_WITHIN });
      |      ^ Error: expect(received).toEqual(expected) // deep equality
  98  | 
  99  |   for (const name of names) {
  100 |     await expect(panel.locator(fileSelector(name))).toBeVisible();
  101 |   }
  102 | }
  103 | 
  104 | /** The name the seed gives a shown file: its prefix entry when one covers it, else itself. */
  105 | export function asNamed(file: string, names: string[]): string {
  106 |   return (
  107 |     names.find((name) => name.endsWith(PREFIX) && file.startsWith(name.slice(0, -PREFIX.length))) ??
  108 |     file
  109 |   );
  110 | }
  111 | 
  112 | /** Checks the input and output files listed right after generation. */
  113 | export async function checkGeneratedFiles(
  114 |   page: Page,
  115 |   configuration: ScanConfigCase
  116 | ): Promise<void> {
  117 |   const results = scanConfigResults(page);
  118 |   const generated = configuration.expect.generated;
  119 | 
  120 |   // A workflow nobody has run through names no files, so it only has to hold some.
  121 |   if (!generated) {
  122 |     await expect(results.inputs.locator('[data-file-name]')).not.toHaveCount(0);
  123 |     return;
  124 |   }
  125 | 
  126 |   await checkFiles(results.inputs, generated.inputs);
  127 |   await checkFiles(results.outputs, generated.outputs);
  128 | }
  129 | 
  130 | /** Checks the files a finished campaign holds, and what each one shows. */
  131 | export async function checkCompletedOutput(
  132 |   page: Page,
  133 |   completed: ScanConfigCompleted
  134 | ): Promise<void> {
  135 |   const results = scanConfigResults(page);
  136 | 
  137 |   await checkFiles(results.inputs, completed.inputs);
  138 |   await checkFiles(results.outputs, completed.outputs, { opensSpikes: true });
  139 | 
  140 |   if (completed.outputs.includes(LOG_FILE)) {
  141 |     await results.file(LOG_FILE).click(NO_NAVIGATION);
  142 |     await expect(results.logs).toContainText('Task execution completed.');
  143 |     await expect(results.preview.entity.card).toHaveCount(0);
  144 |   }
  145 | 
  146 |   for (const [file, shown] of Object.entries(completed.views ?? {})) {
  147 |     await results.file(file).click(NO_NAVIGATION);
  148 |     await checkView(page, shown);
  149 |   }
  150 | }
  151 | 
  152 | /** A list is the text a pane holds; a mapping is the card of the entity a run registered. */
  153 | async function checkView(page: Page, shown: ScanConfigView): Promise<void> {
  154 |   const results = scanConfigResults(page);
  155 | 
  156 |   if (Array.isArray(shown)) {
  157 |     for (const text of shown) {
  158 |       await expect(results.fileView).toContainText(text);
  159 |     }
  160 |     return;
  161 |   }
  162 | 
  163 |   const entity = results.preview.entity;
  164 | 
  165 |   // The file is labelled by what it is — "Skeletonized morphology" — while the
  166 |   // card heads itself with the entity's own name, so the two rarely match. The
  167 |   // outputs list has already asserted the label; the properties are the rest.
  168 |   await expect(entity.card).toBeVisible();
  169 |   await expect(entity.viewDetails).toBeVisible();
  170 |   await expect(entity.download).toBeVisible();
  171 | 
  172 |   for (const [label, text] of Object.entries(shown)) {
  173 |     await expect(entity.property(label)).toContainText(text);
  174 |   }
  175 | }
  176 | 
```