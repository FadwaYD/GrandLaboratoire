import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Menu, X, MapPin, Mail, MessageCircle, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import Home from './pages/Home.jsx';
import Equipements from './pages/Equipements.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';

const links = [
  ['/', 'Accueil'],
  ['/equipements', 'Équipements & Réactifs'],
  ['/contact', 'Contact & Devis'],
];

const TEL = '+212 522 441 783';
const WA = '212661514673';
const EMAIL = 'contact@grandlaboratoire.com';

function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/50 text-ink selection:bg-bordeaux selection:text-white">
      
      {/* Topbar Institutionnelle (Masquée sur mobile) */}
      <div className="hidden border-b border-line/60 bg-slate-900 py-2 text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-bordeaux-soft" />
              Partenaire des laboratoires d'analyses médicales depuis 1990
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Clock size={13} />
              Lun - Ven : 08h30 - 18h00
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-1.5 transition hover:text-white">
              <Mail size={13} />
              {EMAIL}
            </a>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-bordeaux-soft" />
              Belvédère, Casablanca
            </span>
          </div>
        </div>
      </div>

      {/* En-tête Principal */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-line/80 bg-white/95 py-2.5 shadow-md shadow-slate-900/5 backdrop-blur-md'
            : 'border-b border-line bg-white py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3.5">
            <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-bordeaux to-bordeaux-soft font-display text-lg font-bold text-white shadow-sm shadow-bordeaux/25 transition-transform duration-300 group-hover:scale-105">
              GL
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                GRAND LABORATOIRE
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-slate2">
                Diagnostic In Vitro · Maroc
              </span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden items-center gap-1.5 rounded-full border border-line/70 bg-slate-50/80 p-1 md:flex">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-bordeaux text-white shadow-sm'
                      : 'text-slate2 hover:bg-white hover:text-ink'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Actions Droite */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${TEL.replace(/\s/g, '')}`}
              className="hidden items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-bordeaux hover:shadow-md sm:inline-flex"
            >
              <Phone size={15} className="text-bordeaux-soft group-hover:text-white" />
              <span>{TEL}</span>
            </a>

            {/* Bouton Menu Mobile */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-slate-50 text-ink transition hover:bg-slate-100 md:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Drawer Mobile */}
        {open && (
          <div className="border-t border-line bg-white px-4 pb-6 pt-4 shadow-xl md:hidden">
            <nav className="space-y-1.5">
              {links.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-bordeaux-tint text-bordeaux'
                        : 'text-ink hover:bg-slate-50'
                    }`
                  }
                >
                  {label}
                  <ArrowUpRight size={16} className="opacity-50" />
                </NavLink>
              ))}
            </nav>
            <div className="mt-5 border-t border-line pt-4">
              <a
                href={`tel:${TEL.replace(/\s/g, '')}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-bordeaux py-3 text-sm font-semibold text-white shadow-sm"
              >
                <Phone size={16} />
                Appeler le {TEL}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Contenu Principal */}
      <main className="flex-1">{children}</main>

      {/* Bouton WhatsApp Flottant Amélioré */}
      <a
        href={`https://wa.me/${WA}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactez-nous sur WhatsApp"
        className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-bordeaux p-3.5 text-white shadow-2xl shadow-bordeaux/30 transition-all duration-300 hover:scale-105 hover:bg-bordeaux-soft sm:pr-5"
      >
        <div className="relative grid h-8 w-8 place-items-center rounded-full bg-white/15">
          <MessageCircle size={20} />
          <span className="absolute right-0 top-0 h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400" />
          <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="hidden text-left sm:block">
          <span className="block text-[10px] font-medium uppercase tracking-wider text-white/80">
            Assistance Directe
          </span>
          <span className="block text-xs font-bold">WhatsApp Pro</span>
        </div>
      </a>

      {/* Pied de page (Footer) */}
      <footer className="mt-24 border-t border-slate-800 bg-ink text-slate-300">
        {/* Bandeau supérieur du footer */}
        <div className="border-b border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Besoin d'un devis ou d'une démonstration technique ?
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Notre équipe d'ingénieurs biomédicaux vous accompagne partout au Maroc.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-bordeaux px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-bordeaux/20 transition hover:bg-bordeaux-soft"
            >
              Contacter notre équipe
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Colonnes principales */}
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
          {/* Colonne Marque */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-bordeaux font-display font-bold text-white">
                GL
              </span>
              <div>
                <span className="block font-display text-lg font-bold text-white">
                  GRAND LABORATOIRE
                </span>
                <span className="block text-xs text-slate-400">Excellence & Fiabilité depuis 1990</span>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              Importation et distribution d’automates, de réactifs et de consommables de diagnostic in vitro pour les laboratoires d’analyses médicales, avec installation, formation continue et service après-vente réactif.
            </p>
          </div>

          {/* Colonne Navigation */}
          <div className="lg:col-span-3">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              {links.map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="inline-flex items-center gap-1.5 text-slate-400 transition hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-bordeaux" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne Coordonnées */}
          <div className="lg:col-span-4">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Siège & Contact
            </p>
            <div className="space-y-3.5 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-bordeaux-soft" />
                <span>
                  Résidence Oum El Koraa, Rue de Lille, N°46, Belvédère, Casablanca, Maroc
                </span>
              </div>
              <a
                href={`tel:${TEL.replace(/\s/g, '')}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-bordeaux-soft" />
                <span>{TEL}</span>
              </a>
              <a
                href={`https://wa.me/${WA}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MessageCircle size={18} className="shrink-0 text-bordeaux-soft" />
                <span>+212 661 514 673 (WhatsApp)</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail size={18} className="shrink-0 text-bordeaux-soft" />
                <span>{EMAIL}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 bg-black/20 py-5">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
            <p>© {new Date().getFullYear()} GRAND LABORATOIRE — Tous droits réservés.</p>
            <div className="flex gap-4">
              <Link to="/contact" className="transition hover:text-slate-300">
                Mentions légales
              </Link>
              <span>·</span>
              <Link to="/contact" className="transition hover:text-slate-300">
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return <Admin />;
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipements" element={<Equipements />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  );
}