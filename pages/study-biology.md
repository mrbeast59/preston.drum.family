---
layout: page
title: Biology
permalink: /studying/biology/
sitemap: false
---

[← All subjects](/studying/)

<nav class="BioUnits" aria-label="Biology units">
  <a href="#chapter-4-test-week">Unit 3 · Cellular Energy</a>
  <a href="#cell-division">Unit 4 · Cell Division</a>
</nav>

<style>
  .BioUnits {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1rem 0 1.75rem;
  }
  .BioUnits a {
    padding: 0.45rem 0.85rem;
    border: 1.5px solid rgba(127, 127, 127, 0.4);
    border-radius: 999px;
    color: inherit;
    font-size: 0.85rem;
    font-weight: 700;
    text-decoration: none;
  }
  .BioUnits a:hover {
    border-color: #2f855a;
  }
  .BioUnits a:focus-visible {
    outline: 3px solid #2f855a;
    outline-offset: 3px;
  }
</style>

## Chapter 4 test week

The week moves from aerobic respiration to anaerobic respiration, reviews
photosynthesis and cellular respiration, then finishes with the Chapter 4 test.
The Amoeba Sisters video is due Tuesday at the beginning of class, and the study
guide is due Thursday. The completed study guide — comparison table, diagram
labels, and quick answers — is in the [study guide answer key](#answer-key).

<style>
  .StudyWeek {
    margin: 1.25rem 0 2rem;
    overflow-x: auto;
  }
  .StudyWeek table {
    width: 100%;
    min-width: 38rem;
    border-collapse: collapse;
    font-size: 0.95rem;
    line-height: 1.5;
  }
  .StudyWeek caption {
    caption-side: top;
    padding-bottom: 0.6rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-align: left;
    opacity: 0.7;
  }
  .StudyWeek th,
  .StudyWeek td {
    padding: 0.7rem 0.8rem;
    border-bottom: 1px solid rgba(127, 127, 127, 0.35);
    text-align: left;
    vertical-align: top;
  }
  .StudyWeek thead th {
    border-bottom-width: 2px;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.75;
  }
  .StudyWeek tbody th {
    white-space: nowrap;
    font-weight: 700;
  }
  .StudyWeek ul {
    margin: 0;
    padding-left: 1.1rem;
  }
  .StudyWeek li + li {
    margin-top: 0.25rem;
  }
  .StudyWeek tbody tr:last-child th,
  .StudyWeek tbody tr:last-child td {
    border-bottom: 0;
  }

  .StudyCal {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    gap: 0.75rem;
    margin: 1.25rem 0 1.25rem;
    padding: 0;
    list-style: none;
  }
  .StudyCal-day {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.9rem 1rem 1rem;
    border: 1.5px solid rgba(127, 127, 127, 0.35);
    border-radius: 12px;
    background: rgba(127, 127, 127, 0.05);
  }
  .StudyCal-day--test {
    border-color: #2f855a;
    background: rgba(47, 133, 90, 0.08);
  }
  .StudyCal-date {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .StudyCal-date span {
    font-weight: 400;
    opacity: 0.75;
  }
  .StudyCal-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin: 0;
  }
  .StudyCal-tag {
    padding: 0.1rem 0.45rem;
    border-radius: 999px;
    background: rgba(127, 127, 127, 0.18);
    font-size: 0.72rem;
    font-weight: 700;
  }
  .StudyCal-day--test .StudyCal-tag {
    background: rgba(47, 133, 90, 0.22);
  }
  .StudyCal-tasks {
    margin: 0;
    padding-left: 1rem;
    font-size: 0.85rem;
    line-height: 1.45;
  }
  .StudyCal-tasks li + li {
    margin-top: 0.45rem;
  }
  .StudyCal-tasks a {
    color: inherit;
    text-decoration: underline;
    text-decoration-color: rgba(47, 133, 90, 0.5);
    text-underline-offset: 2px;
  }
  .StudyCal-tasks a:hover {
    text-decoration-thickness: 2px;
    text-decoration-color: #2f855a;
  }
  .StudyCal-tasks a:focus-visible {
    outline: 2px solid #2f855a;
    outline-offset: 2px;
    border-radius: 4px;
  }

  .StudyCompare table {
    min-width: 46rem;
    table-layout: fixed;
    font-size: 0.82rem;
    line-height: 1.4;
  }
  .StudyCompare th:first-child {
    width: 8rem;
    white-space: normal;
  }
  .StudyCompare th,
  .StudyCompare td {
    padding: 0.55rem 0.6rem;
  }

  .StudyKey {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 0.35rem 1.5rem;
    margin: 1rem 0 1.25rem;
    padding-left: 1.35rem;
  }
  .StudyKey li {
    break-inside: avoid;
  }
</style>

<div class="StudyWeek">
  <table>
    <caption>Energy — ATP, photosynthesis, and cellular respiration</caption>
    <thead>
      <tr>
        <th scope="col">Day</th>
        <th scope="col">Objective</th>
        <th scope="col">Classwork and homework</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Monday</th>
        <td>Discuss aerobic respiration</td>
        <td>
          <ul>
            <li>Notes on ATP, photosynthesis, and cellular respiration</li>
            <li>Notes on the Krebs cycle and the electron transport chain (ETC)</li>
            <li>Amoeba Sisters Cellular Respiration video — due Tuesday at the beginning of class</li>
          </ul>
        </td>
      </tr>
      <tr>
        <th scope="row">Tuesday</th>
        <td>Discuss the process of anaerobic cell respiration</td>
        <td>
          <ul>
            <li>Finish the POGIL</li>
            <li>Discussion and notes on anaerobic respiration</li>
            <li>Lab: anaerobic respiration (yeast cell fermentation)</li>
          </ul>
        </td>
      </tr>
      <tr>
        <th scope="row">Wednesday</th>
        <td>Review photosynthesis and cellular respiration</td>
        <td>
          <ul>
            <li>Make review drawings of cellular respiration and photosynthesis</li>
            <li>Group quiz on cellular respiration</li>
          </ul>
        </td>
      </tr>
      <tr>
        <th scope="row">Thursday</th>
        <td>Review for the Chapter 4 test on energy</td>
        <td>
          <ul>
            <li>Go over the answers to the Review Packet for Chapter 4</li>
            <li>Review for the test</li>
            <li>Complete the study guide</li>
          </ul>
        </td>
      </tr>
      <tr>
        <th scope="row">Friday</th>
        <td>Chapter 4 test</td>
        <td>Test day — no new material.</td>
      </tr>
    </tbody>
  </table>
</div>

## Study calendar

The same plan as a week you can follow one day at a time. Each task links to
the study notes below that cover it. Monday is the class day that started it;
studying runs Tuesday through Friday morning, about 2 hours 40 minutes in total.

<ol class="StudyCal" aria-label="Study calendar, November 9 to 13">
  <li class="StudyCal-day">
    <p class="StudyCal-date">Mon <span>Nov 9</span></p>
    <p class="StudyCal-meta"><span class="StudyCal-tag">In class</span></p>
    <ul class="StudyCal-tasks">
      <li><a href="#chapter-4-test-week"><strong>Class:</strong> notes on ATP, photosynthesis, and cellular respiration</a></li>
      <li><a href="#chapter-4-test-week"><strong>Class:</strong> Krebs cycle and ETC notes</a></li>
      <li><strong>Assigned:</strong> Amoeba Sisters video, due Tuesday</li>
    </ul>
  </li>
  <li class="StudyCal-day">
    <p class="StudyCal-date">Tue <span>Nov 10</span></p>
    <p class="StudyCal-meta"><span class="StudyCal-tag">45 min</span></p>
    <ul class="StudyCal-tasks">
      <li><a href="#atp"><strong>15 min — ATP:</strong> what it does, ATP vs. ADP + P, how it transfers energy, where the energy is stored <em>(ATP notes)</em></a></li>
      <li><a href="#photosynthesis"><strong>15 min — Photosynthesis big picture:</strong> autotroph vs. heterotroph, inputs and outputs, the equation, pigment names and colors <em>(notes, handout 4-3)</em></a></li>
      <li><a href="#labeling"><strong>15 min — Chloroplast:</strong> label it from memory, then drag the parts into place to check <em>(practice below)</em></a></li>
    </ul>
  </li>
  <li class="StudyCal-day">
    <p class="StudyCal-date">Wed <span>Nov 11</span></p>
    <p class="StudyCal-meta"><span class="StudyCal-tag">50 min</span></p>
    <ul class="StudyCal-tasks">
      <li><a href="#photosynthesis"><strong>20 min — Draw:</strong> photosynthesis and the chloroplast from memory, then fill gaps <em>(notes, drawings)</em></a></li>
      <li><a href="#photosynthesis"><strong>15 min — Compare:</strong> light reactions vs. Calvin cycle, said out loud <em>(handout 4-3)</em></a></li>
      <li><a href="#cellular-respiration"><strong>15 min — Cellular respiration big picture:</strong> inputs, outputs, formula, mitochondria structure <em>(notes)</em></a></li>
    </ul>
  </li>
  <li class="StudyCal-day">
    <p class="StudyCal-date">Thu <span>Nov 12</span></p>
    <p class="StudyCal-meta"><span class="StudyCal-tag">55 min</span></p>
    <ul class="StudyCal-tasks">
      <li><a href="#cellular-respiration"><strong>25 min — Respiration details:</strong> glucose to ATP, glycolysis, Krebs, ETC; redraw the mitochondria and ETC <em>(notes, drawings)</em></a></li>
      <li><a href="#anaerobic-respiration"><strong>15 min — Anaerobic:</strong> alcoholic vs. lactic acid fermentation, both use glycolysis; review the yeast lab</a></li>
      <li><a href="#vocabulary"><strong>15 min — Check:</strong> quiz mode until 16 of 17 twice, then a one-page summary <em>(quiz, paper)</em></a></li>
    </ul>
  </li>
  <li class="StudyCal-day StudyCal-day--test">
    <p class="StudyCal-date">Fri <span>Nov 13</span></p>
    <p class="StudyCal-meta"><span class="StudyCal-tag">Test day</span><span class="StudyCal-tag">10 min</span></p>
    <ul class="StudyCal-tasks">
      <li><a href="#vocabulary"><strong>Before class:</strong> one flashcard pass and read the summary sheet <em>(flashcards)</em></a></li>
      <li><a href="#chapter-4-test-week"><strong>Test:</strong> Unit 3 Cellular Energy</a></li>
    </ul>
  </li>
</ol>

Short on time? Do one 15-minute block: a flashcard pass, then one diagram from
memory, then check it in the [labeling practice](#labeling).

## Study guide for Friday, November 13

Unit 3: Cellular Energy. These notes cover every item on the test; the calendar
above links to the section for each day's work.

### ATP {#atp}

**What ATP does.** ATP (adenosine triphosphate) is the cell's energy currency.
Cells spend it on cellular work: chemical work (building molecules), transport
work (pumping substances across membranes), and mechanical work (muscle
contraction, cilia, moving cell parts).

**ATP vs. ADP + P.** ATP has three phosphate groups; ADP has two. Taking off the
last phosphate releases energy:

`ATP → ADP + P + energy`

Cellular respiration puts the phosphate back and stores energy again:

`ADP + P + energy → ATP`

**How ATP transfers energy.** The energy is in the phosphate bonds. When ATP is
used, the terminal phosphate is transferred to another molecule
(phosphorylation), giving that molecule the energy to react. The leftover ADP is
recycled.

**Where the energy is stored.** In the chemical bonds between the phosphate
groups — especially the bond holding the third phosphate — not in the adenine or
the ribose.

### Photosynthesis — the big picture {#photosynthesis}

**Autotroph vs. heterotroph.** Autotrophs make their own food using light
(plants, algae, some bacteria). Heterotrophs cannot; they get energy by eating
other organisms (animals, fungi).

**Inputs and outputs.** In: carbon dioxide, water, light energy. Out: glucose,
oxygen.

**The equation.**

`6CO2 + 6H2O + light energy → C6H12O6 + 6O2`

carbon dioxide + water + light → glucose + oxygen

**Plant pigments.** Pigments absorb some wavelengths and reflect others; the
reflected light is the color you see. They sit in the thylakoid membranes.

- Chlorophyll a — blue-green (the main pigment)
- Chlorophyll b — yellow-green
- Carotene — orange
- Xanthophyll — yellow

Chlorophyll reflects green light, which is why leaves look green.

**Chloroplast parts.** Outer membrane, inner membrane, stroma (the fluid around
the thylakoids), thylakoids (flattened discs), grana (stacks of thylakoids),
thylakoid membrane (where the light reactions happen), and the thylakoid lumen
(the space inside a thylakoid).

#### Light reactions

- Where: the thylakoid membranes.
- Needs: light and water.
- Water is split (photolysis) to replace the electrons chlorophyll loses, and
  oxygen is released as a byproduct.
- Light excites electrons in photosystem II; they travel the electron transport
  chain to photosystem I.
- Energy from the chain pumps H+ into the thylakoid lumen. H+ flows back through
  ATP synthase, making ATP.
- Photosystem I re-excites the electrons, which are passed to NADP+ to make
  NADPH.
- Products: ATP, NADPH, and O2. The ATP and NADPH go to the Calvin cycle.

#### Calvin cycle (light independent)

- Where: the stroma.
- Uses: CO2, ATP, and NADPH. It does not use light directly.
- CO2 is fixed by the enzyme RuBisCO and attached to a 5-carbon sugar (RuBP).
- ATP and NADPH reduce the fixed carbon to G3P; two G3P build one glucose.
- Products: glucose and other sugars; ADP and NADP+ return to the light
  reactions.

"Dark reactions" is another name for the Calvin cycle. They run whenever ATP and
NADPH are available, not only at night.

Review handout 4-3 and the chloroplast drawings from class.

### Cellular respiration — the big picture {#cellular-respiration}

**The equation.**

`C6H12O6 + 6O2 → 6CO2 + 6H2O + ATP`

glucose + oxygen → carbon dioxide + water + energy

**Inputs and outputs.** In: glucose, oxygen. Out: carbon dioxide, water, ATP.

**Mitochondria structure.** Outer membrane; inner membrane folded into cristae;
matrix (the fluid inside the inner membrane); intermembrane space (between the
two membranes). The Krebs cycle runs in the matrix, and the electron transport
chain and ATP synthase sit in the inner membrane.

**Glucose to ATP — the three phases.**

1. Glycolysis — in the cytoplasm. Glucose splits into 2 pyruvate, with a net
   gain of 2 ATP and 2 NADH.
2. Krebs cycle — in the matrix. Pyruvate is broken down to CO2 and makes ATP,
   NADH, and FADH2.
3. Electron transport chain — in the inner membrane. NADH and FADH2 power the
   chain; most of the ATP is made here, and oxygen becomes water.

Per glucose, respiration makes about 36–38 ATP in most textbooks. Some sources
use 32; use the number your teacher gives.

#### Glycolysis details

- Location: cytoplasm. No oxygen needed.
- 2 ATP are used to start; 4 ATP are made; net gain is 2 ATP.
- 2 NADH are produced.
- Glucose (6C) → 2 pyruvate (3C).
- Both aerobic respiration and fermentation begin with glycolysis.

#### Krebs cycle details

- Pyruvate enters the mitochondrion and is converted to acetyl-CoA, releasing
  CO2 and making NADH.
- Acetyl-CoA (2C) joins oxaloacetate (4C) to form citrate (6C).
- Each turn: 3 NADH, 1 FADH2, 1 ATP, and 2 CO2.
- Two turns per glucose, so the cycle plus the link reaction gives 6 NADH,
  2 FADH2, 2 ATP, and 4 CO2 per glucose.
- Location: the matrix.

#### Electron transport chain details

- Location: the inner mitochondrial membrane.
- NADH and FADH2 drop electrons at the start of the chain; the electrons move
  through protein complexes.
- Energy from the electrons pumps H+ into the intermembrane space.
- H+ flows back through ATP synthase, making ATP (chemiosmosis).
- Oxygen is the final electron acceptor; it combines with H+ to form water.
- Makes most of the ATP — about 32–34 per glucose.

### Anaerobic respiration {#anaerobic-respiration}

- Happens without oxygen. It starts with glycolysis, so it makes only the net
  2 ATP from glycolysis.
- Job: regenerate NAD+ so glycolysis can keep going.
- Alcoholic fermentation: pyruvate → acetaldehyde + CO2 → ethanol + NAD+. Yeast
  and some bacteria do this. The CO2 makes bread rise; the ethanol is the
  alcohol in drinks.
- Lactic acid fermentation: pyruvate → lactic acid + NAD+. Muscle cells during
  hard exercise do this, and bacteria used in yogurt and cheese.
- Both fermentation types use glycolysis; neither uses the Krebs cycle or the
  electron transport chain.
- Yeast lab: yeast plus sugar in warm water gives off CO2 bubbles (and ethanol),
  which is evidence of alcoholic fermentation.

## Study guide answer key {#answer-key}

The filled-in version of the Chapter 4 review guide. The notes above explain the
why; use this section to check a blank guide or review the table and labels
quickly. The detailed explanations are under [ATP](#atp),
[photosynthesis](#photosynthesis), [cellular respiration](#cellular-respiration),
and [anaerobic respiration](#anaerobic-respiration).

### Four energy processes compared {#process-comparison}

On a phone, swipe sideways inside the table to see both fermentation columns.

<div class="StudyWeek StudyCompare">
  <table>
    <caption>Filled-in comparison</caption>
    <thead>
      <tr>
        <th scope="col">Question</th>
        <th scope="col">Photosynthesis</th>
        <th scope="col">Aerobic cellular respiration</th>
        <th scope="col">Lactic acid fermentation</th>
        <th scope="col">Alcoholic fermentation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Reactants</th>
        <td>Carbon dioxide, water, light energy</td>
        <td>Glucose, oxygen</td>
        <td>Glucose (pyruvate)</td>
        <td>Glucose (pyruvate)</td>
      </tr>
      <tr>
        <th scope="row">Products</th>
        <td>Glucose, oxygen</td>
        <td>Carbon dioxide, water, ATP</td>
        <td>Lactic acid, ATP (2 net), NAD<sup>+</sup></td>
        <td>Ethanol, carbon dioxide, ATP (2 net), NAD<sup>+</sup></td>
      </tr>
      <tr>
        <th scope="row">Does this occur in humans?</th>
        <td>No — plants, algae, and some bacteria</td>
        <td>Yes</td>
        <td>Yes — muscle cells</td>
        <td>No — yeast and some bacteria</td>
      </tr>
      <tr>
        <th scope="row">Where in the cell?</th>
        <td>Chloroplast: thylakoid membranes (light reactions) and stroma (Calvin cycle)</td>
        <td>Cytoplasm (glycolysis), mitochondrial matrix (Krebs), inner membrane (ETC)</td>
        <td>Cytoplasm</td>
        <td>Cytoplasm</td>
      </tr>
      <tr>
        <th scope="row">Overall goal</th>
        <td>Capture light energy and store it as glucose</td>
        <td>Release energy from glucose and make ATP</td>
        <td>Regenerate NAD<sup>+</sup> so glycolysis can continue; make 2 ATP without oxygen</td>
        <td>Regenerate NAD<sup>+</sup> so glycolysis can continue; make 2 ATP, ethanol, and CO<sub>2</sub> without oxygen</td>
      </tr>
      <tr>
        <th scope="row">How is oxygen involved?</th>
        <td>Not used; produced when water is split</td>
        <td>Used; final electron acceptor in the ETC, forming water</td>
        <td>Not used (anaerobic)</td>
        <td>Not used (anaerobic)</td>
      </tr>
      <tr>
        <th scope="row">Impact on human life</th>
        <td>Produces oxygen and food; the base of food chains</td>
        <td>Main ATP supply for the body's cells</td>
        <td>Lets muscles keep working during hard exercise; makes yogurt, cheese, and sourdough</td>
        <td>Makes bread rise; used in beer and wine and in biofuels</td>
      </tr>
      <tr>
        <th scope="row">Carbon dioxide is a product</th>
        <td>No — CO<sub>2</sub> is a reactant</td>
        <td>Yes — released in the Krebs cycle</td>
        <td>No</td>
        <td>Yes</td>
      </tr>
      <tr>
        <th scope="row">How much ATP is produced?</th>
        <td>No net ATP — the light reactions make ATP, but the Calvin cycle uses it</td>
        <td>About 36–38 ATP per glucose (use your teacher's number)</td>
        <td>2 ATP net per glucose</td>
        <td>2 ATP net per glucose</td>
      </tr>
    </tbody>
  </table>
</div>

### Photosynthesis diagram {#photosynthesis-diagram}

The diagram links the two stages: the light reactions in the thylakoid
membranes and the Calvin cycle in the stroma.

<ol class="StudyKey">
  <li>Sunlight (light energy)</li>
  <li>Water (H<sub>2</sub>O)</li>
  <li>Light-dependent reactions</li>
  <li>Oxygen (O<sub>2</sub>)</li>
  <li>ATP</li>
  <li>NADPH</li>
  <li>ADP + P</li>
  <li>NADP<sup>+</sup></li>
  <li>Carbon dioxide (CO<sub>2</sub>)</li>
  <li>Calvin cycle (light-independent reactions)</li>
  <li>Glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>)</li>
</ol>

**Light-dependent reactions.** Inputs: light and water (plus ADP, P, and NADP+
recycled from the Calvin cycle). Outputs: ATP, NADPH, and oxygen.

**Calvin cycle.** Inputs: carbon dioxide, ATP, and NADPH. Outputs: glucose (via
G3P), ADP, P, and NADP+.

**Where.** Light reactions: thylakoid membranes. Calvin cycle: stroma.

### Chapter 4 review guide — quick answers {#review-guide-answers}

- **What molecules do all cells use for energy?** ATP.
- **ATP drawing.** Draw adenine and ribose, then a chain of three phosphate
  groups. Label adenine, ribose, and the three phosphates; the bond holding the
  third phosphate is the high-energy bond.
- **How does ATP → ADP provide energy?** Breaking off the terminal phosphate
  releases energy that the cell uses for work. The ADP and phosphate are
  recycled.
- **When is ADP + P → ATP?** During cellular respiration (and the light
  reactions of photosynthesis), energy is used to reattach the phosphate.
- **Energy diagram.** `ADP + P + energy → ATP` stores energy;
  `ATP → ADP + P + energy` releases it.
- **Autotroph.** Makes its own food from light or inorganic chemicals; example:
  a plant or alga. Important because autotrophs produce food and oxygen and
  form the base of food chains.
- **Heterotroph.** Cannot make its own food; example: an animal or fungus. It
  depends on autotrophs, directly or indirectly, for energy.
- **Chloroplast sketch.** Label the outer membrane, inner membrane, stroma,
  thylakoid, and granum; mark the thylakoid membranes as the light reactions and
  the stroma as the Calvin cycle.
- **Balanced equation.** `6CO2 + 6H2O + light energy → C6H12O6 + 6O2`.

## Label the diagrams {#labeling}

Test yourself the way the test asks: drag each word onto the right blank in the
chloroplast and the mitochondrion. On a phone, tap a word and then tap its
blank. Press **Check labels** on a filled diagram to see what is right.

{% include bio-labeling.html %}

## Unit 4: Cell division — mitosis and meiosis {#cell-division}

This unit covers the cell cycle, how prokaryotes and eukaryotes divide, and how
meiosis makes gametes. The phase tables are written for both kinds of question:
identify a stage from a picture, or identify it from a short description of what
is happening.

### The cell cycle {#cell-cycle}

Most of a eukaryotic cell's life is spent in **interphase**, not in division.
The cell cycle is interphase plus the **M phase** (mitosis and cytokinesis).

<div class="StudyWeek">
  <table>
    <caption>The eukaryotic cell cycle</caption>
    <thead>
      <tr><th scope="col">Stage</th><th scope="col">What happens</th><th scope="col">What to notice</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">G1</th><td>Cell grows, makes proteins and organelles, and carries out its normal job.</td><td>First growth phase after division.</td></tr>
      <tr><th scope="row">S</th><td>DNA is replicated; each chromosome now has two sister chromatids.</td><td>“S” stands for synthesis of DNA.</td></tr>
      <tr><th scope="row">G2</th><td>Cell grows more and checks the copied DNA before division.</td><td>Second growth phase.</td></tr>
      <tr><th scope="row">Interphase</th><td>G1, S, and G2 together. The nucleus is visible, but individual chromosomes are not condensed.</td><td>Chromatin, not X-shaped chromosomes.</td></tr>
      <tr><th scope="row">M phase</th><td>Mitosis (prophase, metaphase, anaphase, telophase) followed by cytokinesis.</td><td>Chromosomes become visible and separate.</td></tr>
      <tr><th scope="row">Cytokinesis</th><td>The cytoplasm divides, producing two daughter cells.</td><td>Cleavage furrow in animal cells; cell plate in plant cells.</td></tr>
    </tbody>
  </table>
</div>

**Do all cells divide?** No. Mature neurons, mature red blood cells (which have
lost their nucleus), and most skeletal muscle cells normally do not divide. Some
cells pause temporarily in **G0** and may divide later; others leave the cycle
permanently. Cells that divide do so to grow, repair tissue, or replace worn-out
cells.

### Chromosome vocabulary {#chromosome-vocabulary}

- **Chromosome** — a DNA molecule wrapped around proteins; it carries genes.
- **Chromatid** — one of the two copies (sister chromatids) of a replicated chromosome.
- **Chromatin** — the loose DNA-and-protein material in the nucleus during interphase.
- **Centromere** — the region where sister chromatids are joined and where spindle fibers attach.

A replicated chromosome has two sister chromatids joined at one centromere.
After anaphase, each chromatid becomes an individual chromosome in a daughter
cell.

### Mitosis {#mitosis}

Mitosis produces two genetically identical cells with the same chromosome number
as the parent cell, for growth and repair.

<div class="StudyWeek">
  <table>
    <caption>Mitosis phases</caption>
    <thead>
      <tr><th scope="col">Phase</th><th scope="col">Key events</th><th scope="col">Picture clue</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Prophase</th><td>Chromatin condenses into visible chromosomes; the nuclear envelope breaks down; the spindle forms.</td><td>Chromosomes appear as distinct X shapes; the nucleus is disappearing.</td></tr>
      <tr><th scope="row">Metaphase</th><td>Chromosomes line up along the middle of the cell; spindle fibers attach to centromeres.</td><td>Chromosomes are lined up at the cell's equator.</td></tr>
      <tr><th scope="row">Anaphase</th><td>Sister chromatids separate and move to opposite poles.</td><td>V-shaped chromatids are being pulled apart.</td></tr>
      <tr><th scope="row">Telophase</th><td>Chromosomes decondense; nuclear envelopes re-form; the spindle breaks down.</td><td>Two nuclei are forming at opposite ends.</td></tr>
    </tbody>
  </table>
</div>

**Cytokinesis** usually begins during telophase. Animal cells pinch inward at a
cleavage furrow; plant cells build a cell plate that becomes the new cell wall.

**Binary fission** is prokaryotic cell division, not mitosis. The circular DNA
replicates, the cell grows, and the cell pinches into two genetically identical
cells. It is how bacteria divide. Some organelles, such as mitochondria and
chloroplasts, also divide by binary fission.

### Meiosis {#meiosis}

Meiosis produces four genetically different haploid cells. In males, all four
become sperm; in females, one becomes an egg and the others are polar bodies. It
has two divisions, so the chromosome number is halved.

<div class="StudyWeek">
  <table>
    <caption>Meiosis phases</caption>
    <thead>
      <tr><th scope="col">Phase</th><th scope="col">Key events</th><th scope="col">Picture clue</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Prophase I</th><td>Homologous chromosomes pair (synapsis) and form tetrads; crossing over exchanges segments; the nuclear envelope breaks down.</td><td>Paired chromosomes, often touching or crossed over.</td></tr>
      <tr><th scope="row">Metaphase I</th><td>Homologous pairs line up at the equator; independent assortment occurs.</td><td>Pairs, not single chromosomes, line up.</td></tr>
      <tr><th scope="row">Anaphase I</th><td>Homologous chromosomes separate and move to opposite poles; sister chromatids stay together.</td><td>X-shaped chromosomes move apart.</td></tr>
      <tr><th scope="row">Telophase I</th><td>Two haploid cells form after cytokinesis; chromosomes may briefly uncoil.</td><td>Two cells, each with one chromosome from each pair.</td></tr>
      <tr><th scope="row">Prophase II</th><td>Chromosomes condense again; a new spindle forms in each haploid cell.</td><td>Two cells preparing for a second division.</td></tr>
      <tr><th scope="row">Metaphase II</th><td>Chromosomes line up individually at the equator in each cell.</td><td>Single chromosomes line up, not homologous pairs.</td></tr>
      <tr><th scope="row">Anaphase II</th><td>Sister chromatids separate and move to opposite poles.</td><td>Chromatids are pulled apart in both cells.</td></tr>
      <tr><th scope="row">Telophase II</th><td>Four haploid nuclei form; cytokinesis produces four haploid cells.</td><td>Four cells, each with half the original chromosome number.</td></tr>
    </tbody>
  </table>
</div>

### Meiosis vocabulary {#meiosis-vocabulary}

- **Somatic cell** — a body cell; diploid in humans.
- **Gamete** — a reproductive cell (sperm or egg); haploid.
- **Autosome** — a non-sex chromosome; humans have 22 pairs.
- **Sex chromosome** — an X or Y chromosome; determines biological sex.
- **Diploid** — having two sets of chromosomes (2n); human body cells have 46.
- **Haploid** — having one set of chromosomes (n); human gametes have 23.
- **Zygote** — the diploid cell formed when a sperm fertilizes an egg.
- **Homologous chromosomes** — a maternal and paternal pair with the same genes; they are similar, not identical.
- **Karyotype** — a picture of an organism's chromosomes arranged in homologous pairs by size.
- **Synapsis** — the pairing of homologous chromosomes during prophase I.
- **Crossing over** — the exchange of segments between homologous chromatids; it creates genetic variation.
- **Tetrad** — the four chromatids of a paired homologous chromosome pair.

### Mitosis vs. meiosis {#mitosis-vs-meiosis}

<div class="StudyWeek StudyCompare">
  <table>
    <caption>Compare the two divisions</caption>
    <thead>
      <tr><th scope="col">Feature</th><th scope="col">Mitosis</th><th scope="col">Meiosis</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Purpose</th><td>Growth, repair, and asexual reproduction</td><td>Producing gametes for sexual reproduction</td></tr>
      <tr><th scope="row">Divisions</th><td>One</td><td>Two</td></tr>
      <tr><th scope="row">Daughter cells</th><td>Two diploid cells</td><td>Four haploid cells</td></tr>
      <tr><th scope="row">Genetic result</th><td>Identical to the parent cell</td><td>Genetically different from the parent and from each other</td></tr>
      <tr><th scope="row">Homologous pairing</th><td>No</td><td>Yes, in prophase I</td></tr>
      <tr><th scope="row">Crossing over</th><td>No</td><td>Yes, in prophase I</td></tr>
      <tr><th scope="row">Where it happens</th><td>Body (somatic) cells</td><td>Germ cells that make gametes</td></tr>
    </tbody>
  </table>
</div>

### Male vs. female meiosis {#male-female-meiosis}

<div class="StudyWeek StudyCompare">
  <table>
    <caption>Gamete production</caption>
    <thead>
      <tr><th scope="col">Feature</th><th scope="col">Spermatogenesis (male)</th><th scope="col">Oogenesis (female)</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Starting cell</th><td>Diploid germ cell</td><td>Diploid germ cell</td></tr>
      <tr><th scope="row">Products</th><td>Four haploid sperm</td><td>One haploid egg and polar bodies</td></tr>
      <tr><th scope="row">Cytoplasm</th><td>Divided about equally</td><td>Unequal; most cytoplasm goes to the egg</td></tr>
      <tr><th scope="row">Timing</th><td>Begins at puberty and continues</td><td>Begins before birth; primary oocytes pause in prophase I</td></tr>
      <tr><th scope="row">Second division</th><td>Completed without fertilization</td><td>Secondary oocyte pauses in metaphase II until fertilization</td></tr>
    </tbody>
  </table>
</div>

### Picture and description clues {#cell-division-clues}

- **Interphase:** nucleus visible, chromatin loose, no separate X-shaped chromosomes.
- **Prophase:** chromosomes condense; nuclear envelope breaks down.
- **Metaphase:** chromosomes or pairs lined up at the equator.
- **Anaphase:** chromatids or homologous chromosomes moving apart.
- **Telophase:** two nuclei re-forming; cytokinesis may be visible.
- **Meiosis I vs. II:** homologous pairs separate in I; sister chromatids separate in II.
- **Meiosis vs. mitosis:** meiosis produces four cells and halves the chromosome number.

## Biology vocabulary {#vocabulary}

Choose a unit, then flip cards or switch to Quiz. The deck remembers which terms
you mark as known on this device. Unit 3 has 17 energy cards; Unit 4 has the cell
division and meiosis terms from the new unit.

{% include bio-flashcards.html %}
