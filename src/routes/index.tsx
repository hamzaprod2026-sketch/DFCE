import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import hero from "@/assets/hero.jpg";
import accessories from "@/assets/accessories.jpg";
import leather from "@/assets/leather.jpg";
import tents from "@/assets/tents.jpg";

const TITLE = "D.F.C.E. — Fournitures de confection, chaussure & bâches à Casablanca";
const DESC =
  "Depuis 1996, D.F.C.E. distribue à Casablanca des fournitures pour la confection, la chaussure, la maroquinerie, la tapisserie, ainsi que des bâches et tentes. Demandez un devis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "05 22 30 66 98";
const TEL = "tel:+212522306698";
const ADDRESS = "4, rue d'Arcachon, La Gironde, Casablanca, Maroc";

const solutions = [
  { n: "01", t: "Confection & habillement", d: "Fournitures et accessoires pour les ateliers de confection et d'habillement.", img: hero },
  { n: "02", t: "Chaussure", d: "Matériel et fournitures pour la fabrication de chaussures.", img: leather },
  { n: "03", t: "Maroquinerie", d: "Équipements et accessoires pour les professionnels de la maroquinerie.", img: accessories },
  { n: "04", t: "Tapisserie & ameublement", d: "Fournitures pour tapissiers et métiers de l'ameublement.", img: hero },
  { n: "05", t: "Bâches & tentes", d: "Bâches et tentes pour vos besoins professionnels.", img: tents },
];

const families = [
  "Accessoires de confection",
  "Boutons & boucles",
  "Fermetures à glissières",
  "Fournitures pour chaussures",
  "Équipements pour maroquinerie",
  "Fournitures pour tapisserie",
  "Bâches et tentes",
];

const reasons = [
  { k: "1996", t: "Une activité depuis 1996", d: "Une entreprise présente dans la distribution de fournitures depuis près de trente ans." },
  { k: "5", t: "Une offre multi-spécialités", d: "Confection, chaussure, maroquinerie, tapisserie, bâches et tentes chez un seul interlocuteur." },
  { k: "CMN", t: "Implantée à Casablanca", d: "Basée au 4, rue d'Arcachon, quartier La Gironde." },
  { k: "☎", t: "Contact direct", d: "Échangez directement avec notre équipe pour vos besoins professionnels." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Solutions />
      <Families />
      <Why />
      <Trades />
      <FinalCta />
      <Contact />
      <Footer />
      <a
        href={TEL}
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg md:hidden"
      >
        ☎ Appeler
      </a>
      <ChatWidget />
    </div>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-sm bg-ink font-display text-sm font-extrabold text-ink-foreground">
        DF
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-extrabold tracking-tight">D.F.C.E.</span>
        <span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
          Fournitures & Équipements
        </span>
      </span>
    </a>
  );
}

function QuoteBtn({ className = "" }: { className?: string }) {
  return (
    <a
      href="#contact"
      className={`inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90 ${className}`}
    >
      Demander un devis <span aria-hidden>→</span>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
          <a href="#solutions" className="hover:text-primary">Solutions</a>
          <a href="#produits" className="hover:text-primary">Produits</a>
          <a href="#pourquoi" className="hover:text-primary">Pourquoi D.F.C.E.</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <a href={TEL} className="hidden text-sm font-semibold md:block">{PHONE}</a>
          <a href="#contact" className="rounded-sm bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90 sm:text-sm">
            Demander un devis
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-12 lg:pt-20">
        <div className="reveal lg:col-span-6 lg:pt-8">
          <p className="eyebrow">Casablanca · Depuis 1996</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Fournitures et équipements pour les professionnels de la confection
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            D.F.C.E. distribue des fournitures pour la confection, la chaussure, la maroquinerie et la tapisserie,
            ainsi que des bâches et tentes. Un interlocuteur unique pour vos besoins d'atelier.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteBtn />
            <a href="#produits" className="inline-flex items-center rounded-sm border border-foreground/20 px-6 py-3.5 text-sm font-semibold transition hover:border-foreground">
              Découvrir nos produits
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {["Confection", "Chaussure", "Maroquinerie", "Tapisserie", "Bâches & tentes"].map((x) => (
              <span key={x}>— {x}</span>
            ))}
          </div>
        </div>
        <div className="reveal relative lg:col-span-6" style={{ animationDelay: "0.15s" }}>
          <img src={hero} alt="Bobines de fil et rouleaux de tissu en atelier" width={1600} height={1104} className="aspect-[4/3] w-full rounded-sm object-cover lg:aspect-[5/6]" />
          <div className="absolute -bottom-6 left-6 rounded-sm bg-ink px-6 py-5 text-ink-foreground shadow-xl">
            <div className="font-display text-3xl font-extrabold">1996</div>
            <div className="text-xs uppercase tracking-widest opacity-70">Année de création</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-12">
        <p className="eyebrow md:col-span-3">À propos</p>
        <div className="md:col-span-9">
          <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
            Créée en 1996 et basée à Casablanca, <span className="text-primary">D.F.C.E. — Distribution de Fournitures de Confection et Équipements</span> accompagne les
            professionnels de la confection, de la chaussure, de la maroquinerie et de la tapisserie, et propose
            également des bâches et tentes.
          </p>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Solutions() {
  return (
    <section id="solutions" className="mx-auto max-w-7xl px-5 py-24">
      <SectionHead eyebrow="Nos solutions" title="Nos solutions pour les professionnels" sub="Une offre organisée autour des métiers que nous servons." />
      <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {solutions.map((s) => (
          <a key={s.t} href="#contact" className="group flex flex-col justify-between bg-card p-6 transition hover:bg-ink hover:text-ink-foreground">
            <span className="font-display text-sm font-bold text-primary group-hover:text-accent">{s.n}</span>
            <div className="mt-16">
              <h3 className="text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground group-hover:text-ink-foreground/70">{s.d}</p>
              <span className="mt-5 inline-block text-xs font-semibold uppercase tracking-wider">Demander un devis →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Families() {
  return (
    <section id="produits" className="bg-ink py-24 text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow !text-accent">Familles de produits</p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Nos principales familles de produits</h2>
          <p className="mt-4 opacity-70">
            Pour connaître les références disponibles, contactez-nous en précisant votre besoin.
          </p>
          <img src={accessories} alt="Fermetures à glissières, boutons et boucles" width={1024} height={1024} loading="lazy" className="mt-8 aspect-square w-full rounded-sm object-cover" />
        </div>
        <ul className="lg:col-span-7">
          {families.map((f, i) => (
            <li key={f}>
              <a href="#contact" className="group flex items-center justify-between border-b border-ink-foreground/15 py-6 transition hover:pl-3">
                <span className="flex items-baseline gap-5">
                  <span className="text-xs opacity-50">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl font-semibold sm:text-2xl">{f}</span>
                </span>
                <span className="text-accent opacity-0 transition group-hover:opacity-100">Devis →</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="pourquoi" className="mx-auto max-w-7xl px-5 py-24">
      <SectionHead eyebrow="Pourquoi nous" title="Pourquoi D.F.C.E. ?" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r) => (
          <div key={r.t} className="rounded-sm border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-primary">
            <div className="font-display text-4xl font-extrabold text-primary">{r.k}</div>
            <h3 className="mt-6 font-bold">{r.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{r.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Trades() {
  const items = [
    { t: "Confection", img: hero },
    { t: "Chaussure", img: leather },
    { t: "Maroquinerie", img: accessories },
    { t: "Bâches & tentes", img: tents },
  ];
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Secteurs" title="Les métiers que nous accompagnons" sub="Confection, chaussure, maroquinerie, tapisserie & ameublement, bâches et tentes." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <figure key={it.t} className="group relative overflow-hidden rounded-sm">
              <img src={it.img} alt={it.t} width={1024} height={1024} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16 font-display text-lg font-bold text-ink-foreground">
                {it.t}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Vous recherchez une fourniture spécifique ?</h2>
          <p className="mt-3 opacity-80">Décrivez votre besoin, notre équipe vous recontacte.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="rounded-sm bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5">Demander un devis →</a>
          <a href={TEL} className="rounded-sm border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold">☎ {PHONE}</a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const field = "w-full rounded-sm border border-input bg-card px-4 py-3 text-sm outline-none focus:border-primary";
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24">
      <SectionHead eyebrow="Contact" title="Demandez un devis ou un renseignement" />
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-sm border border-border bg-card p-7">
          {sent ? (
            <div className="py-16 text-center">
              <div className="font-display text-2xl font-bold">Merci, votre demande est prête.</div>
              <p className="mt-3 text-muted-foreground">Pour un traitement rapide, appelez-nous au <a className="font-semibold text-primary" href={TEL}>{PHONE}</a>.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Nom *" className={field} />
              <input placeholder="Société" className={field} />
              <input required type="tel" placeholder="Téléphone *" className={field} />
              <input type="email" placeholder="E-mail" className={field} />
              <select className={`${field} sm:col-span-2`} defaultValue="">
                <option value="" disabled>Votre besoin</option>
                {families.map((f) => <option key={f}>{f}</option>)}
                <option>Autre</option>
              </select>
              <textarea required rows={4} placeholder="Décrivez votre demande *" className={`${field} sm:col-span-2`} />
              <button type="submit" className="rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:col-span-2">
                Envoyer ma demande de devis
              </button>
            </form>
          )}
        </div>
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm bg-ink p-6 text-ink-foreground">
              <p className="text-xs uppercase tracking-widest opacity-60">Adresse</p>
              <p className="mt-2 font-semibold">{ADDRESS}</p>
            </div>
            <a href={TEL} className="rounded-sm bg-ink p-6 text-ink-foreground transition hover:bg-primary">
              <p className="text-xs uppercase tracking-widest opacity-60">Téléphone</p>
              <p className="mt-2 font-display text-2xl font-bold">{PHONE}</p>
            </a>
          </div>
          <iframe
            title="Carte D.F.C.E."
            src={`https://www.google.com/maps?q=${encodeURIComponent("4 rue d'Arcachon, Casablanca, Maroc")}&output=embed`}
            className="min-h-[320px] w-full flex-1 rounded-sm border border-border grayscale"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <Logo />
        <p>{ADDRESS} · {PHONE}</p>
        <p>© {new Date().getFullYear()} D.F.C.E.</p>
      </div>
    </footer>
  );
}

const chatAnswers: Record<string, string> = {
  "Fournitures de confection": "Nous proposons des accessoires de confection, boutons, boucles et fermetures à glissières. Précisez votre besoin via le formulaire ou appelez-nous.",
  "Fournitures pour chaussures": "Nous distribuons du matériel et des fournitures pour la chaussure. Décrivez votre demande, nous vous recontactons.",
  "Bâches & tentes": "Nous proposons des bâches et tentes pour les professionnels. Indiquez dimensions et usage dans votre demande de devis.",
  "Demander un devis": "Parfait ! Remplissez le formulaire de contact ou appelez le " + PHONE + ".",
};

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ me: boolean; t: string }[]>([
    { me: false, t: "Bonjour 👋 Comment pouvons-nous vous aider ?" },
  ]);
  const pick = (k: string) => {
    setMsgs((m) => [...m, { me: true, t: k }, { me: false, t: chatAnswers[k] ?? "" }]);
    if (k === "Demander un devis") document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="reveal mb-3 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-md border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
            <div>
              <p className="font-display font-bold">D.F.C.E.</p>
              <p className="text-xs opacity-60">Assistant fournitures</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="text-lg">×</button>
          </div>
          <div className="max-h-72 space-y-2 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-md px-3 py-2 ${m.me ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"}`}>{m.t}</div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border p-3">
            {Object.keys(chatAnswers).map((k) => (
              <button key={k} onClick={() => pick(k)} className="rounded-full border border-primary/40 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Ouvrir l'assistant"
        className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-xl text-ink-foreground shadow-xl transition hover:scale-105"
      >
        {open ? "×" : "💬"}
      </button>
    </div>
  );
}
