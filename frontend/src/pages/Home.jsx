import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Wrench,
  GraduationCap,
  Truck,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  Microscope,
  Sparkles,
} from 'lucide-react';

const PHOTO = '/lab-bg.jpg';

const stats = [
  ['+35 ans', 'd’expertise depuis 1990'],
  ['+500', 'laboratoires équipés au Maroc'],
  ['7', 'partenaires internationaux'],
  ['SAV', 'réactif, sur site'],
];

const domains = [
  ['Biochimie', 'Automates et réactifs pour le bilan courant.', '20% 58%'],
  ['Hématologie', 'Numération et formule sanguine.', '92% 48%'],
  ['Immunologie', 'Dosages CLIA et ELISA.', '78% 52%'],
  ['Coagulation', 'Hémostase et suivi des traitements.', '36% 58%'],
  ['Ionogramme', 'Électrolytes et gaz du sang.', '62% 42%'],
  ['Microbiologie & consommables', 'Milieux, tubes, pipettes et petit matériel.', '6% 66%'],
];

const partners = [
  'DIASYS',
  'SNIBE',
  'LIFOTRONIC',
  'MEDCAPTAIN',
  'NIHON KOHDEN',
  'MEDICA',
  'ERBA',
];

const promises = [
  [
    Wrench,
    'Installation et maintenance',
    'Mise en service sur site, maintenance préventive et curative.',
  ],
  [
    GraduationCap,
    'Formation',
    'Biologistes et techniciens formés sur chaque automate.',
  ],
  [
    Truck,
    'Approvisionnement continu',
    'Réactifs et consommables livrés selon votre rythme.',
  ],
  [
    ShieldCheck,
    'Conformité',
    'Produits de fabricants certifiés, documentation fournie.',
  ],
];

export default function Home() {
  return (
    <div className="bg-slate-50/40">
      {/* 1. HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-ink">
        {/* Image de fond & dégradé riche */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center opacity-45 mix-blend-luminosity"
          style={{ backgroundImage: `url(${PHOTO})` }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-ink/90 to-bordeaux/90" />
        {/* Halo décoratif bordeaux */}
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-bordeaux/40 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-44 pt-16 sm:px-6 md:pb-52 md:pt-24 lg:grid-cols-12">
          {/* Colonne Gauche : Texte */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md">
              <Sparkles size={14} className="text-bordeaux-soft" />
              Diagnostic In Vitro · Depuis 1990
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Le diagnostic in vitro, de l’automate au réactif, pour les{' '}
              <span className="text-bordeaux-soft">laboratoires marocains</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Depuis 1990, nous importons, installons et assurons le suivi des
              équipements de laboratoire d’analyses médicales partout au Maroc.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/equipements"
                className="inline-flex items-center gap-2 rounded-xl bg-bordeaux px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-bordeaux/30 transition hover:bg-bordeaux-soft"
              >
                Explorer le laboratoire virtuel
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink"
              >
                Nous contacter
              </Link>
            </div>
          </div>

          {/* Colonne Droite : Carte Aperçu du Laboratoire (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <Link
              to="/equipements"
              className="group relative block overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md transition hover:border-white/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <img
                  src={PHOTO}
                  alt="Salle d'équipements de laboratoire"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div>
                    <p className="text-xs font-medium text-white/80">
                      Visite interactive
                    </p>
                    <p className="font-display text-sm font-bold">
                      Découvrir nos automates en 360°
                    </p>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-bordeaux text-white transition group-hover:scale-110">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CHIFFRES CLÉS (Chevauchement Hero) */}
      <section className="relative z-10 mx-auto -mt-28 max-w-6xl px-4 sm:px-6 md:-mt-32">
        <div className="grid grid-cols-2 divide-y divide-line rounded-2xl border border-line bg-white shadow-2xl shadow-slate-900/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          {stats.map(([num, label]) => (
            <div
              key={num}
              className="group p-6 transition hover:bg-slate-50/80 sm:p-8"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-bordeaux sm:text-4xl">
                {num}
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate2 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRÉSENTATION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:gap-16">
        {/* Image recadrée avec badge flottant */}
        <div className="relative lg:col-span-6">
          <div
            className="aspect-[4/3] w-full rounded-2xl bg-cover shadow-2xl shadow-slate-900/10 ring-1 ring-line"
            style={{
              backgroundImage: `url(${PHOTO})`,
              backgroundSize: '220%',
              backgroundPosition: '30% 55%',
            }}
            role="img"
            aria-label="Paillasse d’un laboratoire d’analyses médicales"
          />
          {/* Badge flottant */}
          <div className="absolute -bottom-6 right-4 hidden items-center gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-xl sm:flex md:-right-6">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-bordeaux text-white">
              <Microscope size={24} />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-ink">
                Support Technique Dédié
              </p>
              <p className="text-xs text-slate2">
                Ingénieurs biomédicaux certifiés
              </p>
            </div>
          </div>
        </div>

        {/* Texte */}
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-bordeaux">
            À propos de Grand Laboratoire
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            Un partenaire technique, pas seulement un fournisseur
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate2">
            GRAND LABORATOIRE importe et distribue des automates, des
            équipements, des consommables et des réactifs de diagnostic in
            vitro. Nos techniciens installent le matériel, forment vos équipes
            et restent joignables quand un résultat ne peut pas attendre.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm font-medium text-ink">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="shrink-0 text-bordeaux" />
              Installation clé en main et validation de méthodes
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="shrink-0 text-bordeaux" />
              Stock permanent de réactifs et consommables à Casablanca
            </li>
          </ul>

          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-bordeaux"
            >
              Parler à un spécialiste
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. DOMAINES D'ACTIVITÉ */}
      <section className="border-y border-line bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-bordeaux">
                Spécialités
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Nos domaines d’activité
              </h2>
              <p className="mt-2 max-w-xl text-slate2">
                Chaque spécialité du laboratoire, avec les équipements et
                réactifs adaptés.
              </p>
            </div>
            <Link
              to="/equipements"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-bordeaux transition hover:text-bordeaux-soft"
            >
              Voir tous les équipements
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map(([name, desc, pos]) => (
              <Link
                key={name}
                to={'/equipements?q=' + encodeURIComponent(name.split(' ')[0])}
                className="group relative flex h-72 flex-col justify-between overflow-hidden rounded-2xl p-6 text-white shadow-md ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="absolute inset-0 bg-cover transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${PHOTO})`,
                    backgroundSize: '320%',
                    backgroundPosition: pos,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/50 to-ink/10 transition duration-300 group-hover:from-bordeaux/95 group-hover:via-bordeaux/50" />

                {/* Icône flèche en haut à droite */}
                <div className="relative flex justify-end">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md transition duration-300 group-hover:bg-white group-hover:text-bordeaux">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                {/* Texte en bas */}
                <div className="relative">
                  <h3 className="font-display text-xl font-bold">{name}</h3>
                  <p className="mt-1.5 text-sm text-white/85">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ENGAGEMENTS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-bordeaux">
            Nos engagements
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Ce que nous faisons pour votre laboratoire
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(([Icon, title, desc], idx) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-bordeaux/40 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-bordeaux-tint text-bordeaux transition group-hover:bg-bordeaux group-hover:text-white">
                  <Icon size={22} />
                </span>
                <span className="font-display text-xs font-bold text-slate-300">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate2">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. PARTENAIRES */}
      <section className="border-t border-line bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-bordeaux">
            Marques & Constructeurs
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Les fabricants que nous distribuons
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate2">
            Cliquez sur un fabricant pour filtrer directement ses équipements
            dans notre catalogue.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3.5">
            {partners.map((p) => (
              <Link
                key={p}
                to={'/equipements?q=' + encodeURIComponent(p.split(' ')[0])}
                className="group inline-flex items-center gap-2 rounded-xl border border-line bg-slate-50 px-6 py-4 font-display text-sm font-bold tracking-wide text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-bordeaux hover:bg-bordeaux-tint hover:text-bordeaux"
              >
                {p}
                <ArrowUpRight
                  size={15}
                  className="opacity-40 transition group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPEL À L'ACTION (CTA) */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-bordeaux to-bordeaux-soft px-6 py-12 shadow-2xl shadow-bordeaux/25 sm:px-12 md:py-16">
          {/* Motif décoratif discret */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
                Un équipement à choisir ou à remplacer ?
              </h2>
              <p className="mt-2.5 text-sm text-white/85 sm:text-base">
                Casablanca, Belvédère · +212 522 441 783 · WhatsApp +212 661
                514 673
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5">
              <a
                href="tel:+212522441783"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-bordeaux shadow-lg transition hover:bg-slate-50"
              >
                <Phone size={17} />
                Appeler maintenant
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-bordeaux"
              >
                Écrire un message
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}