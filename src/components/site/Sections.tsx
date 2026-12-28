import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import {
  IconStroma,
  IconMycelium,
  IconMolecule,
  IconFlask,
  IconLeafShield,
  IconSpore,
  IconWave,
  IconMountain,
  BrandLeaves,
} from "./icons";
import anatomy from "@/assets/anatomy-plate.jpg";
import lab from "@/assets/cultivation-room.jpg";
import logo from "@/assets/radhvan-new-logo.png";

function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading className="mt-5 font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.05] text-bark">
        {title}
      </Heading>
      {intro && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">{intro}</p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- What is */

export function WhatIsCordyceps({ headingAs }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="what" className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-24">
        <Reveal>
          <SectionHead
            as={headingAs}
            eyebrow="Chapter one"
            title={
              <>
                What Is Cordyceps?{" "}
                <span className="block italic text-ember">Cordyceps Militaris Explained</span>
              </>
            }
            intro="Cordyceps is a genus of ascomycete fungi that grows on insect hosts in the wild. The species used in modern nutrition, Cordyceps militaris, produces a bright orange fruiting body and is now grown entirely on sterile plant-based substrate."
          />
          <ul className="mt-10 space-y-6">
            {[
              [
                IconSpore,
                "Spore",
                "A microscopic ascospore lands and germinates — the entire organism starts here.",
              ],
              [
                IconMycelium,
                "Mycelium",
                "Thread-like hyphae colonise the substrate, forming a dense white network.",
              ],
              [
                IconStroma,
                "Stroma",
                "Under light and cool air the fungus raises orange clubs — the harvested part.",
              ],
            ].map(([Icon, title, body], i) => {
              const C = Icon as typeof IconSpore;
              return (
                <Reveal as="li" key={title as string} delay={i * 90}>
                  <div className="flex gap-5">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-ember">
                      <C className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-bark">
                        {title as string}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {body as string}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <figure className="grain overflow-hidden rounded-sm border border-border bg-card">
            <img
              src={anatomy}
              alt="Naturalist plate showing Cordyceps militaris anatomy, cross-section and mycelial network"
              width={1200}
              height={1200}
              loading="lazy"
              className="w-full"
            />
            <figcaption className="border-t border-border px-6 py-4 text-xs tracking-wide text-muted-foreground">
              Plate I — Morphology of <em>C. militaris</em>: stroma, ascus detail,
              ascospores, mycelial mat. Original illustration for Radhvan Origins.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Why unique */

export function WhyUnique() {
  const items = [
    [
      IconMountain,
      "Born of extremes",
      "Wild relatives survive thin air and freezing soil above 3,000 m — conditions that shaped an unusual metabolism.",
    ],
    [
      IconMolecule,
      "A nucleoside signature",
      "It produces cordycepin, a rare 3′-deoxyadenosine that closely mirrors the body's own adenosine.",
    ],
    [
      IconWave,
      "Two organisms in one",
      "Insect-derived and plant-grown forms differ chemically, which is why cultivation method matters more than name.",
    ],
    [
      IconLeafShield,
      "Cultivable, not plundered",
      "Unlike wild Ophiocordyceps, C. militaris fruits in a lab — no ecosystem is stripped to supply it.",
    ],
  ];

  return (
    <section id="unique" className="border-y border-border bg-[#241708] py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-[color:var(--ember)]">Chapter two</p>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.05] text-parchment">
            Why it stands apart from
            <span className="italic text-ember"> every other fungus</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-parchment/10 sm:grid-cols-2">
          {items.map(([Icon, title, body], i) => {
            const C = Icon as typeof IconMountain;
            return (
              <Reveal key={title as string} delay={i * 80}>
                <article className="group h-full bg-[#241708] p-8 transition-colors duration-500 hover:bg-[#2d1d0b] lg:p-11">
                  <C className="h-9 w-9 text-ember transition-transform duration-500 group-hover:-translate-y-1" />
                  <h3 className="mt-7 font-display text-xl text-parchment">
                    {title as string}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-parchment/60">
                    {body as string}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Compounds */

const COMPOUNDS = [
  {
    key: "cordycepin",
    name: "Cordycepin",
    formula: "C₁₀H₁₃N₅O₃",
    tag: "Nucleoside",
    body: "3′-deoxyadenosine, the molecule most associated with the genus. Structurally near-identical to adenosine, which is why it is the primary marker used to grade material.",
    marker: "Typical assay target: 0.3–1.2% by dry weight",
  },
  {
    key: "adenosine",
    name: "Adenosine",
    formula: "C₁₀H₁₃N₅O₄",
    tag: "Nucleoside",
    body: "A native signalling nucleoside also present in the fruiting body. Often measured alongside cordycepin as a paired quality index.",
    marker: "Reported in most authenticated C. militaris lots",
  },
  {
    key: "polysaccharides",
    name: "β-glucans",
    formula: "Polysaccharide",
    tag: "Structural",
    body: "Branched glucose polymers forming the cell wall. The fraction most studied for immune interaction across all medicinal fungi.",
    marker: "Extraction method strongly changes yield",
  },
  {
    key: "cordycepic",
    name: "Cordycepic acid",
    formula: "C₆H₁₄O₆",
    tag: "Sugar alcohol",
    body: "Chemically D-mannitol. Contributes to the hygroscopic character of extracts and is a simple authenticity check.",
    marker: "Common in traditional water decoctions",
  },
  {
    key: "ergosterol",
    name: "Ergosterol",
    formula: "C₂₈H₄₄O",
    tag: "Sterol",
    body: "The fungal analogue of cholesterol and a precursor to vitamin D₂ under UV exposure. A reliable fungal-biomass indicator.",
    marker: "Used to verify true fruiting body content",
  },
];

export function Compounds({ headingAs }: { headingAs?: "h1" | "h2" }) {
  const [active, setActive] = useState(COMPOUNDS[0].key);
  const current = COMPOUNDS.find((c) => c.key === active)!;

  return (
    <section id="compounds" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <Reveal>
        <SectionHead
          as={headingAs}
          eyebrow="Chapter three"
          title={
            headingAs === "h1" ? (
              <>
                Cordyceps Research{" "}
                <span className="italic text-ember">&amp; Knowledge</span>
              </>
            ) : (
              <>
                The compounds
                <span className="italic text-ember"> worth naming</span>
              </>
            )
          }
          intro="Select a compound to read its role. These are the constituents laboratories actually measure — not marketing language."
        />
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <ul className="flex flex-col">
            {COMPOUNDS.map((c) => {
              const on = c.key === active;
              return (
                <li key={c.key}>
                  <button
                    onClick={() => setActive(c.key)}
                    className={`group flex w-full items-baseline justify-between gap-4 border-b border-border py-5 text-left transition-colors ${
                      on ? "text-ember" : "text-bark hover:text-ember"
                    }`}
                  >
                    <span className="font-display text-xl lg:text-2xl">{c.name}</span>
                    <span
                      className={`text-[0.65rem] tracking-[0.18em] uppercase transition-opacity ${
                        on ? "opacity-100" : "opacity-45 group-hover:opacity-80"
                      }`}
                    >
                      {c.tag}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div key={current.key} className="grain h-full rounded-sm border border-border bg-card p-8 lg:p-12">
            <IconMolecule className="h-10 w-10 text-ember" />
            <p className="mt-8 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {current.formula}
            </p>
            <h3 className="mt-2 font-display text-3xl text-bark">{current.name}</h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {current.body}
            </p>
            <p className="mt-8 border-t border-border pt-5 text-xs tracking-wide text-forest">
              {current.marker}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Evidence */

const EVIDENCE = [
  {
    area: "Exercise & oxygen use",
    strength: 3,
    body: "Small human trials have examined effects on VO₂ max and time-to-exhaustion, mostly in older or untrained adults, with modest and inconsistent results.",
  },
  {
    area: "Fatigue & perceived energy",
    strength: 3,
    body: "Reported in several short-duration randomised studies; subjective endpoints make effect sizes difficult to interpret.",
  },
  {
    area: "Immune signalling",
    strength: 2,
    body: "Largely cell-culture and animal work on β-glucan pathways. Human confirmation remains limited.",
  },
  {
    area: "Antioxidant activity",
    strength: 2,
    body: "Consistent in vitro capacity; translation to clinical outcomes is not established.",
  },
  {
    area: "Metabolic markers",
    strength: 1,
    body: "Preliminary preclinical signals only. Treat any claim in this area with scepticism.",
  },
];

export function Evidence() {
  return (
    <section id="evidence" className="border-y border-border bg-secondary/50 py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            eyebrow="Chapter four"
            title={
              <>
                What the evidence
                <span className="italic text-ember"> supports — and doesn't</span>
              </>
            }
            intro="We grade each research area by the weight of published human evidence. Filled marks indicate stronger study quality and replication, not proven benefit."
          />
        </Reveal>

        <div className="mt-14 overflow-hidden rounded-sm border border-border bg-card">
          {EVIDENCE.map((row, i) => (
            <Reveal key={row.area} delay={i * 70}>
              <div className="grid gap-4 border-b border-border p-7 last:border-0 md:grid-cols-[1fr_auto_1.4fr] md:items-center md:gap-10 lg:px-10">
                <h3 className="font-display text-xl text-bark">{row.area}</h3>
                <div
                  className="flex gap-1.5"
                  aria-label={`Evidence strength ${row.strength} of 5`}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 w-7 rounded-full ${
                        n <= row.strength ? "bg-ember" : "bg-border"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {row.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 max-w-3xl border-l-2 border-ember pl-5 text-xs leading-relaxed text-muted-foreground">
            <strong className="text-bark">Scientific disclaimer.</strong> This page is
            educational. Nothing here is medical advice, and Cordyceps is not intended
            to diagnose, treat, cure or prevent any disease. Research is ongoing and
            many findings are preliminary. Consult a qualified healthcare professional
            before using any supplement, particularly if pregnant, nursing, taking
            medication or managing a health condition.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */

const STEPS = [
  ["01", "Strain selection", "Verified C. militaris cultures are maintained on slants and screened for vigour and cordycepin expression."],
  ["02", "Sterile substrate", "A plant-based nutrient medium is autoclaved, cooled and inoculated inside laminar flow."],
  ["03", "Colonisation", "Mycelium runs in darkness at controlled humidity until the substrate is fully white."],
  ["04", "Fruiting", "Light, cool air and gas exchange trigger the orange stroma over several weeks."],
  ["05", "Drying & milling", "Low-temperature drying preserves heat-sensitive constituents before uniform milling."],
  ["06", "Testing", "We do not currently test each lot in a laboratory. HPLC is the standard method for measuring cordycepin and adenosine."],
];

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-20">
        <Reveal>
          <figure className="grain overflow-hidden rounded-sm border border-border">
            <img
              src={lab}
              alt="Radhvan Origins cultivation room: racks of Cordyceps militaris jars under controlled light"
              width={1920}
              height={1440}
              loading="lazy"
              className="w-full"
            />
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <SectionHead
              eyebrow="Chapter five"
              title={
                <>
                  From spore to
                  <span className="italic text-ember"> verified powder</span>
                </>
              }
              intro="Six controlled stages. Nothing wild-harvested, nothing rushed."
            />
          </Reveal>
          <ol className="mt-10">
            {STEPS.map(([n, title, body], i) => (
              <Reveal as="li" key={n} delay={i * 60}>
                <div className="flex gap-6 border-b border-border py-5 last:border-0">
                  <span className="font-mono text-xs text-ember">{n}</span>
                  <div>
                    <h3 className="font-display text-lg text-bark">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Research */

const RESEARCH = [
  {
    label: "Chemistry",
    title: "Cordycepin biosynthesis is genetically clustered",
    body: "Work on the C. militaris genome identified the gene cluster responsible for cordycepin, explaining why strain choice changes output far more than growing time.",
  },
  {
    label: "Cultivation",
    title: "Light and gas exchange drive fruiting",
    body: "Controlled-environment studies consistently show photoperiod and CO₂ level as the dominant levers for stroma formation and pigment intensity.",
  },
  {
    label: "Analysis",
    title: "HPLC remains the reference method",
    body: "Reverse-phase HPLC for cordycepin and adenosine is the accepted way to separate authentic fruiting body from mycelium-on-grain material.",
  },
  {
    label: "Open questions",
    title: "Human dosing is still unresolved",
    body: "Published trials vary widely in dose, extract type and duration, which is the main reason conclusions across studies conflict.",
  },
];

export function Research() {
  return (
    <section id="research" className="border-y border-border bg-[#2E3B11] py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-parchment/60">Chapter six</p>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.05] text-parchment">
            Research
            <span className="italic text-ember"> highlights</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-parchment/65">
            Summaries of directions in the published literature, written in plain
            language. Nothing below should be read as a health claim.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {RESEARCH.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <article className="h-full rounded-sm border border-parchment/15 p-8 transition-colors duration-500 hover:border-ember/60 lg:p-10">
                <p className="eyebrow text-parchment/50">{r.label}</p>
                <h3 className="mt-4 font-display text-xl leading-snug text-parchment">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-parchment/60">{r.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <Reveal>
          <img
            src={logo}
            alt="Radhvan Origins logo"
            width={1353}
            height={408}
            loading="lazy"
            className="h-16 w-auto object-contain sm:h-20 lg:h-24"
          />
          <SectionHead
            eyebrow="Chapter seven"
            title={
              <>
                About
                <span className="italic text-ember"> Radhvan Origins</span>
              </>
            }
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Radhvan Origins is a cultivation and education studio built around one
            organism at a time. We begin with Cordyceps militaris because it sits
            exactly where our interest lives — old traditional use, real modern
            chemistry, and a great deal of noise in between.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Our commitment is unglamorous: grow it properly, measure it honestly, and
            explain it without exaggeration. <em>Welcome. Together.</em>
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="space-y-px overflow-hidden rounded-sm bg-border">
            {[
              [IconFlask, "Measured, not claimed", "Every statement we publish is tied to a method or a paper — or it is marked as unknown."],
              [IconLeafShield, "Cultivated, not extracted from the wild", "Lab fruiting keeps alpine ecosystems out of the supply chain."],
              [IconMycelium, "One organism, studied deeply", "We would rather understand a single species fully than list twenty."],
            ].map(([Icon, title, body]) => {
              const C = Icon as typeof IconFlask;
              return (
                <div key={title as string} className="bg-card p-8">
                  <C className="h-7 w-7 text-ember" />
                  <h3 className="mt-5 font-display text-lg text-bark">
                    {title as string}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {body as string}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Why Radhvan */

export function WhyRadhvan({ headingAs }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="why-radhvan" className="border-y border-border bg-secondary/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            as={headingAs}
            eyebrow="Chapter eight"
            title={
              <>
                Why Radhvan Origins:{" "}
                <span className="italic text-ember">Our Approach to Cordyceps</span>
              </>
            }
            intro="From your first question to your first harvest — we help you understand the journey."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>Starting something new usually begins with a simple question.</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {["How does it really work?", "What do I need to learn?", "Is this right for me?"].map((q) => (
                  <p
                    key={q}
                    className="flex-1 min-w-[140px] flex items-center justify-center rounded-sm border border-border bg-card px-4 py-3 text-center font-display text-sm font-medium text-bark shadow-xs"
                  >
                    "{q}"
                  </p>
                ))}
              </div>
              <p>
                That is where we believe Radhvan can make a difference.
              </p>
              <p>
                At Radhvan Origins, we are building a place where people can{" "}
                <strong className="text-bark">learn, ask questions, understand the process, and make informed decisions</strong>{" "}
                about Cordyceps cultivation.
              </p>
              <p>
                We don't believe in making the journey sound easier than it really is. We believe in understanding it properly — one step at a time.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-px overflow-hidden rounded-sm bg-border">
              {[
                [
                  "Learn Before You Invest",
                  "Cordyceps cultivation involves knowledge, controlled conditions, patience and attention to detail. Before investing in a lab, equipment or production setup, we believe it is important to understand what you are getting into. Our aim is to help you learn the basics, understand the requirements and explore the possibilities before you take that step.",
                ],
                [
                  "Knowledge That Goes Beyond Theory",
                  "Reading about Cordyceps is one thing. Understanding how the process works is another. We focus on practical knowledge, research-based information and real cultivation insights — from the basics of cultivation and environmental control to harvesting and post-harvest practices.",
                ],
                [
                  "Honest About the Opportunity — And the Challenges",
                  "Cordyceps is an exciting field, but it is not a shortcut to success. There are things to learn, mistakes to avoid and challenges to understand. We would rather tell you what we know, acknowledge what we don't, and let you make your own decision.",
                ],
              ].map(([title, body]) => (
                <div key={title} className="bg-card p-8">
                  <h3 className="font-display text-lg text-bark">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [
              "A Place to Ask, Learn & Explore",
              "You may be completely new to Cordyceps. You may already be researching cultivation. Or you may be thinking about setting up your own unit. Wherever you are in that journey, Radhvan Origins is being built as a place where you can find information, explore learning opportunities and take your next step with greater clarity.",
            ],
            [
              "We Are Learning Too",
              "We don't want to present ourselves as having all the answers. We are learning, researching, experimenting and growing along the way. And we believe there is something valuable about building a community where questions are welcome, knowledge is shared and learning never stops.",
            ],
            [
              "Our Belief",
              "We don't just want to grow Cordyceps. We want to grow knowledge, confidence and possibilities. Because every journey starts with a question. And sometimes that question is simply: 'Can I do this?' We want to help you understand the answer.",
            ],
          ].map(([title, body], i) => (
            <Reveal key={title} delay={i * 70}>
              <article className="grain flex h-full flex-col rounded-sm border border-border bg-card p-7">
                <BrandLeaves className="h-8 w-12" />
                <h3 className="mt-6 font-display text-xl text-bark">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-16 rounded-sm border border-border bg-card p-10 text-center lg:p-16">
            <h3 className="font-display text-2xl text-bark lg:text-3xl">
              From your first question to your first harvest —
              <span className="italic text-ember"> we want to help you understand the journey.</span>
            </h3>
            <p className="mt-4 text-sm font-bold tracking-[0.15em] text-muted-foreground uppercase">
              Radhvan Origins
            </p>
            <p className="mt-2 text-sm tracking-wide text-ember">
              Learn. Understand. Cultivate. Grow.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


const PRODUCTS = [
  ["Whole fruiting body", "Dried orange stroma, intact and gradeable by eye.", "In cultivation"],
  ["Fine milled powder", "Low-temperature dried and uniformly milled.", "In cultivation"],
  ["Dual-extract concentrate", "Water and ethanol fractions recombined.", "In development"],
  ["Daily capsule", "Single-ingredient, marker-verified dosing.", "In development"],
];

export function FutureRange() {
  return (
    <section className="border-y border-border bg-secondary/50 py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            eyebrow="Chapter nine"
            title={
              <>
                The range

                <span className="italic text-ember"> we are building</span>
              </>
            }
            intro="Nothing is on sale yet. This is what is growing and what follows it."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map(([name, body, status], i) => (
            <Reveal key={name} delay={i * 70}>
              <article className="grain flex h-full flex-col rounded-sm border border-border bg-card p-7 transition-transform duration-500 hover:-translate-y-1">
                <BrandLeaves className="h-8 w-12" />
                <h3 className="mt-6 font-display text-xl text-bark">{name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
                <span className="mt-6 inline-flex w-fit rounded-full border border-forest/30 px-3 py-1 text-[0.62rem] font-bold tracking-[0.16em] text-forest uppercase">
                  {status}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- FAQ */

const FAQS = [
  [
    "Is Cordyceps militaris the same as the wild caterpillar fungus?",
    "No. The wild Himalayan species is Ophiocordyceps sinensis. C. militaris is a related species that can be grown on plant substrate and produces a true fruiting body, which is why it is used in modern products.",
  ],
  [
    "Does it really grow on insects?",
    "In nature, yes — Cordyceps species parasitise insect larvae. Cultivated C. militaris for nutritional use is grown on sterile plant-based media, with no insect material involved.",
  ],
  [
    "What does 'fruiting body' mean and why does it matter?",
    "The fruiting body is the visible orange structure, distinct from the mycelium that grows underneath. Products made from mycelium grown on grain have a different composition, so the distinction changes what you are actually buying.",
  ],
  [
    "Is cordycepin content a reliable quality signal?",
    "It is the most useful single marker, but not the whole picture. Reputable material reports cordycepin alongside adenosine, moisture and contaminant testing from an accredited laboratory.",
  ],
  [
    "Are there people who should avoid it?",
    "Anyone pregnant or nursing, on immunosuppressants or anticoagulants, or preparing for surgery should speak with a clinician first. Fungal allergies are also a consideration.",
  ],
  [
    "When will Radhvan Origins products be available?",
    "We are still in the cultivation and verification phase. Joining the list is the only way to be notified when the first batch is released.",
  ],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-24 lg:py-36">
      <Reveal>
        <SectionHead
            eyebrow="Chapter ten"
          title={
            <>
              Questions,
              <span className="italic text-ember"> answered straight</span>
            </>
          }
          align="center"
        />
      </Reveal>

      <div className="mt-14">
        {FAQS.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <Reveal key={q} delay={i * 50}>
              <div className="border-b border-border">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                >
                  <h3
                    className={`font-display text-lg transition-colors lg:text-xl ${
                      isOpen ? "text-ember" : "text-bark"
                    }`}
                  >
                    {q}
                  </h3>
                  <span
                    className={`mt-1 shrink-0 text-ember transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <path
                        d="M8 2v12M2 8h12"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 text-sm leading-relaxed text-muted-foreground">
                      {a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Newsletter/Foot */

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section id="newsletter" className="border-t border-border bg-[#241708] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <BrandLeaves className="mx-auto h-9 w-14" />
          <h2 className="mt-8 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.05] text-parchment">
            Field notes from
            <span className="italic text-ember"> the growing room</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-parchment/60">
            One considered letter a month: cultivation progress, new research we found
            credible, and first access when the range opens.
          </p>

          {done ? (
            <p className="mt-10 font-display text-xl text-ember">
              You're on the list. Thank you.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) {
                  const { pushEvent } = import.meta.glob('../lib/datalayer.ts', { eager: true })['../lib/datalayer.ts'] as any;
                  if (pushEvent) {
                    pushEvent("form_submit", { form_name: "newsletter" });
                  }
                  setDone(true);
                }
              }}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
                className="flex-1 rounded-full border border-parchment/20 bg-transparent px-6 py-3.5 text-sm text-parchment placeholder:text-parchment/35 focus:border-ember focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-ember px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase transition-transform duration-300 hover:-translate-y-0.5"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-5 text-[0.68rem] tracking-wide text-parchment/35">
            No selling of data. Unsubscribe in one click.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactCTA({ headingAs }: { headingAs?: "h1" | "h2" }) {
  const whatsappUrl = useWhatsAppUrl();
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      <Reveal>
        <div className="rounded-sm border border-border bg-card p-10 text-center lg:p-20">
          <SectionHead
            as={headingAs}
            align="center"
            eyebrow="Connect with us"
            title={
              headingAs === "h1" ? (
                <>
                  Contact{" "}
                  <span className="italic text-ember">Radhvan Origins</span>
                </>
              ) : (
                <>
                  Learn more or{" "}
                  <span className="italic text-ember">start your training</span>
                </>
              )
            }
          />
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
            Whether you are looking for deep technical research on Cordyceps or interested in our professional cultivation training, we are here to share our expertise.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
            <a
              href="mailto:info@radhvanorigins.com"
              className="group flex items-center gap-3 text-sm font-bold tracking-[0.15em] text-bark uppercase transition-colors hover:text-ember"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ember">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              info@radhvanorigins.com
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-sm font-bold tracking-[0.15em] text-bark uppercase transition-colors hover:text-ember"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ember">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
                <path d="M14 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
                <path d="M9.5 13c.5 1.5 2 2.5 4 2.5s3.5-1 4-2.5" />
              </svg>
              WhatsApp Connect
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const whatsappUrl = useWhatsAppUrl();
  return (
    <footer className="bg-[#1b1005] pt-16 pb-8 lg:pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="inline-block rounded-2xl bg-parchment px-5 py-4 shadow-sm">
            <img
              src={logo}
              alt="Radhvan — Rooted in values, Growing with Vision"
              className="h-14 w-auto object-contain"
            />
          </div>
        </div>

        <div>
          <p className="text-[0.68rem] font-bold tracking-[0.18em] text-parchment/40 uppercase">
            Explore
          </p>
          <ul className="mt-5 space-y-3 text-sm text-parchment/60">
            <li><Link to="/" className="transition-colors hover:text-ember">Home</Link></li>
            <li><Link to="/cordyceps-study" className="transition-colors hover:text-ember">Cordyceps Study</Link></li>
            <li><Link to="/cultivation-training" className="transition-colors hover:text-ember">Cordyceps Training in India</Link></li>
            <li><Link to="/research-knowledge" className="transition-colors hover:text-ember">Research &amp; Knowledge</Link></li>
            <li><Link to="/why-radhvan" className="transition-colors hover:text-ember">Why Radhvan</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] font-bold tracking-[0.18em] text-parchment/40 uppercase">
            Guides
          </p>
          <ul className="mt-5 space-y-3 text-sm text-parchment/60">
            <li><Link to="/cordyceps-vs-sinensis" className="transition-colors hover:text-ember">Militaris vs Sinensis</Link></li>
            <li><Link to="/cordyceps-health-benefits" className="transition-colors hover:text-ember">Health Benefits</Link></li>
            <li><Link to="/cordycepin" className="transition-colors hover:text-ember">Cordycepin</Link></li>
            <li><Link to="/cordyceps-faq" className="transition-colors hover:text-ember">FAQ</Link></li>
            <li><Link to="/blog" className="transition-colors hover:text-ember">Blog</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] font-bold tracking-[0.18em] text-parchment/40 uppercase">
            Get in touch
          </p>
          <ul className="mt-5 space-y-3 text-sm text-parchment/60">
            <li>
              <a href="mailto:info@radhvanorigins.com" className="transition-colors hover:text-ember">
                info@radhvanorigins.com
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ember"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-ember">
                Contact page
              </Link>
            </li>
            <li className="text-parchment/40 text-xs">
              Jaipur, Rajasthan, India
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center gap-4 border-t border-parchment/10 pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <span className="font-display text-sm text-parchment/60">
          Radhvan Origins — Welcome. Together.
        </span>
        <p className="max-w-md text-[0.68rem] leading-relaxed text-parchment/35">
          Educational content only. Not medical advice. © {new Date().getFullYear()}{" "}
          Radhvan Origins.{" "}
          <Link to="/privacy-policy" className="underline underline-offset-2 transition-colors hover:text-ember">
            Privacy Policy
          </Link>
        </p>
      </div>
      </div>
    </footer>
  );
}
