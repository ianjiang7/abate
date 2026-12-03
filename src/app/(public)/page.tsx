import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import styles from "./home.module.css";

const FAQ = [
  ["What is a rent abatement?", "It’s a reduction in rent for a period when serious conditions affected your apartment. You may be able to recover part of the rent you paid. Our estimate is a starting point, not a guarantee or legal advice."],
  ["Does Abate contact my landlord?", "No. We prepare the drafts; you review, edit, and send each one from your own email. Management replies to you. With the full plan, paste those replies into your private case page for our team to review."],
  ["What do I get for free?", "Your abatement estimate and your first repair letter. The full plan adds timed follow-up drafts, saved replies with team review, a dated case history, and a 311 guide. You can choose it during signup or upgrade later. Prices are being tested: no card is collected and nothing is charged during the pilot."],
  ["My problem just started. Can I still use Abate?", "Yes. Start with a written repair request. We wait 7 days after management was told before displaying an estimate, or 1 day for no heat or hot water. That is our display policy, not a legal waiting period. Urgent problems should be reported right away."],
  ["Who is behind Abate?", "We’re Ilias, Rayhan, Ian, and Omar, four students at NYU Stern. Interviews with NYC renters showed us how much work it takes to keep following up. We built Abate to make the next letter—and the record behind it—easier to manage. We’re not lawyers or a law firm."],
];

const PROBLEMS = ["No heat", "Leaks", "Mold", "No hot water", "Pests", "Broken windows", "Ceiling damage", "Plumbing"];

const STEPS = [
  ["Tell us what’s going on.", "Share the problem, when management heard about it, and your rent. See an estimate before you share your name or address."],
  ["Make your first letter count.", "A clear draft with your details and a request for a repair date. Check it, make it yours, and send it from your email."],
  ["Know what comes next.", "Choose the full plan for timed follow-ups. Save management’s replies for our team to review, with your case history in one place."],
];

function Wordmark() {
  return <span className={styles.wordmark}><LogoMark className={styles.mark} />Abate</span>;
}

/** Circular "sticker" text that slowly spins around a center arrow. */
function Badge() {
  return <Link href="/start" className={styles.badge} aria-label="Start my case: free first letter">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
      <text><textPath href="#badge-circle" textLength="282" lengthAdjust="spacing">Free first letter • No account • No card •</textPath></text>
    </svg>
    <ArrowUpRight aria-hidden="true" />
  </Link>;
}

export default function Home() {
  return <div className={styles.home}>
    <header className={styles.header}>
      <Link href="/" aria-label="Abate home" className={styles.brand}><Wordmark /></Link>
      <nav aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href="#plans">Plans</a><a href="#story">Tenant story</a><a href="#questions">FAQ</a></nav>
      <Link className={styles.pill} href="/start">Start my case <ArrowUpRight size={16} /></Link>
    </header>

    <main>
      <section className={styles.hero}>
        <p className={styles.kicker}><span>For New York City renters</span><span>Est. 2026 · NYU Stern</span></p>
        <h1 className={styles.heroTitle}>
          <span className={styles.line}>Still</span>
          <span className={`${styles.line} ${styles.serifLine}`}><em>waiting</em> on</span>
          <span className={styles.line}>repairs?</span>
        </h1>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p>Turn the follow-up into a plan. Get a letter ready to send to management, and see the rent you <em>may</em> be owed.</p>
            <div className={styles.ctaRow}>
              <Link href="/start" className={styles.cta}>Start my case <ArrowRight size={20} /></Link>
              <span className={styles.micro}>About two minutes.<br />Free first letter.</span>
            </div>
          </div>
          <figure className={styles.heroImage}>
            <Image src="/images/placeholder-apartment.jpg" alt="" fill sizes="(max-width: 700px) 90vw, 40vw" priority />
            <figcaption>Illustrative photo</figcaption>
          </figure>
          <Badge />
        </div>
      </section>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((copy) => <span key={copy}>{PROBLEMS.map((p) => <span key={p} className={styles.marqueeItem}>{p}<i>✺</i></span>)}</span>)}
        </div>
      </div>

      <section className={`${styles.statement} ${styles.container}`}>
        <p className={styles.label}>(01) Why Abate</p>
        <p className={styles.statementText}>
          Most renters we met had <em>never heard</em> of a rent abatement.{" "}
          <span className={styles.inlineImage}><Image src="/images/placeholder-building.jpg" alt="" fill sizes="160px" /></span>{" "}
          Following up, not the first report, is the real work. Abate puts it in writing, keeps the
          next letter ready{" "}
          <span className={styles.inlineImage}><Image src="/images/placeholder-apartment.jpg" alt="" fill sizes="160px" /></span>{" "}
          and keeps a <em>dated record</em> along the way.
        </p>
      </section>

      <section id="story" className={styles.story}>
        <div className={styles.container}>
          <p className={styles.label}>(02) Tenant story</p>
          <div className={styles.storyGrid}>
            <h2>A win for Marissa. <em>And her roommates.</em></h2>
            <div className={styles.storyFigure}>
              <span className={styles.bigNumber}>$1,000</span>
              <p>off their apartment’s total rent for one month</p>
            </div>
            <div className={styles.storyText}>
              <p>Marissa and her roommates live in an East Village walk-up. When they faced a broken window and mold, Abate helped them get a rent abatement.</p>
              <p className={styles.fine}>One household’s result. Outcomes vary; an abatement is not guaranteed.</p>
              <a href="#how-it-works" className={styles.textLink}>See how Abate works <ArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className={`${styles.how} ${styles.container}`}>
        <div className={styles.howIntro}>
          <p className={styles.label}>(03) How it works</p>
          <h2>Your home deserves a <em>follow-through.</em></h2>
          <p>You know what’s broken. We help you put it in writing—and keep moving.</p>
        </div>
        <ol className={styles.steps}>
          {STEPS.map(([title, body], i) => <li key={title} className={styles.step}>
            <span className={styles.stepNumber}>0{i + 1}</span>
            <div><h3>{title}</h3><p>{body}</p></div>
          </li>)}
        </ol>
      </section>

      <section id="plans" className={styles.plansSection}>
        <div className={styles.container}>
          <div className={styles.plansHead}>
            <p className={styles.label}>(04) Plans</p>
            <h2>Your repair. <em>Your plan.</em></h2>
            <p>You’re always the sender. Choose how much help you want along the way.</p>
          </div>
          <div className={styles.plans}>
            <article className={styles.plan}>
              <p className={styles.planTag}>The first step</p>
              <h3>Free</h3>
              <p>Put the problem in writing.</p>
              <ul><li><Check />Abatement estimate</li><li><Check />Your first repair letter</li><li><Check />Private link to return to your case</li></ul>
              <Link href="/start" className={styles.outline}>Start with the free letter <ArrowRight size={18} /></Link>
              <p className={styles.planNote}>Follow-ups and reply tracking require the full plan.</p>
            </article>
            <article className={`${styles.plan} ${styles.fullPlan}`}>
              <p className={styles.planTag}>The follow-through</p>
              <h3>Full plan</h3>
              <p>Keep your next move ready.</p>
              <ul><li><Check />Everything in Free</li><li><Check />Timed reminder and formal-notice drafts</li><li><Check />Saved replies, reviewed by our team</li><li><Check />Dated case history and 311 guide</li></ul>
              <Link href="/start" className={styles.cta}>Explore the full plan <ArrowRight size={18} /></Link>
              <p className={styles.planNote}>Choose Buy during signup or upgrade from your case.</p>
            </article>
          </div>
          <p className={styles.pilotNote}>We’re testing prices during our student pilot. Your offer appears after your estimate. No payment details are collected and nothing is charged.</p>
          <p className={styles.pilotNote}>Need to report an urgent repair? <a href="https://portal.311.nyc.gov/" target="_blank" rel="noreferrer">NYC 311 is always free <ArrowUpRight size={14} /></a></p>
        </div>
      </section>

      <section className={`${styles.faq} ${styles.container}`} id="questions">
        <div><p className={styles.label}>(05) Questions</p><h2>Let’s clear a few <em>things up.</em></h2></div>
        <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}<Plus size={22} /></summary><p>{a}</p></details>)}</div>
      </section>

      <section className={styles.finalCta}>
        <div className={styles.container}>
          <h2>Let’s get it <em>in writing.</em></h2>
          <div className={styles.ctaRow}>
            <Link href="/start" className={styles.ctaDark}>Start my case <ArrowRight size={20} /></Link>
            <span className={styles.micro}>About two minutes.<br />Your first letter is free.</span>
          </div>
        </div>
      </section>
    </main>

    <footer className={styles.footer}>
      <div className={`${styles.footerRow} ${styles.container}`}>
        <p>Made for renters.<br />Built in New York.</p>
        <p>A student pilot by Ilias, Rayhan, Ian, and Omar at NYU Stern. Not a law firm. Estimates are not legal advice.</p>
        <Link href="/privacy">Privacy <ArrowUpRight size={15} /></Link>
      </div>
      <p className={styles.giant} aria-hidden="true">Abate</p>
    </footer>
  </div>;
}
