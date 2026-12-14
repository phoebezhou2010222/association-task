# RLWM picture learning task — configurable prototype v0.5

Local prototype adapted from Lucy Lai's [Chunking-as-Policy-Compression / experiment_setsize](https://github.com/lucylai96/Chunking-as-Policy-Compression/tree/master/experiment_setsize), using the existing user-supplied ns5 prototype as the base. The original jsPsych runtime, CSS, plugins, jQuery, and consent checkbox/navigation script are preserved. No changes were pushed to GitHub. Not approved for participant recruitment.

## Run locally

1. Unzip the complete folder into a **new directory**, leaving the old copy intact.
2. In Terminal, `cd` into the extracted `experiment_setsize` folder (drag it into Terminal after typing `cd ` if needed).
3. Run `python3 -m http.server 8000` and visit `http://localhost:8000/`. If another server occupies that port, use 8001 instead. If switching directories, stop the old server first (Control+C) or use a new port.
4. Check the draft consent/acknowledgment box, read the instructions, and complete practice and main blocks. At the end, download trial CSV and session JSON.
5. `?test=1` accelerates trial timings 100-fold for software testing only, not for participant data. Keep `demoOnly:true`; turning it off blocks execution, not enables recruitment.

## One set-size parameter

In `config.js`, change only the number in `const RLWM_CONFIG = makeRLWMConfig(5);` to 6 to switch set size. No separate repositories, URLs or random participant assignment are necessary. The default is fixed at 5, as requested by Jay. Both conditions have 10 main blocks, 12 trials per stimulus, a two-stimulus practice block with nine repetitions per item, and three response keys (top-row 1/2/3). All other settings are held constant.

| Property | ns5 | ns6 |
|---|---:|---:|
| Main trials per block | 60 | 72 |
| Main trials | 600 | 720 |
| Practice trials | 18 | 18 |
| Total | 618 | 738 |
| Action distributions | 2-2-1, 3-1-1 | 2-2-2, 3-2-1, 4-1-1 |
| Number of blocks per distribution | 5 each | 3, 3, 4 (extra type randomized) |
| Recurrence lag target | 1–9 | 1–11 |
| ITI assignments per main block | 15 of each | 18 of each |

- ns5: one of each distribution in each consecutive pair, order randomized.
- ns6: three randomly ordered triplets, each containing one of each distribution, plus a randomly chosen extra distribution inserted at a random position. Extra type is balanced in expectation across independently seeded sessions, not guaranteed exact balance across a finite recruited sample. Review this provisional ns6 schedule with the lab before using it. Key identity and stimulus assignment are randomized independently. Neither action distribution nor its schedule is disclosed to the participant; structured scheduling may be learnable.
- Each session randomly samples 10 of the 11 eligible experimental categories (including office supplies) without replacement and randomizes their order. Within each selected category, it randomly samples 5 or 6 distinct pictures from all eligible images (11 per category, except musical instruments: 10). `imagePoolSize:null` means the entire eligible pool, rather than a fixed prefix. The practice uses the tree and xylophone in `img/rlwm/practice/3.jpg` and `4.jpg` in randomized order; two other supplied practice pictures were moved to instructions because they appear in the Canva demonstration. The duplicate xylophone in musical instruments is excluded from experimental selection; its original file and manifest ID are preserved. Photographs may overlap across independently sampled participants and conditions. The session seed and plan preserve reproducibility.

## Trial flow and visual interface

Lucy Lai's `jspsych-instructions` plugin provides Back/Next and page numbers; instructions are rewritten for this task, with both hand-placement images, four original Canva trial slides on page 2, and a visual demonstration of green/red/gray feedback using the instruction-only staircase. `consent.js` and `jspsych-external-html` are used, with a draft `consent.html` that preserves the consent-screen structure and checkbox but does not claim Harvard approval, compensation, or recruitment. Replace this draft with lab-approved materials before data collection.

Each block begins with a self-paced preview of its actual pictures. The response screen contains only the stimulus, displayed until the first valid response or 2,000 ms. Immediate feedback shows the identical picture with a green (correct), red (incorrect), or gray (missed) outline for 500 ms. A brief “Too slow” label is shown only when missed. The blank ITI is selected from 250/500/1000/2000 ms; per-block counts are balanced and shuffled independently of stimulus order. No persistent key labels or response acknowledgment appear during trials. All images are displayed at the same nominal 360px height (subject to screen fit). A progress bar and block accuracy summary use the original jsPsych interface. Accuracy includes misses in the denominator. The next block begins when the participant chooses Next.

With immediate feedback, duration is variable. For 0.8 s mean RT (illustrative, not measured), the scheduled trial phases last about 23.0 min (ns5) or 27.5 min (ns6), excluding self-paced previews, consent, instructions and breaks. The assigned mean ITI is 0.9375 s; trial phases average RT + 0.5 + 0.9375 s, ignoring browser overhead. RT contributes to elapsed delay, so time-based forgetting analyses should use the measured onset timestamps and distinguish experimentally assigned ITI from endogenous RT.

## Sequence design: empirical Collins templates, not recovered source algorithm

The supplied original Expe1/3/5 MAT files have exactly nine presentations of every stimulus in the first 45 trials of each of the 424 ns5 blocks, and in the first 54 trials of each of the 425 ns6 blocks. The first 18 trials of ns2 blocks are also balanced. `scripts/extract_templates.py /path/to/data` regenerates the banks (requires numpy, pandas, scipy and the three original MAT files). The raw datasets are not included.

`sequenceTemplates.js` contains 387 ns2 practice templates, 265 ns5 balanced 45-trial prefixes and 971 balanced 15-trial segments, plus 262 ns6 balanced 54-trial prefixes and 638 balanced 18-trial segments. All are canonically relabeled abstract stimulus orders with no original participant identifiers or responses. A distinct prefix is sampled within each session; stimuli are relabeled randomly. A balanced three-repetition segment is appended. Sample up to 80 candidate tails to avoid long recurrence gaps at the join; retain best if none meet that target. The original stopping criterion is not used. This is a new empirical-template-based construction, not an exact reproduction of Collins's unavailable sequence generator. Templates can repeat between sessions.

References: https://pmc.ncbi.nlm.nih.gov/articles/PMC3390186/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5877949/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5413179/ ; https://doi.org/10.1038/s41562-025-02340-0

## Stimuli

121 photographs from the supplied BOSS archives: 11 per category (including office supplies). Images are resized proportionally to fit 512×512 px on a white canvas; original image content, colors and geometry are preserved. Each category uses recognizable items and visibly different silhouettes; visual review is qualitative, not a perceptual-confusability experiment. All eligible photographs are sampled; four user-supplied photographs have been added (two for instructions and two for practice), with no verified normative ratings for the new files. The 121 original photos remain on disk, but the duplicate xylophone is excluded. The categories, image numbers and original filenames are recorded in `stimulus_manifest.csv` with familiarity, rated visual complexity, object-recognition failure (DKO), category agreement and normative phase. Familiarity and complexity scores are from Brodeur 2010 and 2014; panels differ between the studies. Four images have probable Phase I filename renames (banana01, grape01, watermelon01, carrot01); matching scores are explicitly provisional and need verification. Some reserves (and the drill) are below familiarity 4.0, but all candidate ratings are ≥3.71, and DKO ≤5% for the listed set. Category agreement is distinct from recognition and can be lower for objects that belong to multiple categories. The selected photos have not been independently piloted. Core-six mean complexity varies across categories (approximately 1.85–3.12); these are roughly matched, not fully controlled. Category order is randomized to reduce systematic exposure confounding, but differences still matter. Consider examining category effects and piloting recognition/discrimination before freezing the images.

Sources: Brodeur et al. (2010), https://doi.org/10.1371/journal.pone.0010773 ; Brodeur et al. (2014), https://doi.org/10.1371/journal.pone.0106953 ; BOSS https://sites.google.com/site/bosstimuli/ . The original archives are not redistributed in full. Retain appropriate image attribution and verify usage terms before public deployment.

## Trial data

CSV columns begin with the exact original 17 column names, in original order: `subno, block, ns, time, stimseq, imageseq, folderseq, iterseq, corAseq, choice, key, cor, rew, rt, condition (HC=0,SZ=1), pcor, delay`. `subno` is a session UUID, not numeric; image/folder codes refer to this study's manifest; `key` is the browser jsPsych keycode; `rt` is seconds; missed responses use -1 for choice/key/cor/rew/rt. `pcor` counts prior correct responses for that stimulus, `delay` is trial-index difference since last correct response (empty if none); both are raw history without RT exclusion. `condition (HC=0,SZ=1)` is empty (not a clinical study). No trial dropped at recording time.

Additional columns: `distribution`, `stimulus_onset_ms`, `feedback_onset_ms`, `iti_ms` (assigned blank duration). Main block number is exposure. Derive action entropy from mappings; derive presentation lag and interference from time and stimseq; derive elapsed onset-to-onset time by subtracting stimulus timestamps. Approximate feedback-end to stimulus-onset retention by subtracting previous feedback onset and nominal 500 ms; actual ITI cannot be isolated exactly without a feedback-offset/ITI-onset timestamp. Onset stamps are browser monotonic callback times, not hardware-verified visual onset. Session JSON stores config, random seed, plan/image paths, time origin, test-mode flag, consent-demo acknowledgment and focus/visibility events. Checkpoints happen at block summaries instead of during trials.

Data remain in the browser or downloaded files only. Lucy's `write_data.php` remains unchanged and is **not called** by the prototype. Original repository data files were removed from the delivered copy. Do not recruit without approved consent, secure data storage, participant/payment integration and pilot testing. The delivery contains no participant data or remote upload integration.

## Tests

Run `node tests/design.test.js`. 500 seeded plans per ns (1,000 total, 10,000 experimental blocks) passed checks: exact counts, empirical segments, distinct within-session prefixes, ITI and action-distribution balance, unique images, reproducibility, key mappings and 122 eligible practice/main image files. No lag above 9 (ns5) or 11 (ns6) appeared across those plans. The join procedure is not a mathematical guarantee for every possible seed. All changed JavaScript files pass syntax checks. Browser timing and participant usability require local testing.
