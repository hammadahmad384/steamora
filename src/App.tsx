import { useState, useEffect, lazy, Suspense, type ComponentType } from 'react';
import { PageRoute } from './types';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileBottomBar from './components/layout/MobileBottomBar';
import QuoteModal from './components/ui/QuoteModal';
import WhatsAppButton from './components/ui/WhatsAppButton';
import SteamoraAssistant from './components/ui/SteamoraAssistant';
import OwnerLeadsModal from './components/ui/OwnerLeadsModal';
import NavLink from './components/ui/NavLink';
import { updatePageSeo } from './utils/seo';
import { mapPathToRoute, mapRouteToPath } from './utils/routes';

// Route-based code splitting. The current page's chunk is loaded before the first
// render, so the prerendered HTML is never swapped for a loading spinner.
function lazyPage<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  let Loaded: ComponentType<P> | null = null;
  const Lazy = lazy(load) as unknown as ComponentType<P>;
  const Page = (props: P) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />);
  Page.preload = async () => {
    Loaded = (await load()).default;
  };
  return Page;
}

const HomePage = lazyPage(() => import('./pages/HomePage'));
const AboutPage = lazyPage(() => import('./pages/AboutPage'));
const ServicesPage = lazyPage(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazyPage(() => import('./pages/ServiceDetailPage'));
const ServiceAreasPage = lazyPage(() => import('./pages/ServiceAreasPage'));
const SuburbLandingPage = lazyPage(() => import('./pages/SuburbLandingPage'));
const FaqPage = lazyPage(() => import('./pages/FaqPage'));
const BookingPage = lazyPage(() => import('./pages/BookingPage'));
const ContactPage = lazyPage(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazyPage(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazyPage(() => import('./pages/TermsPage'));
const InquiryPage = lazyPage(() => import('./pages/InquiryPage'));
const GoogleAdsLandingPage = lazyPage(() => import('./pages/GoogleAdsLandingPage'));

const PAGE_FOR_ROUTE: Partial<Record<PageRoute, { preload: () => Promise<void> }>> = {
  home: HomePage,
  about: AboutPage,
  services: ServicesPage,
  'service-areas': ServiceAreasPage,
  'suburb-detail': SuburbLandingPage,
  faq: FaqPage,
  'book-online': BookingPage,
  contact: ContactPage,
  'privacy-policy': PrivacyPolicyPage,
  terms: TermsPage,
  inquiry: InquiryPage,
  'google-ads-landing': GoogleAdsLandingPage,
};

export function preloadRoute(route: PageRoute): Promise<void> {
  const page = PAGE_FOR_ROUTE[route] ?? (route.startsWith('service-') ? ServiceDetailPage : undefined);
  return page ? page.preload() : Promise.resolve();
}

function PageLoadingFallback() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center py-24 px-4 text-center">
      <div className="relative w-12 h-12 mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-teal-500/20 animate-ping" />
        <div className="w-12 h-12 rounded-full border-3 border-teal-500 border-t-transparent animate-spin" />
      </div>
      <p className="text-sm font-medium text-slate-500">Loading experience...</p>
    </div>
  );
}

export default function App() {
  const initialRouteState = typeof window !== 'undefined'
    ? mapPathToRoute(window.location.pathname)
    : { route: 'home' as PageRoute, param: '' };

  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initialRouteState.route);
  const [routeParam, setRouteParam] = useState<string>(initialRouteState.param);
  const [dynamicServiceId, setDynamicServiceId] = useState<string | null>(null); // read from the URL after hydration
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isOwnerLeadsOpen, setIsOwnerLeadsOpen] = useState(false);
  const [quoteServiceTarget, setQuoteServiceTarget] = useState<string | undefined>(undefined);

  // Widgets that are not in the prerendered HTML mount after hydration
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  // Handle initial URL mapping and popstate
  useEffect(() => {
    const handleLocationChange = () => {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get('admin') === 'leads' || searchParams.get('leads') === '1' || window.location.hash === '#leads') {
        setIsOwnerLeadsOpen(true);
      }
      setDynamicServiceId(searchParams.get('service'));
      const { route, param } = mapPathToRoute(window.location.pathname);
      setCurrentRoute(route);
      setRouteParam(param);
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Dynamically update document title & meta tags for SEO and scroll to top upon page navigation
  useEffect(() => {
    updatePageSeo(currentRoute, routeParam);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentRoute, routeParam]);

  const handleNavigate = (route: PageRoute, param?: string) => {
    setCurrentRoute(route);
    let resolvedParam = param || '';
    if (!resolvedParam && route.startsWith('service-') && route !== 'service-areas') {
      resolvedParam = route.replace('service-', '') + '-cleaning';
    }
    setRouteParam(resolvedParam);
    setDynamicServiceId(null);

    const newPath = mapRouteToPath(route, resolvedParam);
    if (typeof window !== 'undefined' && window.location.pathname !== newPath) {
      window.history.pushState({}, '', newPath);
    }
  };

  const handleOpenQuoteModal = (service?: string) => {
    let resolvedService = service;
    if (!resolvedService && currentRoute.startsWith('service-') && currentRoute !== 'service-areas') {
      resolvedService = currentRoute.replace('service-', '') + '-cleaning';
    } else if (!resolvedService && dynamicServiceId) {
      resolvedService = dynamicServiceId;
    }
    setQuoteServiceTarget(resolvedService);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  // Render active page based on routing state
  const renderCurrentPage = () => {
    switch (currentRoute) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
            dynamicServiceId={dynamicServiceId}
          />
        );

      case 'about':
        return (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'services':
        return (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-carpet':
        return (
          <ServiceDetailPage
            serviceSlug="carpet-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-sofa':
        return (
          <ServiceDetailPage
            serviceSlug="sofa-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-upholstery':
        return (
          <ServiceDetailPage
            serviceSlug="upholstery-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-mattress':
        return (
          <ServiceDetailPage
            serviceSlug="mattress-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-blind':
        return (
          <ServiceDetailPage
            serviceSlug="blind-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-rug':
        return (
          <ServiceDetailPage
            serviceSlug="rug-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-office':
        return (
          <ServiceDetailPage
            serviceSlug="office-cleaning"
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'service-areas':
        return (
          <ServiceAreasPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'suburb-detail':
        return (
          <SuburbLandingPage
            suburbSlug={routeParam || 'carpet-cleaning-richmond'}
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'faq':
        return (
          <FaqPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'book-online':
        return (
          <BookingPage
            onNavigate={handleNavigate}
          />
        );

      case 'inquiry':
        return (
          <InquiryPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'contact':
        return (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'privacy-policy':
        return <PrivacyPolicyPage />;

      case 'terms':
        return <TermsPage />;

      case 'google-ads-landing':
        return (
          <GoogleAdsLandingPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );

      case 'not-found':
        return (
          <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full mb-4">
              Error 404
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-950 tracking-tight mb-4">
              404 - Page Not Found
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-md">
              We could not find the page you were looking for. Explore our Melbourne steam cleaning services below.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <NavLink
                route="home"
                onNavigate={handleNavigate}
                className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl transition-colors"
              >
                Go Home
              </NavLink>
              <NavLink
                route="services"
                onNavigate={handleNavigate}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-colors"
              >
                View All Services
              </NavLink>
              <NavLink
                route="contact"
                onNavigate={handleNavigate}
                className="px-6 py-3 bg-white border border-slate-200 hover:border-teal-300 text-slate-700 font-bold rounded-xl transition-colors"
              >
                Contact Us
              </NavLink>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left max-w-2xl w-full">
              <NavLink route="service-carpet" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Carpet Cleaning →</NavLink>
              <NavLink route="service-sofa" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Couch & Sofa Cleaning →</NavLink>
              <NavLink route="service-upholstery" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Upholstery Cleaning →</NavLink>
              <NavLink route="service-mattress" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Mattress Cleaning →</NavLink>
              <NavLink route="service-rug" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Rug Cleaning →</NavLink>
              <NavLink route="service-blind" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Blind Cleaning →</NavLink>
              <NavLink route="service-office" onNavigate={handleNavigate} className="text-teal-700 hover:underline font-semibold">Office Cleaning →</NavLink>
            </div>
          </div>
        );

      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
            dynamicServiceId={dynamicServiceId}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-teal-500 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navbar */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* Main Dynamic View with Suspense for Code-Split Routes */}
      <main className="flex-1">
        <Suspense fallback={<PageLoadingFallback />}>
          {renderCurrentPage()}
        </Suspense>
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenQuoteModal={handleOpenQuoteModal}
        onOpenOwnerLeads={() => setIsOwnerLeadsOpen(true)}
      />

      {/* Mobile-first bottom sticky CTA bar */}
      <MobileBottomBar
        onOpenQuoteModal={() => handleOpenQuoteModal()}
      />

      {isMounted && (
        <>
      {/* Global Quick Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        service={quoteServiceTarget}
      />

      {/* Owner Dispatch & Incoming Leads Drawer / Modal */}
      <OwnerLeadsModal
        isOpen={isOwnerLeadsOpen}
        onClose={() => setIsOwnerLeadsOpen(false)}
      />

      {/* WhatsApp Conversion Floating Widget */}
      <WhatsAppButton />

      {/* AI Customer Service & Lead Concierge */}
      <SteamoraAssistant />

        </>
      )}
    </div>
  );
}
