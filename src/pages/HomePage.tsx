import { useState } from 'react';
import { PageRoute } from '../types';
import { COMPANY_INFO, trackConversion } from '../data/config';
import { SERVICES } from '../data/servicesData';
import { MELBOURNE_SUBURBS } from '../data/suburbsData';
import { REVIEWS } from '../data/reviewsData';
import { FAQS } from '../data/faqsData';
import { getServiceRouteFromId } from '../utils/routes';
import NavLink from '../components/ui/NavLink';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';
import QuoteCalculator from '../components/quote/QuoteCalculator';
import WhatsAppIcon from '../components/ui/WhatsAppIcon';
import {
  Phone,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Leaf,
  Calendar,
  Clock,
  ChevronDown,
  MapPin,
  ExternalLink,
  Building2
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (route: PageRoute, params?: any) => void;
  onOpenQuoteModal: (service?: string) => void;
  dynamicServiceId?: string | null;
}

const SERVICE_QUERY_MAP: Record<string, string> = {
  sofa: 'sofa-cleaning',
  couch: 'sofa-cleaning',
  'sofa-cleaning': 'sofa-cleaning',
  'couch-cleaning': 'sofa-cleaning',
  carpet: 'carpet-cleaning',
  'carpet-cleaning': 'carpet-cleaning',
  upholstery: 'upholstery-cleaning',
  'upholstery-cleaning': 'upholstery-cleaning',
  mattress: 'mattress-cleaning',
  'mattress-cleaning': 'mattress-cleaning',
  blind: 'blind-cleaning',
  blinds: 'blind-cleaning',
  'blind-cleaning': 'blind-cleaning',
  rug: 'rug-cleaning',
  rugs: 'rug-cleaning',
  'rug-cleaning': 'rug-cleaning',
  office: 'office-cleaning',
  commercial: 'office-cleaning',
  'office-cleaning': 'office-cleaning'
};

export default function HomePage({ onNavigate, onOpenQuoteModal, dynamicServiceId }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  const normalizedQuery = dynamicServiceId?.toLowerCase().trim() || '';
  const mappedServiceId = normalizedQuery ? SERVICE_QUERY_MAP[normalizedQuery] : undefined;
  const heroService = mappedServiceId ? SERVICES.find(s => s.id === mappedServiceId) || null : null;

  const heroImage = heroService ? heroService.bannerImage : '/images/carpet-cleaning.webp';
  const heroAlt = heroService
    ? (heroService.bannerAlt || `${heroService.title} in Melbourne`)
    : 'Freshly steam-cleaned carpet in a bright Melbourne home by STEAMORA Cleaning';

  const handlePhoneClick = () => {
    trackConversion('phone_call_click', 'Hero Call Click');
  };

  return (
    <div className="space-y-24 sm:space-y-32 pb-16">
      {/* HERO SECTION */}
      <section className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-teal-200/40 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-20 right-1/4 w-[450px] h-[450px] bg-sky-200/40 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Trust Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-md shadow-slate-900/10">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span className="text-slate-200">
                  Residential &amp; Commercial Steam Cleaning Across Melbourne
                </span>
              </div>

              {/* Headlines — Single semantic H1 per page */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.08]">
                  {heroService ? (
                    <>
                      Professional {heroService.shortTitle} in{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-600">
                        Melbourne
                      </span>
                    </>
                  ) : (
                    <>
                      Professional Steam Cleaning in{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-600">
                        Melbourne
                      </span>
                    </>
                  )}
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-slate-800 font-['Outfit']">
                  {heroService ? heroService.tagline : COMPANY_INFO.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {heroService
                  ? heroService.heroDescription
                  : 'Deep hot-water extraction for carpets, couches, upholstery, mattresses, rugs, blinds and commercial offices across Greater Melbourne. Transparent rates and flexible scheduling.'}
              </p>

              {/* Prominent Conversion CTAs: Get a Free Quote, Book Now, Call Now */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => onOpenQuoteModal(heroService?.id)}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-teal-600 hover:bg-teal-500 active:bg-teal-700 text-white font-extrabold text-base shadow-xl shadow-teal-600/25 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>{heroService ? `Get Free ${heroService.shortTitle} Quote` : 'Get a Free Quote'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <NavLink
                  route="book-online"
                  onNavigate={onNavigate}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-teal-500 font-extrabold text-base shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5 text-teal-600" />
                  <span>Book Now</span>
                </NavLink>

                <a
                  href={`tel:${COMPANY_INFO.phoneTel}`}
                  onClick={handlePhoneClick}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base shadow-xl shadow-slate-900/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>Call Now: {COMPANY_INFO.phone}</span>
                </a>
              </div>

              {/* Trust Indicators Checklist */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200/80 text-xs font-semibold text-slate-700 text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Homes &amp; Offices</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Low-Residue Care</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>End-of-Lease Receipts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Greater Melbourne</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
                  <img
                    src={heroImage}
                    alt={heroAlt}
                    width={1200}
                    height={670}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-[380px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-white/40 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500">
                        Melbourne Service
                      </div>
                      <div className="text-xs font-extrabold text-slate-900">
                        Flexible 7-Day Scheduling
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 text-white border border-slate-700/70 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">
                          Clear Upfront Quotes
                        </div>
                        <div className="text-[11px] text-slate-300">
                          Itemised receipts for rentals &amp; offices
                        </div>
                      </div>
                    </div>
                    <NavLink
                      route="book-online"
                      onNavigate={onNavigate}
                      className="px-3.5 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl font-bold text-xs shrink-0"
                    >
                      Book
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
            The Steamora Approach
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            Why Melbourne Chooses Steamora
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Practical, thorough steam cleaning built around careful fabric handling, clear communication, and reliable scheduling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/5 hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Tailored Fabric Care
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every carpet, rug, and lounge is checked before treatment so cleaning solutions and moisture levels suit the material.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/5 hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-6">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Deep Extraction
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Hot-water extraction flushes trapped soil, grit, and everyday spills from deep within fibres rather than just the surface.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/5 hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
              <Leaf className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Family-Conscious Clean
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Low-residue cleaning options selected with homes, children, pets, and indoor workplaces in mind.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/5 hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Convenient Scheduling
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Simple online quote requests, flexible arrival windows, and after-hours commercial options by arrangement.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
              What We Clean
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
              Our Melbourne Cleaning Services
            </h2>
            <p className="text-slate-600 text-base mt-1 max-w-xl">
              Explore dedicated pages for residential carpet, couch, upholstery, mattress, rug, blind, and commercial office cleaning.
            </p>
          </div>

          <NavLink
            route="services"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 hover:text-teal-700 group"
          >
            <span>View All Services &amp; Rates</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg shadow-slate-900/5 flex flex-col group hover:shadow-xl transition-all duration-300"
            >
              <NavLink
                route={getServiceRouteFromId(srv.id)}
                onNavigate={onNavigate}
                className="relative h-56 overflow-hidden bg-slate-900 block"
              >
                <img
                  src={srv.bannerImage}
                  alt={srv.bannerAlt || srv.title}
                  width={1200}
                  height={670}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 shadow-md">
                    {srv.startingPrice}
                  </span>
                </div>
                {srv.badge && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-600 text-white shadow-md">
                      {srv.badge}
                    </span>
                  </div>
                )}
              </NavLink>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    <NavLink route={getServiceRouteFromId(srv.id)} onNavigate={onNavigate}>
                      {srv.shortTitle}
                    </NavLink>
                  </h3>
                  <p className="text-xs font-semibold text-teal-700 mt-0.5">
                    {srv.tagline}
                  </p>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                    {srv.heroDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <NavLink
                    route={getServiceRouteFromId(srv.id)}
                    onNavigate={onNavigate}
                    className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 group/btn"
                  >
                    <span>Learn More</span>
                    <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                  </NavLink>

                  <button
                    onClick={() => onOpenQuoteModal(srv.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMMERCIAL & OFFICE CLEANING SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider border border-teal-500/30 w-fit">
              <Building2 className="w-3.5 h-3.5" />
              <span>Commercial &amp; Workplace Cleaning</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Office Carpet &amp; Seating Cleaning Across Melbourne
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Keep Melbourne corporate offices, boardrooms, co-working spaces, and retail showrooms spotless with minimal disruption. We arrange evening and weekend cleaning for carpet tiles, walkways, ergonomic chairs, and reception lounges.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>After-hours &amp; weekend options</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Commercial carpet tile extraction</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Office chairs &amp; breakout lounges</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Custom quotes &amp; itemised invoices</span>
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <NavLink
                route="service-office"
                onNavigate={onNavigate}
                className="px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm rounded-2xl transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Office Cleaning</span>
                <ArrowRight className="w-4 h-4" />
              </NavLink>
              <button
                onClick={() => onOpenQuoteModal('office-cleaning')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-2xl border border-white/20 transition-colors cursor-pointer"
              >
                Request Commercial Quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px]">
            <img
              src="/images/office-cleaning.webp"
              alt="Freshly steam-cleaned modern office carpet tiles and boardroom in Melbourne CBD"
              width={1200}
              height={670}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* BEFORE AND AFTER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
            Visual Comparison
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            See the Steamora Difference
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Drag the interactive slider below to compare carpet, sofa, upholstery, mattress, and blind cleaning results.
          </p>
        </div>

        <BeforeAfterSlider />
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 lg:p-16 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase font-bold tracking-widest text-teal-300 bg-teal-500/20 px-3.5 py-1 rounded-full border border-teal-500/30">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
              Professional Cleaning Made Simple
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              From quote request to freshly cleaned floors and furniture in three easy steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-slate-800/60 rounded-2xl p-8 border border-slate-700 relative">
              <div className="w-12 h-12 rounded-xl bg-teal-400 text-slate-950 font-extrabold text-lg flex items-center justify-center mb-6">
                01
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-1">
                Step 1
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Request a Quote
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tell us what needs cleaning via our online quote calculator, contact form, WhatsApp, or phone call.
              </p>
            </div>

            <div className="bg-slate-800/60 rounded-2xl p-8 border border-slate-700 relative">
              <div className="w-12 h-12 rounded-xl bg-teal-400 text-slate-950 font-extrabold text-lg flex items-center justify-center mb-6">
                02
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-1">
                Step 2
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Choose Your Time
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Pick a convenient residential window or arrange after-hours commercial office scheduling.
              </p>
            </div>

            <div className="bg-slate-800/60 rounded-2xl p-8 border border-slate-700 relative">
              <div className="w-12 h-12 rounded-xl bg-teal-400 text-slate-950 font-extrabold text-lg flex items-center justify-center mb-6">
                03
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-1">
                Step 3
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Enjoy a Fresher Space
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our team completes the deep clean and shares simple airflow tips plus an itemised receipt.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <NavLink
              route="book-online"
              onNavigate={onNavigate}
              className="px-8 py-4 bg-teal-400 hover:bg-teal-300 text-slate-950 font-extrabold text-sm rounded-2xl shadow-xl shadow-teal-400/20 transition-all uppercase tracking-wide inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </NavLink>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
            Local Melbourne Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            Proudly Serving Melbourne
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Serving Melbourne CBD, inner suburbs, bayside, and surrounding Greater Melbourne neighbourhoods.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {MELBOURNE_SUBURBS.slice(0, 8).map((sub) => (
            <NavLink
              key={sub.slug}
              route="suburb-detail"
              param={sub.slug}
              onNavigate={onNavigate}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-teal-500/60 shadow-sm hover:shadow-md transition-all text-left group block"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-teal-600">{sub.postcode}</span>
                <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 transition-colors" />
              </div>
              <h3 className="font-bold text-slate-900 text-base group-hover:text-teal-700 transition-colors">
                {sub.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {sub.shortDescription}
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-600 group-hover:text-teal-600">
                <span>View Area Info</span>
                <span>→</span>
              </div>
            </NavLink>
          ))}
        </div>

        <div className="text-center mt-8">
          <NavLink
            route="service-areas"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 hover:text-teal-700"
          >
            <span>Explore Melbourne Service Areas</span>
            <span>→</span>
          </NavLink>
        </div>
      </section>

      {/* REVIEWS SECTION (existing visible testimonials preserved) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
              Customer Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
              What Melbourne Customers Say
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <NavLink
              route="reviews"
              onNavigate={onNavigate}
              className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs"
            >
              See More Reviews
            </NavLink>
            <a
              href={COMPANY_INFO.social.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5"
            >
              <span>Write Google Review</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-lg shadow-slate-900/5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 text-sm" aria-label={`${rev.rating} out of 5 stars`}>
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span className="text-[11px] text-slate-600 font-medium">
                    {rev.date}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{rev.content}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {rev.avatarUrl && (
                    <img
                      src={rev.avatarUrl}
                      alt={`${rev.author} from ${rev.location}`}
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                  )}
                  <div>
                    <div className="font-bold text-xs text-slate-900">{rev.author}</div>
                    <div className="text-[11px] text-slate-600">{rev.location}</div>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                  {rev.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ONLINE QUOTE FORM */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <QuoteCalculator />
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Answers about steam cleaning rates, drying times, end-of-lease receipts, and Melbourne office cleaning.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.slice(0, 6).map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-slate-900 text-base hover:text-teal-600 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-teal-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-150">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <NavLink
            route="faq"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 hover:text-teal-700"
          >
            <span>Read All Frequently Asked Questions</span>
            <span>→</span>
          </NavLink>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 rounded-3xl p-8 sm:p-14 lg:p-16 text-center text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-teal-300 bg-teal-500/20 px-4 py-1.5 rounded-full border border-teal-500/30">
              Melbourne Residential &amp; Commercial
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready for a Fresher, Cleaner Space?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Request a free quote, book your preferred time online, or speak directly with our Melbourne team today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-slate-950 font-extrabold text-base rounded-2xl shadow-xl shadow-teal-500/30 transition-all uppercase tracking-wide cursor-pointer"
              >
                Get a Free Quote
              </button>

              <NavLink
                route="book-online"
                onNavigate={onNavigate}
                className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-base rounded-2xl border border-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-teal-300" />
                <span>Book Now</span>
              </NavLink>

              <a
                href={`tel:${COMPANY_INFO.phoneTel}`}
                onClick={handlePhoneClick}
                className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-base rounded-2xl border border-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-teal-300" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>

              <NavLink
                route="inquiry"
                onNavigate={onNavigate}
                className="w-full sm:w-auto px-6 py-4 bg-[#25D366] hover:bg-[#1EBE5D] active:bg-[#128C7E] text-white font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
                <span>WhatsApp Inquiry</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
