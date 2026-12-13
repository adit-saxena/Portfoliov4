"use client";
import React, { useEffect, useRef, useState } from 'react';
import { CaseStudy, Section, Figure, Statement, Stats, styles } from '../components/caseStudy/CaseStudy';
import p from './paywall.module.css';

const IMG = '/stage-paywall';

const SECTIONS = [
  { id: 'context', num: '01', label: 'Context' },
  { id: 'signal', num: '02', label: 'The signal' },
  { id: 'journey', num: '03', label: 'Existing journey' },
  { id: 'part-1', num: '04', label: 'Part 1 · ₹199 on checkout' },
  { id: 'users', num: '05', label: 'User interviews' },
  { id: 'model', num: '06', label: 'Behaviour model' },
  { id: 'variants', num: '07', label: 'Part 2 · Paywall' },
  { id: 'testing', num: '08', label: 'Paywall results' },
  { id: 'checkout', num: '09', label: 'Part 3 · Checkout' },
  { id: 'results', num: '10', label: 'Final results' },
];

const FACTS = [
  { key: 'Role', val: 'Product designer' },
  { key: 'Surface', val: 'Trial paywall & checkout' },
  { key: 'Audience', val: 'Haryanvi, Rajasthani & Bhojpuri viewers arriving from ads' },
  { key: 'Method', val: 'User calls · Fogg model · A/B tests' },
];

const METRICS = [
  { value: '+21%', label: 'Paywall conversion on the winning variant', accent: true },
  { value: '−58%', label: 'Refund requests per 1,000 trials, after the test' },
  { value: '9', label: 'Paywall screens across 7 formulas' },
  { value: '13', label: 'Elements, in 6 groups' },
];

function Phone({ src, alt, caption }) {
  return <Figure className={p.phone} src={src} alt={alt} caption={caption} />;
}

/* A screen that may not be in /public yet — holds its place with a labelled
   box instead of a broken image until the file lands. */
function PendingPhone({ src, alt, caption }) {
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onerror = () => setMissing(true);
    img.src = src;
  }, [src]);

  if (!missing) return <Phone src={src} alt={alt} caption={caption} />;
  return (
    <figure className={p.phone}>
      <div className={p.slot}>Screenshot to add<code>{src}</code></div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}

/* The fix in three parts: one direct launch for context, then two
   experiment phases. */
const PARTS = [
  { part: 'Part 1', surface: 'Checkout', how: 'Direct launch, no A/B', what: '₹199 shown plainly on checkout', tag: 'Rolled back' },
  { part: 'Part 2', surface: 'Paywall', how: 'Phase 1 · 7 variants vs control', what: 'Say ₹199 clearly, and show what it buys', tag: 'V7 shipped · +21%', win: true },
  { part: 'Part 3', surface: 'Checkout', how: 'Phase 2 · 6 variants', what: 'Win back the checkouts transparency costs', tag: 'Followed Part 2' },
];

/* ── Hero: where it started, where it landed ── */
function Hero() {
  return (
    <div className={p.hero}>
      <Phone
        src={`${IMG}/stable-paywall.webp`}
        alt="The last stable paywall, before the experiments"
        caption={<>
          <span className={p.heroLabel}>Before</span>
          <span className={p.heroNote}>Last stable paywall</span>
        </>}
      />
      <div className={p.heroShift}>
        <span className={p.heroArrow} aria-hidden="true">→</span>
        <span className={p.heroValue}>+21%</span>
        <span className={p.heroNote}>paywall conversion</span>
      </div>
      <Phone
        src={`${IMG}/pw-v7.webp`}
        alt="Winning paywall variant V7"
        caption={<>
          <span className={`${p.heroLabel} ${p.heroLabelWin}`}>After · V7</span>
          <span className={p.heroNote}>The winner, every element on</span>
        </>}
      />
    </div>
  );
}

const JOURNEY = [
  { step: 'Ad', title: 'Sees a show', note: 'A ₹1 trial, promised in the ad' },
  { step: 'Paywall', title: '₹1 for 7 days', note: 'The ₹199 renewal is tucked into step 2', leak: 'Benefits unclear' },
  { step: 'UPI app', title: 'GPay asks for ₹199', note: 'The autopay mandate leads with the renewal', leak: 'Expected ₹1 — drops off' },
  { step: 'Days 1–7', title: 'Watches', note: 'The content does the convincing' },
  { step: 'Day 8', title: '₹199 autopay', note: 'For the next 3 months', leak: 'Refund requests start' },
];

/* Generic UPI autopay approval, drawn rather than screenshotted — the
   point is the number it leads with, not any one app's chrome. */
function MandateMock() {
  return (
    <figure className={p.phone}>
      <div className={p.mandate}>
        <div className={p.mandateTop}>UPI AutoPay request</div>
        <div className={p.mandateBody}>
          <div className={p.mandateMerchant}>STAGE</div>
          <div className={p.mandateAmount}>₹199</div>
          <div className={p.mandateMeta}>Every 3 months · until cancelled</div>
          <div className={p.mandateRows}>
            <span>First debit</span><span>after 7 days</span>
            <span>Pay now</span><span>₹1</span>
          </div>
        </div>
        <div className={p.mandateButton}>Approve AutoPay</div>
      </div>
      <figcaption className={styles.caption}>
        UPI app — illustrative. The mandate leads with ₹199; the ₹1 the user came for is a detail.
      </figcaption>
    </figure>
  );
}

/* What we heard on calls, and what each heard thing became on the page.
   Codes refer to the element kit in section 06. */
const INSIGHTS = [
  {
    cohort: 'Dropped off',
    items: [
      {
        title: '“The ad said ₹1. GPay said ₹199.”',
        heard: 'They tapped through for a ₹1 trial, then their UPI app asked them to approve ₹199. It read as a bait-and-switch, and they backed out.',
        response: 'Show ₹199 on our screen first, as the anchor ₹1 is set against, so the mandate confirms what they already saw.',
        chips: [['A4', '₹199 anchor'], ['A1', '₹1 for 7 days']],
      },
      {
        title: 'The reviews got there first',
        heard: 'Several had read Play Store complaints about payments before paying. The ₹199 prompt felt like proof.',
        response: 'Put trust next to the button: how many people already pay, a face they know, and a way out.',
        chips: [['B6', 'Subscriber count'], ['C', 'Neeraj video'], ['A3', 'Cancel anytime']],
      },
      {
        title: '₹199 felt too much for movies',
        heard: 'Beyond the one show in the ad, they couldn’t say what else was inside — so ₹199 felt like a lot to pay for films.',
        response: 'Show the size of the library and what a subscription adds, before the price.',
        chips: [['F1', 'Library wall'], ['B5', 'No. of shows'], ['F2–F4', 'HD · download · ad-free']],
      },
    ],
  },
  {
    cohort: 'Converted',
    items: [
      {
        title: '₹1 was a no-brainer, felt like trying',
        heard: 'The trial cost too little to think about. Nobody who paid hesitated over ₹1.',
        response: 'Keep ₹1 the biggest thing on the screen.',
        chips: [['A1', '₹1 for 7 days']],
      },
      {
        title: 'They came for one show',
        heard: 'They’d seen a specific show in the ad and wanted to finish it. Intent was already there.',
        response: 'Bring that show onto the paywall so the intent carries through.',
        chips: [['B7', 'Show from the ad']],
      },
      {
        title: 'The content, and the family, kept them',
        heard: 'They liked what they watched in the trial, and the whole household watched on one account — so ₹199 felt shared.',
        response: 'Show the breadth of the library — something for everyone at home.',
        chips: [['F1', 'Library wall'], ['B5', 'No. of shows']],
      },
    ],
  },
];

/* ── Fogg behaviour model: B = MAP. Users above the action line act when
   prompted; below it they don't. Plotted in a 560 × 360 box. ── */
const actionY = (x) => 320 - 13000 / (x - 10);
const ACTION_LINE = Array.from({ length: 80 }, (_, i) => 72 + i * 6)
  .map((x, i) => `${i ? 'L' : 'M'}${x} ${actionY(x).toFixed(1)}`)
  .join(' ');

function FoggChart() {
  return (
    <div className={p.fogg}>
      <svg viewBox="0 0 560 370" role="img" aria-label="Fogg behaviour model: motivation against ability, with the action line. Users who dropped off sit below it; the variants push them over.">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
          </marker>
        </defs>

        <line x1="50" y1="320" x2="545" y2="320" stroke="var(--ink)" strokeWidth="1" />
        <line x1="50" y1="320" x2="50" y2="15" stroke="var(--ink)" strokeWidth="1" />
        <text x="50" y="345" fontSize="13" fill="var(--meta)">Ability →</text>
        <text x="545" y="345" fontSize="12" fill="var(--meta-light)" textAnchor="end">easy</text>
        <text transform="translate(34 320) rotate(-90)" fontSize="13" fill="var(--meta)">Motivation →</text>

        <path d={ACTION_LINE} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <text x="540" y="282" fontSize="12" fill="var(--accent)" textAnchor="end">action line</text>
        <text x="520" y="40" fontSize="12" fill="var(--meta)" textAnchor="end">Prompt lands → they tap through to checkout</text>
        <text x="64" y="308" fontSize="12" fill="var(--meta-light)">Prompt ignored</text>

        {/* What the variants do: push the drop-offs over the line */}
        <line x1="142" y1="232" x2="282" y2="232" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />
        <line x1="390" y1="292" x2="390" y2="198" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />
        <text x="212" y="222" fontSize="13" fontWeight="600" fill="var(--accent)" textAnchor="middle">A</text>
        <text x="402" y="250" fontSize="13" fontWeight="600" fill="var(--accent)">B</text>

        {/* Below the line: dropped off */}
        {[[125, 232, 1], [390, 305, 2]].map(([cx, cy, n]) => (
          <g key={n}>
            <circle cx={cx} cy={cy} r="12" fill="#fff" stroke="var(--meta)" strokeWidth="1.5" />
            <text x={cx} y={cy + 4.5} fontSize="12" fontWeight="600" fill="var(--meta)" textAnchor="middle">{n}</text>
          </g>
        ))}

        {/* Above the line: converted */}
        {[[170, 72, 3], [490, 232, 4]].map(([cx, cy, n]) => (
          <g key={n}>
            <circle cx={cx} cy={cy} r="12" fill="var(--accent)" />
            <text x={cx} y={cy + 4.5} fontSize="12" fontWeight="600" fill="#fff" textAnchor="middle">{n}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

const FOGG_LEGEND = [
  {
    label: 'Below the line — dropped',
    tone: p.markOut,
    items: [['1', 'Wanted it, until the ₹199 mandate surprised them'], ['2', 'Could afford it, but saw no reason to']],
  },
  {
    label: 'Above the line — converted',
    tone: p.markIn,
    items: [['3', 'Came for a show from the ad'], ['4', '₹1 made it effortless']],
  },
  {
    label: 'What the variants do',
    tone: p.markMove,
    items: [['A', 'No surprises in the price — raise ability'], ['B', 'Show what’s inside — raise motivation']],
  },
];

const PROPOSITIONS = [
  {
    lever: 'Ability',
    title: 'No surprises at the mandate',
    body: '₹1 is the price; ₹199 shows up on our screen first, as the anchor — so the UPI prompt repeats a number they’ve already seen.',
    chips: [['A1', '₹1 for 7 days'], ['A4', '₹199 anchor'], ['A3', 'Cancel anytime']],
  },
  {
    lever: 'Motivation',
    title: 'Remind them why they came',
    body: 'Lead with the show from the ad and the size of the library behind it, so the value is visible before the price.',
    chips: [['B7', 'Show from the ad'], ['B5', 'No. of shows'], ['F1', 'Library wall'], ['F2', 'HD']],
  },
  {
    lever: 'Trust',
    title: 'Borrow confidence',
    body: 'Against bad payment reviews: how many people like them already pay, and a face they recognise.',
    chips: [['B6', 'Regional subscriber count'], ['C', 'Neeraj Chopra video']],
  },
];

const KIT = [
  {
    row: 'Fixed',
    optional: false,
    groups: [
      { letter: 'A', name: 'Plan', items: [['A1', 'Re 1 for 7 days'], ['A2', 'Offer only for today'], ['A3', 'Cancel anytime'], ['A4', '₹199 anchoring']] },
      { letter: 'B', name: 'Nurturing', items: [['B5', 'No. of shows'], ['B6', 'No. of regional subscribers'], ['B7', 'Show from the ad']] },
      { letter: 'C', name: 'Neeraj video', items: [['', 'Olympic gold medallist, opening with “Ram Ram ji”']] },
      { letter: 'D', name: 'CTA', items: [['', 'Start trial']] },
    ],
  },
  {
    row: 'Optional',
    optional: true,
    groups: [
      { letter: 'F', name: 'Nurturing', items: [['F1', 'Library depth, as a visual'], ['F2', 'HD quality'], ['F3', 'Download, watch offline'], ['F4', 'Ad-free']] },
      { letter: 'G', name: 'CTA', items: [['G2', 'CTA with trial days']] },
    ],
  },
];

/* What each variant switched on, among the five elements that actually
   varied. The other eight (₹1/7 days, cancel anytime, ₹199 anchor, no. of
   shows, show from the ad, Neeraj video, library visual, HD) were on in all. */
const TOGGLES = ['Offer today', 'Subscriber count', 'Download', 'Ad-free', 'Trial-days CTA'];

const VARIANTS = [
  { id: 'V1', code: 'ABCDF1F2F4G2', on: [1, 1, 0, 1, 1], screens: ['pw-v1'], note: 'Urgency headline, three benefit tiles' },
  { id: 'V2', code: 'ABCDF1F2F4G2', on: [0, 1, 0, 1, 1], screens: ['pw-v2'], note: 'Library count leads instead of urgency' },
  { id: 'V3', code: 'ABCDF1F2F3F4', on: [0, 0, 1, 1, 0], screens: ['pw-v3a', 'pw-v3b'], note: 'Benefits collapsed to a single line' },
  { id: 'V4', code: 'ABCDF1F2', on: [0, 0, 0, 0, 0], screens: ['pw-v4'], note: 'A wall of posters; the bare minimum' },
  { id: 'V5', code: 'ABCDF1F2', on: [0, 1, 0, 0, 0], screens: ['pw-v5'], note: 'V4, plus one line of trust' },
  { id: 'V6', code: 'ABCDF1F2F3F4', on: [0, 1, 1, 1, 0], screens: ['pw-v6a', 'pw-v6b'], note: 'Price moves left, benefits under it' },
  { id: 'V7', code: 'ABCDF1F2F3F4G2', on: [1, 1, 1, 1, 1], screens: ['pw-v7'], note: 'Everything on', win: true },
];

const CHECKOUT = [
  { id: 'C1', label: 'All fixed elements', screens: ['co-1'] },
  { id: 'C2', label: 'Refund information', screens: ['co-2'] },
  { id: 'C2.1', label: 'Refund information', screens: ['co-2-1'] },
  { id: 'C3', label: 'Autopay, explained', screens: ['co-3', 'co-3-sheet'] },
  { id: 'C4', label: 'Today’s trial count', screens: ['co-4'] },
  { id: 'C5', label: 'Testimonial', screens: ['co-5'] },
];

/* Horizontally scrolling row of screens. A fade and a bouncing arrow on the
   right edge say there's more; both go once the row is scrolled to its end
   (or never overflowed), so the last screen isn't left half-covered. */
function Strip({ items, path, kind }) {
  const ref = useRef(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const update = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const next = () => ref.current.scrollBy({ left: ref.current.clientWidth * 0.6, behavior: 'smooth' });

  return (
    <div className={`${p.stripWrap} ${more ? p.stripMore : ''}`}>
      <div className={p.strip} ref={ref}>
        {items.map(({ id, code, label, note, screens, win }) => (
          <div key={id} className={`${p.variant} ${win ? p.variantWin : ''}`}>
            <div className={p.variantHead}>
              <span className={p.variantId}>{id}</span>
              {win ? <span className={p.win}>Winner</span> : <span className={p.variantCode}>{code || label}</span>}
            </div>
            <div className={p.variantPhones}>
              {screens.map((s) => (
                <Phone key={s} src={`${path}/${s}.webp`} alt={`${kind} variant ${id}`} />
              ))}
            </div>
            {note && <div className={p.variantNote}>{note}</div>}
          </div>
        ))}
      </div>
      <div className={p.stripFade} aria-hidden="true" />
      <button type="button" className={p.stripArrow} onClick={next} aria-label="Scroll to more screens" tabIndex={more ? 0 : -1}>
        →
      </button>
    </div>
  );
}

const SETUP = [
  ['Control', 'Last stable paywall'],
  ['Split', 'Even, control + 7 variants'],
  ['Duration', '21 days'],
  ['Primary metric', 'Paywall conversion (paywall → checkout)'],
  ['Guardrail', 'Checkout → trial start rate'],
  ['Sample size', '~14k paywall visitors, ~1,750 per arm'],
];

const RESULTS = [
  { value: '+21%', label: 'Paywall conversion, V7 vs control' },
  { value: '18.4% → 22.3%', label: 'Paywall → checkout rate' },
  { value: '61.4% → 60.9%', label: 'Checkout → trial start, V7 vs control — held' },
];

/* End to end: the Part 2 control against V7 + the Part 3 checkout. Refunds
   are all users after the test, not per arm. `good` marks the direction we
   wanted each one to move. */
const FINAL = [
  { kpi: 'Paywall conversion', sub: 'Paywall → checkout', from: '18.4%', to: '22.3%', delta: '+21%', good: true },
  { kpi: 'Checkout conversion', sub: 'Checkout → trial start', from: '61.4%', to: '62.8%', delta: '+1.4 pts', good: true },
  { kpi: 'Refund requests', sub: 'Per 1,000 trials, all users, after the test', from: '38', to: '16', delta: '−58%', good: true },
];

export default function StagePaywallPage() {
  return (
    <CaseStudy
      accent="#c0392b"
      sections={SECTIONS}
      eyebrow="STAGE OTT · Paywall & checkout A/B testing"
      title="Getting 21% more people across the paywall"
      standfirst={<>
        Users signed up for a ₹1 trial, then their UPI app asked them to approve a ₹199 autopay. Showing
        ₹199 at checkout alone drove people away, so we fixed it in two experiment phases: first the
        paywall, split-tested from modular components, then the checkout.
      </>}
      insight="People weren’t rejecting the price. They were rejecting a price they hadn’t been shown."
      facts={FACTS}
      hero={<Hero />}
      metrics={METRICS}
      next={{ href: '/stage', label: 'STAGE: Personalized OTT →' }}
    >

      {/* ── 01 Context ── */}
      <Section id="context" title="One rupee at the front door, broken trust later">
        <p className={styles.pLast}>
          STAGE streams films and series in Haryanvi, Rajasthani and Bhojpuri. ~74% of new users arrive from
          an ad, land on a paywall, and pay ₹1 for a 7-day trial — set up as a UPI autopay that renews at
          ₹199 for three months. That screen is where an ad&rsquo;s promise either carries through to checkout, or
          doesn&rsquo;t.
        </p>
      </Section>

      {/* ── 02 The signal ── */}
      <Section id="signal" title="Every channel highlighted the same problem">
        <div className={p.signal}>
          <div className={p.source}>
            <div className={p.label}>Source 01</div>
            <h4 className={p.sourceTitle}>Play Store reviews</h4>
            <p className={p.sourceBody}>Complaints about &lsquo;fraud&rsquo; ₹199 debits.</p>
          </div>
          <div className={p.source}>
            <div className={p.label}>Source 02</div>
            <h4 className={p.sourceTitle}>Support tickets</h4>
            <p className={p.sourceBody}>Majority around refund requests.</p>
          </div>
        </div>
      </Section>

      {/* ── 03 Existing journey ── */}
      <Section id="journey" title="₹1 on our screen, ₹199 on GPay’s">
        <ol className={p.journey}>
          {JOURNEY.map(({ step, title, note, leak }) => (
            <li key={step} className={`${p.stop} ${leak ? p.stopLeak : ''}`}>
              <div className={p.stopStep}>{step}</div>
              <div className={p.stopTitle}>{title}</div>
              <div className={p.stopNote}>{note}</div>
              {leak && <span className={p.leak}>{leak}</span>}
            </li>
          ))}
        </ol>

        <div className={p.journeyScreens}>
          <Phone
            src={`${IMG}/stable-paywall.webp`}
            alt="Last stable paywall"
            caption="Paywall — ₹1 in the biggest type on the screen; ₹199 every three months is step 2."
          />
          <Phone
            src={`${IMG}/stable-checkout.webp`}
            alt="Last stable checkout"
            caption="Checkout — ₹1 now, and ₹199 as a grey line underneath."
          />
          <MandateMock />
        </div>
      </Section>

      {/* ── 04 Part 1: ₹199 on checkout ── */}
      <Section id="part-1" title="Part 1: put ₹199 on the checkout">
        <div className={p.hypothesis}>
          <div className={p.label}>Hypothesis</div>
          <p>
            Refunds and checkout drop-offs come from one gap: ₹199 isn&rsquo;t on our checkout, so the first
            time people see it is inside their UPI app.
          </p>
        </div>

        <div className={p.pair}>
          <Phone
            src={`${IMG}/stable-checkout.webp`}
            alt="Last stable checkout"
            caption="Before — ₹199 buried in grey fine print."
          />
          <PendingPhone
            src={`${IMG}/checkout-199.webp`}
            alt="Part 1 checkout, with the ₹199 renewal on its own line"
            caption="Part 1 — “after 7 days: ₹199 for 3 months” as its own line."
          />
        </div>

        <p className={styles.p} style={{ marginTop: 28 }}>
          It went straight to everyone, with no A/B test. Checkout drop-offs climbed, and we rolled it back.
          Being upfront about ₹199 wasn&rsquo;t enough on its own — people also needed a reason to pay it.
        </p>

        <div className={p.label} style={{ margin: '36px 0 12px' }}>The fix, in three parts — one launch, then two experiment phases</div>
        <ol className={p.parts}>
          {PARTS.map(({ part, surface, how, what, tag, win }) => (
            <li key={part} className={`${p.partCard} ${win ? p.partWin : ''}`}>
              <div className={p.partHead}><span>{part}</span><span>{surface}</span></div>
              <div className={p.partHow}>{how}</div>
              <div className={p.partWhat}>{what}</div>
              <span className={p.partTag}>{tag}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── 05 User interviews ── */}
      <Section id="users" title="Calling both sides of the paywall">
        <p className={styles.p} style={{ marginBottom: 28 }}>
          I called users from two groups — people who reached the paywall or the UPI step and left, and
          people who started the trial and paid — and asked each to walk me through what they saw and
          decided. Every insight became an element on the page.
        </p>

        {INSIGHTS.map(({ cohort, items }) => (
          <div key={cohort} className={`${p.cohort} ${cohort === 'Converted' ? p.cohortWin : ''}`}>
            <div className={p.cohortHead}>
              <span>{cohort}</span>
              <span className={p.label}>What we heard → what it changed</span>
            </div>
            {items.map(({ title, heard, response, chips }) => (
              <div key={title} className={p.insight}>
                <div>
                  <div className={p.insightTitle}>{title}</div>
                  <p className={p.insightHeard}>{heard}</p>
                </div>
                <div className={p.response}>
                  <p className={p.responseBody}>{response}</p>
                  <div className={p.chips}>
                    {chips.map(([code, name]) => (
                      <span key={code} className={p.chip}><b>{code}</b>{name}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        <Statement
          quote="Leaving was about clarity. Staying was about content."
          note="So the hypothesis grew: say ₹199 clearly, and show what it buys — on the paywall, before anyone reaches checkout."
        />
      </Section>

      {/* ── 06 Behaviour model ── */}
      <Section id="model" title="Under the line, not out of the market">
        <p className={styles.p} style={{ marginBottom: 24 }}>
          BJ Fogg&rsquo;s model says a behaviour happens when motivation, ability and a prompt meet. The
          paywall already had a prompt. The people who left sat just under the action line.
        </p>

        <FoggChart />

        <div className={p.foggLegend}>
          {FOGG_LEGEND.map(({ label, tone, items }) => (
            <div key={label}>
              <div className={p.label}>{label}</div>
              <ul>
                {items.map(([n, text]) => (
                  <li key={n}><span className={`${p.mark} ${tone}`}>{n}</span>{text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={p.props}>
          {PROPOSITIONS.map(({ lever, title, body, chips }) => (
            <div key={title} className={p.prop}>
              <div className={p.propLever}>{lever}</div>
              <h4 className={p.propTitle}>{title}</h4>
              <p className={p.propBody}>{body}</p>
              <div className={p.chips}>
                {chips.map(([code, name]) => (
                  <span key={code} className={p.chip}><b>{code}</b>{name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 07 Part 2: paywall experiments ── */}
      <Section id="variants" title="Part 2: a paywall built from parts">
        <p className={styles.p} style={{ marginBottom: 24 }}>
          The first phase tested the paywall. Every arm ran with the ₹199 checkout from Part 1, so the
          paywall was the only thing that changed. Instead of designing whole new pages, I broke it into
          elements: fixed ones form the spine every variant shares; optional ones are switched on and off.
          Each variant is just a formula.
        </p>

        <div className={p.kit}>
          {KIT.map(({ row, optional, groups }) => (
            <div key={row} className={p.kitRow}>
              <div className={p.label}>{row}</div>
              <div className={p.kitGroups}>
                {groups.map(({ letter, name, items }) => (
                  <div key={letter} className={`${p.group} ${optional ? p.groupOptional : ''}`}>
                    <div className={p.groupHead}><span className={p.groupLetter}>{letter}</span>{name}</div>
                    <ul className={p.groupItems}>
                      {items.map(([code, text]) => (
                        <li key={text}>{code && <span className={p.itemCode}>{code}</span>}{text}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={p.label}>Nine screens, seven formulas — scroll →</div>
        <Strip items={VARIANTS} path={IMG} kind="Paywall" />

        <div className={p.matrixWrap}>
          <table className={p.matrix}>
            <thead>
              <tr>
                <th>Variant</th>
                {TOGGLES.map((t) => <th key={t}>{t}</th>)}
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {VARIANTS.map(({ id, on, win }) => (
                <tr key={id} className={win ? p.rowWin : undefined}>
                  <td>{id}</td>
                  {on.map((v, i) => (
                    <td key={TOGGLES[i]}>
                      <span className={v ? p.on : p.off} aria-label={v ? 'on' : 'off'} />
                    </td>
                  ))}
                  <td>{win && <span className={p.result}>Won</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.footnote}>
          Only the five elements that changed are shown. The other eight were on in every variant.
        </p>
      </Section>

      {/* ── 08 Paywall results ── */}
      <Section id="testing" title="How the paywall variants were judged">
        <dl className={p.setup}>
          {SETUP.map(([k, v]) => (
            <div key={k}>
              <dt className={p.label}>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <Stats items={RESULTS} cols={3} />

        <p className={styles.p}>
          V7 — every element switched on — was the variant that cleared significance against control, and
          went out as the new default.
        </p>
        <p className={styles.footnote}>
          Figures are rounded and indicative, shared within STAGE&rsquo;s confidentiality limits.
        </p>
      </Section>

      {/* ── 09 Part 3: checkout experiments ── */}
      <Section id="checkout" title="Part 3: winning back the checkout">
        <p className={styles.p} style={{ marginBottom: 24 }}>
          Going transparent was always going to cost some checkouts. With the paywall settled, the second
          phase tested checkout variants to win them back — each adding one reassurance on top of the
          ₹199 timeline.
        </p>
        <Strip items={CHECKOUT} path={IMG} kind="Checkout" />
      </Section>

      {/* ── 10 Final results ── */}
      <Section id="results" title="Where it landed">
        <p className={styles.p} style={{ marginBottom: 24 }}>
          From the test&rsquo;s control to V7 with the Part 3 checkout:
        </p>

        <div className={p.final}>
          {FINAL.map(({ kpi, sub, from, to, delta, good }) => (
            <div key={kpi} className={`${p.finalCard} ${good ? p.finalGood : ''}`}>
              <div className={p.finalKpi}>{kpi}</div>
              <div className={p.label}>{sub}</div>
              <div className={p.finalValues}>
                <span className={p.finalFrom}>{from}</span>
                <span className={p.finalArrow} aria-hidden="true">→</span>
                <span className={p.finalTo}>{to}</span>
              </div>
              <span className={p.finalDelta}>{delta}</span>
            </div>
          ))}
        </div>

        <p className={styles.p}>
          Going transparent cost a little at checkout during the test (61.4% to 60.9%), as expected, and
          the Part 3 checkout won it back. More people crossed the paywall, and slightly more of them
          finished at checkout. Net, that&rsquo;s about 24% more trial starts per paywall visitor (11.3% to
          14.0%).
        </p>
        <p className={styles.p}>
          Refunds weren&rsquo;t a test metric. Each arm saw too few refund requests to compare reliably, so
          we tracked them across all users once the test ended: they fell from 38 to 16 per 1,000 trials.
          That&rsquo;s a before and after reading, not a result attributed to any one variant.
        </p>
        <p className={styles.footnote}>
          Figures are rounded and indicative, shared within STAGE&rsquo;s confidentiality limits.
        </p>

        <div style={{ marginTop: 56 }}>
          <Statement
            quote="Clear beats clever."
            note="The ₹1 offer was never the problem. The surprise ₹199 was — so we showed it first, and framed it plainly."
          />
        </div>
      </Section>

    </CaseStudy>
  );
}
