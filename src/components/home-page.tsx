import { useEffect, useId, useState, type ReactNode } from "react";

const PHONE_DISPLAY = "248-762-8101";
const PHONE_TEL = "+12487628101";
const EMAIL = "glenn.tinyenginerepair@gmail.com";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=1845+Peppermill+Rd+Lapeer+MI+48446";
const STORAGE_KEY = "tinys-work-note";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#estimate", label: "Estimate" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
  { href: "#pricing", label: "Pricing" },
];

const RIDES = [
  "Golf carts",
  "Snowmobiles",
  "Dirt bikes",
  "Four-wheelers",
  "Three-wheelers",
  "SXS",
  "Utility work vehicles",
];

const YARD = [
  "Generators",
  "Pressure washers",
  "Chainsaws",
  "Brush cutters",
  "Trimmers",
  "Push mowers",
  "Riding mowers",
];

const EQUIPMENT = [...RIDES, ...YARD, "Similar outdoor power equipment"];

const PROBLEMS = ["Won't start", "Runs rough", "Needs a tune-up", "Damaged", "Not sure"];

const PRICES = [
  { item: "Drop-off", price: "Required" },
  { item: "Pickup", price: "Available for an extra cost" },
  { item: "Finished equipment", price: "You pick it up" },
  { item: "New parts", price: "Quoted before they are ordered" },
  {
    item: "Tune up, blade/chain sharpening, Carb Cleaning, seasonal service",
    price: "Call for estimate",
  },
  {
    item: "Engine work and anything that depends on condition",
    price: "Call for estimate",
  },
];

type Note = {
  equipment: string;
  problem: string;
  name: string;
  callback: string;
  email: string;
  detail: string;
};

const EMPTY_NOTE: Note = {
  equipment: "",
  problem: "",
  name: "",
  callback: "",
  email: "",
  detail: "",
};

function draftMessage(note: Note) {
  const lines = [
    "Tiny Engine Repair — what needs work",
    `Equipment: ${note.equipment}`,
    `Problem: ${note.problem || "Not sure"}`,
  ];
  if (note.name.trim()) lines.push(`Name: ${note.name.trim()}`);
  if (note.callback.trim()) lines.push(`Call back: ${note.callback.trim()}`);
  if (note.email.trim()) lines.push(`Email: ${note.email.trim()}`);
  if (note.detail.trim()) lines.push(`Note: ${note.detail.trim()}`);
  return lines.join("\n");
}

export function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Estimate />
        <About />
        <Contact />
        <Pricing />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/photos/logo.jpg?v=20261222c"
              alt=""
              width={1024}
              height={1024}
              className="size-14 object-contain"
            />
            <div>
              <p className="font-display text-xl tracking-wide">Tiny Engine Repair</p>
              <p className="text-muted">New parts, careful repairs.</p>
              <p className="mt-1 text-sm text-muted">1845 Peppermill Rd, Lapeer. Pickup costs extra.</p>
            </div>
          </div>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex min-h-11 items-center font-display text-2xl tracking-wide text-accent"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </footer>
    </div>
  );
}

function SiteHeader() {
  const links = (
    <>
      {NAV.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="shrink-0 py-1 text-sm font-semibold tracking-wide text-muted hover:text-ink"
        >
          {item.label}
        </a>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-30 bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img
            src="/photos/logo.jpg?v=20261222c"
            alt=""
            width={1024}
            height={1024}
            className="size-14 shrink-0 object-contain"
          />
          <span className="truncate font-display text-lg tracking-wide">TINY ENGINE REPAIR</span>
        </a>
        <nav aria-label="Page" className="ml-4 hidden min-w-0 flex-1 items-center gap-5 lg:flex">
          {links}
        </nav>
        <a
          href={`tel:${PHONE_TEL}`}
          className="ml-auto inline-flex min-h-11 shrink-0 items-center rounded-shop bg-accent px-3 font-display text-base tracking-wide text-accent-fg lg:ml-0"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
      <nav aria-label="Page sections" className="flex gap-x-5 overflow-x-auto px-4 pb-2.5 lg:hidden">
        {links}
      </nav>
      <div className="h-0.5 bg-accent" />
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-start gap-x-12 gap-y-8 px-4 py-10 lg:grid-cols-[17rem_1fr] lg:py-16"
    >
      <img
        src="/photos/logo.jpg?v=20261222c"
        alt="Tiny Engine Repair logo"
        width={1024}
        height={1024}
        className="w-52 justify-self-center object-contain lg:row-span-2 lg:w-full lg:self-start"
      />
      <div className="max-w-2xl">
        <p className="font-display text-sm tracking-widest text-accent">SMALL ENGINES</p>
        <h1 className="mt-2 font-display text-5xl leading-none tracking-tight md:text-7xl">
          Tiny Engine Repair
        </h1>
        <p className="mt-4 text-2xl">New parts, careful repairs.</p>
        <p className="mt-3 text-muted">
          Lapeer shop. Drop the equipment off. Pickup is available for an extra cost.
        </p>
        <a
          href={`tel:${PHONE_TEL}`}
          className="mt-6 inline-flex min-h-12 items-center rounded-shop bg-accent px-5 font-display text-2xl tracking-wide text-accent-fg"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
      <Survey />
    </section>
  );
}

function Survey() {
  const baseId = useId();
  const [note, setNote] = useState<Note>(EMPTY_NOTE);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Note>;
        setNote({ ...EMPTY_NOTE, ...parsed });
      }
    } catch {
      /* keep the empty note */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(note));
  }, [note, ready]);

  function update<K extends keyof Note>(key: K, value: Note[K]) {
    setNote((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function send() {
    if (!note.equipment) {
      setError("Pick the equipment first.");
      return;
    }
    const message = draftMessage(note);
    setDraft(message);
    setCopied(false);
    window.location.href = `sms:${PHONE_TEL}?body=${encodeURIComponent(message)}`;
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      className="panel rounded-shop border border-line bg-surface p-5 sm:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
    >
      <h2 className="font-display text-2xl tracking-wide">What equipment needs work?</h2>
      <p className="mt-1 text-sm text-muted">
        Short note. It opens as a text to {PHONE_DISPLAY}. We still call for the estimate.
      </p>

      <label htmlFor={`${baseId}-equipment`} className="mt-4 block text-sm font-semibold">
        Equipment
      </label>
      <select
        id={`${baseId}-equipment`}
        value={note.equipment}
        onChange={(event) => update("equipment", event.target.value)}
        className="mt-1 h-12 w-full rounded-shop border border-line bg-bg px-3"
      >
        <option value="">Choose equipment</option>
        {EQUIPMENT.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <fieldset className="mt-4">
        <legend className="text-sm font-semibold">What’s wrong</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PROBLEMS.map((problem) => {
            const on = note.problem === problem;
            return (
              <button
                key={problem}
                type="button"
                aria-pressed={on}
                onClick={() => update("problem", on ? "" : problem)}
                className={
                  on
                    ? "min-h-11 rounded-shop bg-primary px-3 text-sm font-semibold text-primary-fg"
                    : "min-h-11 rounded-shop border border-line bg-bg px-3 text-sm font-semibold"
                }
              >
                {problem}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field
          id={`${baseId}-name`}
          label="Name"
          value={note.name}
          onChange={(value) => update("name", value)}
          autoComplete="name"
        />
        <Field
          id={`${baseId}-callback`}
          label="Your phone"
          value={note.callback}
          onChange={(value) => update("callback", value)}
          autoComplete="tel"
          inputMode="tel"
        />
      </div>
      <div className="mt-3">
        <Field
          id={`${baseId}-email`}
          label="Email, if you want it on the job"
          value={note.email}
          onChange={(value) => update("email", value)}
          autoComplete="email"
          inputMode="email"
        />
      </div>
      <label htmlFor={`${baseId}-detail`} className="mt-3 block text-sm font-semibold">
        Anything else
      </label>
      <textarea
        id={`${baseId}-detail`}
        value={note.detail}
        onChange={(event) => update("detail", event.target.value)}
        rows={3}
        className="mt-1 w-full rounded-shop border border-line bg-bg px-3 py-2"
      />

      {error ? (
        <p role="alert" className="mt-3 text-sm font-semibold text-accent">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-shop bg-primary px-4 font-display text-lg tracking-wide text-primary-fg"
      >
        Text this to the shop
      </button>
      <a
        href={`tel:${PHONE_TEL}`}
        className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-semibold"
      >
        Or call {PHONE_DISPLAY}
      </a>

      {draft ? (
        <div className="mt-4 border-t border-line pt-4">
          <p className="text-sm text-muted">
            If a text didn’t open, copy this and send it to {PHONE_DISPLAY}.
          </p>
          <textarea readOnly value={draft} rows={6} className="mt-2 w-full rounded-shop border border-line bg-bg px-3 py-2 text-sm" />
          <button
            type="button"
            onClick={copyDraft}
            className="mt-2 inline-flex min-h-11 items-center rounded-shop border border-line px-4 text-sm font-semibold"
          >
            {copied ? "Copied" : "Copy note"}
          </button>
        </div>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: "tel" | "email";
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 h-12 w-full rounded-shop border border-line bg-bg px-3"
      />
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">What we work on</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <EquipmentList title="Rides" items={RIDES} />
          <div>
            <EquipmentList title="Yard and power" items={YARD} />
            <p className="mt-4 text-muted">And similar outdoor power equipment.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EquipmentList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-display text-sm tracking-widest text-accent">{title}</h3>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item} className="py-3 font-display text-2xl tracking-wide">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Estimate() {
  return (
    <section id="estimate" className="border-y-2 border-accent bg-surface text-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-end">
        <div>
          <h2 className="font-display text-4xl leading-none tracking-tight md:text-6xl">
            Call for an estimate.
          </h2>
          <p className="mt-4 max-w-md text-lg">
            Local service. The estimate usually takes one to two weeks, depending on the work load.
          </p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-6 inline-flex min-h-12 items-center rounded-shop bg-accent px-5 font-display text-xl tracking-wide text-accent-fg"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          <Fact term="Estimate wait" detail="One to two weeks, depending on the work load" />
          <Fact term="Labor wait" detail="Depends on the work load" />
          <Fact term="How to start" detail="Call. Say what the equipment is." />
        </dl>
      </div>
    </section>
  );
}

function Fact({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="text-sm font-semibold tracking-wide text-muted">{term}</dt>
      <dd className="font-display text-2xl tracking-wide">{detail}</dd>
    </div>
  );
}

const JOB = [
  {
    title: "Drop it off",
    detail: "1845 Peppermill Rd, Lapeer. You bring it in. Pickup is available for an extra cost.",
  },
  {
    title: "He looks at it",
    detail: "Glenn calls with the estimate. One to two weeks, depending on the work load.",
  },
  {
    title: "Parts first",
    detail: "New parts are quoted before they are ordered.",
  },
  {
    title: "You pick it up",
    detail: "The equipment is checked before it leaves the shop.",
  },
];

function About() {
  return (
    <section id="about" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:items-start">
        <div>
          <p className="font-display text-sm tracking-widest text-accent">THE SHOP</p>
          <h2 className="mt-2 max-w-xl font-display text-4xl leading-none tracking-tight md:text-6xl">
            Glenn does the work.
          </h2>
          <p className="mt-5 max-w-xl text-lg">
            Glenn Jacovetti owns Tiny Engine Repair and does the repairs. Mowers, saws,
            trimmers, generators, pressure washers, golf carts, snowmobiles, dirt bikes,
            four-wheelers, three-wheelers, SXS, and utility work vehicles.
          </p>
          <p className="mt-4 max-w-xl text-muted">
            New parts, and the equipment is checked before it leaves. The price is a phone
            call. Condition decides the job.
          </p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-6 inline-flex min-h-12 items-center rounded-shop bg-accent px-5 font-display text-xl tracking-wide text-accent-fg"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
        <div>
          <h3 className="font-display text-sm tracking-widest text-accent">HOW A JOB GOES</h3>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {JOB.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                <span className="font-display text-xl text-accent">0{index + 1}</span>
                <div>
                  <p className="font-display text-2xl tracking-wide">{step.title}</p>
                  <p className="mt-1 text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="font-display text-4xl tracking-tight md:text-5xl">Contact</h2>
      <dl className="mt-8 divide-y divide-line border-y border-line">
        <Row term="Owner">Glenn Jacovetti, Owner / Mechanic</Row>
        <Row term="Phone">
          <a href={`tel:${PHONE_TEL}`} className="font-display text-2xl tracking-wide text-accent">
            {PHONE_DISPLAY}
          </a>
        </Row>
        <Row term="Email">
          <a href={`mailto:${EMAIL}`} className="text-accent underline decoration-accent/50 underline-offset-4">
            {EMAIL}
          </a>
        </Row>
        <Row term="Address">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/50 underline-offset-4">
            1845 Peppermill Rd, Lapeer, MI 48446
          </a>
        </Row>
        <Row term="Location">Lapeer shop. Drop the equipment off. Pickup is available for an extra cost.</Row>
        <Row term="Hours">
          By appointment. Estimates usually take one to two weeks, depending on the work load.
        </Row>
      </dl>
    </section>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
      <dt className="text-sm font-semibold tracking-wide text-muted">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">Pricing</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Parts and labor are quoted before work starts. Drop the equipment off, or ask about pickup
          for an extra cost. If the price depends on condition, the line says call for an estimate.
        </p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {PRICES.map((row) => (
            <li
              key={row.item}
              className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
            >
              <span>{row.item}</span>
              <span className="font-display text-xl tracking-wide sm:text-right">{row.price}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          Tune up, blade or chain sharpening, carb cleaning, and seasonal service are quoted by the
          job. The number still depends on parts and how long the equipment has sat. Call {PHONE_DISPLAY}.
        </p>
      </div>
    </section>
  );
}
