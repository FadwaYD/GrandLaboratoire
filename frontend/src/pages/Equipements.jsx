import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FileText,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import api from '../api.js';

// Appareils découpés dans la photo : EXACTEMENT tes coordonnées d'origine
const SPOTS = [
  { f: 'p0.png', cx: 93.83, ft: 53.31, h: 16.56, ar: 1.12, s: 1.81 },
  { f: 'p1.png', cx: 84.34, ft: 52.65, h: 10.6, ar: 1.375, s: 2.3 },
  { f: 'p2.png', cx: 26.42, ft: 53.64, h: 8.61, ar: 2.0, s: 1.94 },
  { f: 'p3.png', cx: 33.07, ft: 53.31, h: 10.6, ar: 1.0, s: 2.4 },
  { f: 'p4.png', cx: 38.53, ft: 53.31, h: 8.61, ar: 1.5, s: 2.4 },
  { f: 'p5.png', cx: 78.72, ft: 51.99, h: 7.95, ar: 1.208, s: 2.4 },
  { f: 'p6.png', cx: 20.81, ft: 54.97, h: 11.92, ar: 0.639, s: 2.4 },
  { f: 'p7.png', cx: 71.12, ft: 51.32, h: 5.96, ar: 1.389, s: 2.4 },
  { f: 'p8.png', cx: 98.97, ft: 53.31, h: 8.28, ar: 0.52, s: 2.4 },
];

const CENTER = { cx: 58.9, ft: 76 }; // Emplacement du milieu intact
const spring = { type: 'spring', stiffness: 85, damping: 17, mass: 0.9 };

export default function Equipements() {
  const [sp] = useSearchParams();
  const [items, setItems] = useState([]);
  const [sel, setSel] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [q, setQ] = useState(sp.get('q') || '');
  const [err, setErr] = useState('');

  useEffect(() => {
    const t = setTimeout(
      () =>
        api
          .get('/products', { params: { type: 'equipment', search: q } })
          .then((r) => {
            setErr('');
            setItems(r.data.slice(0, SPOTS.length));
            setSel(null);
          })
          .catch((e) => setErr(e.response?.data?.error || e.message)),
      200
    );
    return () => clearTimeout(t);
  }, [q]);

  const cur = sel != null ? items[sel] : null;
  const specs =
    (cur &&
      (typeof cur.technical_specs === 'string'
        ? JSON.parse(cur.technical_specs)
        : cur.technical_specs)) ||
    {};

  const handlePrev = () => {
    if (items.length === 0) return;
    setSel((prev) => (prev === null || prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (items.length === 0) return;
    setSel((prev) => (prev === null || prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-slate-50/70">
      {/* Barre supérieure : Titre + Recherche moderne */}
      <div className="border-b border-line bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-bordeaux-tint text-bordeaux">
              <Sparkles size={18} />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold text-ink">
                Laboratoire Virtuel Interactif
              </h1>
              <p className="text-xs text-slate2">
                Cliquez sur un automate dans la salle pour l'inspecter au centre
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate2"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filtrer par nom ou référence…"
              className="w-full rounded-xl border border-line bg-slate-50 py-2 pl-10 pr-9 text-sm text-ink transition focus:border-bordeaux focus:bg-white focus:outline-none focus:ring-2 focus:ring-bordeaux/15"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate2 hover:bg-slate-200/70 hover:text-ink"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {err && (
        <div className="border-b border-bordeaux/20 bg-bordeaux-tint px-4 py-2.5 text-center text-sm font-medium text-bordeaux">
          Erreur : {err}
        </div>
      )}

      {/* Scène Interactive du Laboratoire */}
      <section className="mx-auto w-full max-w-[1400px] px-0 sm:px-6 sm:pt-6">
        <div
          className="relative w-full overflow-hidden bg-cover bg-center shadow-2xl shadow-slate-900/15 sm:rounded-2xl sm:border sm:border-line"
          style={{
            backgroundImage: 'url(/lab-bg.jpg)',
            aspectRatio: '1264/604',
          }}
        >
          {/* Voile sombre doux (Spotlight) quand un appareil est sélectionné au centre */}
          <div
            onClick={() => setSel(null)}
            className={`absolute inset-0 z-20 transition-all duration-500 ${
              cur
                ? 'cursor-pointer bg-slate-950/45 backdrop-blur-[1.5px]'
                : 'pointer-events-none bg-transparent'
            }`}
          />

          {/* Halo lumineux au sol au centre quand un appareil y arrive */}
          <AnimatePresence>
            {cur && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.4 }}
                style={{ left: CENTER.cx + '%', top: CENTER.ft + '%' }}
                className="pointer-events-none absolute z-20 h-12 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-xl"
              />
            )}
          </AnimatePresence>

          {/* En-tête flottant au-dessus du centre (Nom + Marque de l'appareil sélectionné) */}
          <div
            className="pointer-events-none absolute top-[4%] z-40 w-[90%] max-w-xl -translate-x-1/2 text-center"
            style={{ left: CENTER.cx + '%' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={cur?.id ?? 'none'}
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                {cur ? (
                  <div className="pointer-events-auto inline-flex flex-col items-center rounded-2xl border border-white/40 bg-white/95 px-5 py-2.5 shadow-xl backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-bordeaux px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                        {cur.partner}
                      </span>
                      <span className="text-xs font-medium text-slate2">
                        {cur.category}
                      </span>
                    </div>
                    <h2 className="mt-1 font-display text-lg font-extrabold text-ink sm:text-2xl lg:text-3xl">
                      {cur.name}
                    </h2>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/90 px-4 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur-md sm:text-sm">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bordeaux opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bordeaux" />
                    </span>
                    Cliquez sur un appareil du laboratoire
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bouton Fermer (Remettre l'appareil à sa place) */}
          <AnimatePresence>
            {cur && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setSel(null)}
                title="Remettre à sa place"
                className="absolute right-4 top-4 z-40 flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-bordeaux"
              >
                <X size={14} />
                <span className="hidden sm:inline">Replacer</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Flèches Précédent / Suivant sur la scène */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Appareil précédent"
                className="absolute left-3 top-1/2 z-40 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/85 text-ink shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-bordeaux hover:text-white sm:h-11 sm:w-11"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Appareil suivant"
                className="absolute right-3 top-1/2 z-40 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/85 text-ink shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-bordeaux hover:text-white sm:h-11 sm:w-11"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Les 9 appareils existants de la photo (SPOTS) */}
          {SPOTS.map((s, i) => {
            const on = sel === i;
            const ok = i < items.length;
            const isHovered = hovered === i;
            const t = on
              ? { left: CENTER.cx, top: CENTER.ft, scale: s.s }
              : { left: s.cx, top: s.ft, scale: isHovered && ok ? 1.05 : 1 };

            return (
              <motion.button
                key={i}
                type="button"
                disabled={!ok || on}
                onClick={() => setSel(i)}
                onMouseEnter={() => ok && setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                title={items[i]?.name}
                aria-label={items[i] ? 'Afficher ' + items[i].name : undefined}
                style={{
                  position: 'absolute',
                  height: s.h + '%',
                  aspectRatio: s.ar,
                  x: '-50%',
                  y: '-100%',
                  transformOrigin: '50% 100%',
                  zIndex: on ? 30 : isHovered ? 25 : 10,
                  padding: 0,
                  border: 0,
                  background: 'none',
                }}
                initial={false}
                animate={{
                  left: t.left + '%',
                  top: t.top + '%',
                  scale: t.scale,
                }}
                transition={spring}
                className={`group focus:outline-none ${
                  ok && !on
                    ? 'cursor-pointer [filter:drop-shadow(0_4px_6px_rgba(0,0,0,0.25))] hover:[filter:drop-shadow(0_0_12px_rgba(122,28,36,0.85))]'
                    : on
                    ? 'cursor-default [filter:drop-shadow(0_20px_25px_rgba(0,0,0,0.55))]'
                    : 'cursor-default opacity-80'
                }`}
              >
                {/* Point indicateur discret sur chaque appareil disponible */}
                {ok && !on && (
                  <span className="pointer-events-none absolute -top-2 left-1/2 z-20 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bordeaux opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full border border-white bg-bordeaux" />
                  </span>
                )}

                {/* Tooltip au survol (Hover) */}
                {ok && !on && isHovered && (
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">
                    {items[i].name}
                  </span>
                )}

                <img
                  src={'/machines/' + s.f}
                  alt={items[i]?.name || ''}
                  draggable="false"
                  className="h-full w-full select-none object-contain"
                />
              </motion.button>
            );
          })}
        </div>

        {/* Barre de sélection rapide sous la photo (Pills cliquables) */}
        {items.length > 0 && (
          <div className="mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-2 sm:px-0">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-slate2">
              Accès rapide :
            </span>
            {items.map((item, idx) => {
              const active = sel === idx;
              return (
                <button
                  key={item.id || idx}
                  type="button"
                  onClick={() => setSel(active ? null : idx)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'bg-bordeaux text-white shadow-md shadow-bordeaux/25'
                      : 'border border-line bg-white text-ink hover:border-bordeaux/40 hover:bg-bordeaux-tint/40'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Fiche Technique Détaillée de l'appareil sélectionné */}
      <AnimatePresence mode="wait">
        {cur && (
          <motion.section
            key={cur.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-slate-900/5">
              <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
                {/* Colonne Gauche : Description & Actions */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-bordeaux px-3 py-1 text-xs font-semibold text-white">
                        {cur.category}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate2">
                        Réf. {cur.reference}
                      </span>
                      <span className="rounded-full bg-bordeaux-tint px-3 py-1 text-xs font-semibold text-bordeaux">
                        {cur.partner}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      {cur.name}
                    </h2>

                    <p className="mt-4 text-sm leading-relaxed text-slate2 sm:text-base">
                      {cur.full_description || cur.short_description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                    {cur.pdf_url && (
                      <a
                        href={cur.pdf_url}
                        download
                        className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                      >
                        <Download size={16} />
                        Fiche technique PDF
                      </a>
                    )}
                    <Link
                      to={'/contact?produit=' + encodeURIComponent(cur.name)}
                      className="inline-flex items-center gap-2 rounded-xl bg-bordeaux px-5 py-3 text-sm font-semibold text-white shadow-md shadow-bordeaux/20 transition hover:bg-bordeaux-soft"
                    >
                      Demander un devis
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>

                {/* Colonne Droite : Caractéristiques Techniques */}
                <div className="lg:col-span-6">
                  <div className="rounded-xl border border-line bg-slate-50/70 p-5">
                    <div className="mb-4 flex items-center gap-2 text-sm font-bold text-ink">
                      <SlidersHorizontal size={16} className="text-bordeaux" />
                      Spécifications techniques
                    </div>

                    {Object.keys(specs).length > 0 ? (
                      <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white text-sm">
                        {Object.entries(specs).map(([k, v]) => (
                          <div
                            key={k}
                            className="grid grid-cols-5 gap-2 px-4 py-3 transition hover:bg-slate-50"
                          >
                            <span className="col-span-2 font-semibold text-ink">
                              {k}
                            </span>
                            <span className="col-span-3 text-slate2">
                              {String(v)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 rounded-lg border border-dashed border-line bg-white p-6 text-sm text-slate2">
                        <FileText size={16} />
                        Spécifications disponibles sur demande ou via la fiche PDF.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}