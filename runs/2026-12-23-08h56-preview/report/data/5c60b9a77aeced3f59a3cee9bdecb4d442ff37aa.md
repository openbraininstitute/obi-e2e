# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/ion-channel-model-simulation/browse/browse.spec.ts >> Ion channel listing >> See the Ion channel table
- Location: scenarios/data/ion-channel-model-simulation/browse/browse.spec.ts:48:3

# Error details

```
Error: async newContext: Target page, context or browser has been closed
Browser logs:

[pid=6188][err] [1223/081032.176059:INFO:CONSOLE:22] "GLTF 2107.8000000000466 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081036.118719:INFO:CONSOLE:31] "Uncaught Error: Minified React error #419; visit https://react.dev/errors/419 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/154pup_bgae53.js (31)
[pid=6188][err] [1223/081039.418848:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081039.487955:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081039.531798:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081039.574845:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081040.588569:INFO:CONSOLE:22] "GLTF 1134.399999999965 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081041.250306:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081041.713507:INFO:CONSOLE:22] "GLTF 1973.5999999999767 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081041.724416:INFO:CONSOLE:22] "GLTF 1986.100000000035 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081041.785745:INFO:CONSOLE:22] "GLTF 1512.600000000035 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081041.821342:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081042.580377:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081043.546301:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081047.102857:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081054.746263:INFO:CONSOLE:31] "Uncaught Error: Minified React error #419; visit https://react.dev/errors/419 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/154pup_bgae53.js (31)
[pid=6188][err] [1223/081057.934479:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081058.062065:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081058.200104:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081058.233915:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081059.218647:INFO:CONSOLE:22] "GLTF 888.4000000000233 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081059.701366:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081100.172085:INFO:CONSOLE:22] "GLTF 1463.9000000000233 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081100.215353:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081100.688325:INFO:CONSOLE:22] "GLTF 1983 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081100.747918:INFO:CONSOLE:22] "GLTF 1887.8000000000466 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081100.892966:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081103.226546:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081105.303849:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081110.401669:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081115.712453:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081120.878665:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081126.885318:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081132.402495:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/em-cell-mesh?s=all (0)
[pid=6188][err] [1223/081140.943041:INFO:CONSOLE:31] "Uncaught Error: Minified React error #419; visit https://react.dev/errors/419 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/154pup_bgae53.js (31)
[pid=6188][err] [1223/081144.264619:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081144.342967:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081144.366417:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081144.401091:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081145.138449:INFO:CONSOLE:22] "GLTF 836.4000000000233 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081145.926158:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081146.307521:INFO:CONSOLE:22] "GLTF 1780.5 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081146.334154:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081146.604757:INFO:CONSOLE:22] "GLTF 2077.6999999999534 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081146.624708:INFO:CONSOLE:22] "GLTF 1799.3000000000466 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081146.736137:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081147.949504:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081152.158001:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081158.636325:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081204.996949:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081211.013411:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081216.548679:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081222.882774:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081228.602907:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081234.564591:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081241.187695:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/emodel?s=all (0)
[pid=6188][err] [1223/081249.385579:INFO:CONSOLE:31] "Uncaught Error: Minified React error #419; visit https://react.dev/errors/419 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/154pup_bgae53.js (31)
[pid=6188][err] [1223/081252.096194:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081252.184369:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081252.249549:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081252.311770:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081253.585557:INFO:CONSOLE:22] "GLTF 1444 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081254.092130:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081254.795166:INFO:CONSOLE:22] "GLTF 2333 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081254.832319:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081256.544852:INFO:CONSOLE:22] "GLTF 2973.5 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081256.651174:INFO:CONSOLE:22] "GLTF 4189.099999999977 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081256.815504:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081259.380512:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081302.410418:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/experimental-neuron-density?s=all (0)
[pid=6188][err] [1223/081306.454842:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/experimental-neuron-density?s=all (0)
[pid=6188][err] [1223/081313.804160:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/experimental-neuron-density?s=all (0)
[pid=6188][err] [1223/081320.665414:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/experimental-neuron-density?s=all (0)
[pid=6188][err] [1223/081350.479472:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/experimental-neuron-density?s=all (0)
[pid=6188][err] [1223/081356.269091:INFO:CONSOLE:0] "The resource https://main.preview.openbraininstitute.org/_next/static/chunks/3ve68ofh055dp.css was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate `as` value and it is preloaded intentionally.", source: https://main.preview.openbraininstitute.org/app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/119637c8-35b2-4fc6-bd8d-d5384afdc4e0/data/browse/entity/experimental-neuron-density?s=all (0)
[pid=6188][err] [1223/081406.005651:INFO:CONSOLE:31] "Uncaught Error: Minified React error #419; visit https://react.dev/errors/419 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/154pup_bgae53.js (31)
[pid=6188][err] [1223/081409.760179:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081409.810316:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081409.830674:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081409.849495:INFO:CONSOLE:22] "[GetBrainRegionMeshArrayBufferQuery] [object Object] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081411.535814:INFO:CONSOLE:22] "GLTF 1753 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081411.940490:INFO:CONSOLE:22] "GLTF 1833.5 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081411.979284:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081412.108643:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081412.454343:INFO:CONSOLE:22] "GLTF 2347.29999999993 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] [1223/081412.747461:INFO:CONSOLE:36] "No normals found! We will apply smooth shading.", source: https://main.preview.openbraininstitute.org/_next/static/chunks/02b-nq6ah49xh.js (36)
[pid=6188][err] [1223/081414.045474:INFO:CONSOLE:22] "GLTF 3826.0999999999767 msec [object ArrayBuffer] 
[pid=6188][err] ", source: https://main.preview.openbraininstitute.org/_next/static/chunks/11pwezng9fav0.js (22)
[pid=6188][err] Received signal 11 SEGV_MAPERR 000000000038
[pid=6188][err] #0 0x5602ad88634a (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x3ed3349)
[pid=6188][err] #1 0x5602b283a4b4 (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x8e874b3)
[pid=6188][err] #2 0x7ff2ff647dd0 (/usr/lib/x86_64-linux-gnu/libc.so.6+0x47dcf)
[pid=6188][err] #3 0x5602b3d4b0c2 (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0xa3980c1)
[pid=6188][err] #4 0x5602ab96f7f4 (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x1fbc7f3)
[pid=6188][err] #5 0x5602ab976ed8 (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x1fc3ed7)
[pid=6188][err] #6 0x5602ab98615c (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x1fd315b)
[pid=6188][err] #7 0x5602add91de0 (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x43deddf)
[pid=6188][err] #8 0x5602add915db (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x43de5da)
[pid=6188][err] #9 0x5602aea3866f (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x508566e)
[pid=6188][err] #10 0x5602ad884e1a (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x3ed1e19)
[pid=6188][err] #11 0x5602ad883f2b (/home/runner/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell+0x3ed0f2a)
[pid=6188][err] #12 0x7ff2ff6abf2b (/usr/lib/x86_64-linux-gnu/libc.so.6+0xabf2a)
[pid=6188][err] #13 0x7ff2ff73f65c (/usr/lib/x86_64-linux-gnu/libc.so.6+0x13f65b)
[pid=6188][err]   r8: 0000000000000040  r9: 0000000000000000 r10: 0000000000000000 r11: 0000000000000000
[pid=6188][err]  r12: 00007ff000000000 r13: 0000000000000000 r14: 0000000000000000 r15: 00001d94011c82c0
[pid=6188][err]   di: 00001d94011c0d00  si: 00001d940122c8c0  bp: 00007ff2f65f6910  bx: 00001d94012ba180
[pid=6188][err]   dx: 0000000000000000  ax: 00001d94012b9c60  cx: 00001d94002e2580  sp: 00007ff2f65f6880
[pid=6188][err]   ip: 00005602ad024ad5 efl: 0000000000010246 cgf: 002b000000000033 erf: 0000000000000004
[pid=6188][err]  trp: 000000000000000e msk: 0000000000000000 cr2: 0000000000000038
[pid=6188][err] [end of stack trace]
```