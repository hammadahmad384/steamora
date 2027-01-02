import React, { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { PageRoute } from './types';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileBottomBar from './components/layout/MobileBottomBar';
import NavLink from './components/ui/NavLink';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServiceAreasPage from './pages/ServiceAreasPage';
import SuburbLandingPage from './pages/SuburbLandingPage';
import FaqPage from './pages/FaqPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import InquiryPage from './pages/InquiryPage';
import GoogleAdsLandingPage from './pages/GoogleAdsLandingPage';
import { mapPathToRoute } from './utils/routes';
import { getPageSeo, getRouteStructuredData, PageSeoConfig } from './utils/seo';

export interface RenderRouteResult {
  html: string;
  seo: PageSeoConfig;
  route: PageRoute;
  param: string;
  jsonLd: object | null;
  isNotFound: boolean;
}

const noop = () => {};

function renderPage(route: PageRoute, param: string): React.ReactElement {
  switch (route) {
    case 'home':
      return <HomePage onNavigate={noop} onOpenQuoteModal={noop} dynamicServiceId={null} />;
    case 'about':
      return <AboutPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'services':
      return <ServicesPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-carpet':
      return <ServiceDetailPage serviceSlug="carpet-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-sofa':
      return <ServiceDetailPage serviceSlug="sofa-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-upholstery':
      return <ServiceDetailPage serviceSlug="upholstery-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-mattress':
      return <ServiceDetailPage serviceSlug="mattress-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-blind':
      return <ServiceDetailPage serviceSlug="blind-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-rug':
      return <ServiceDetailPage serviceSlug="rug-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-office':
      return <ServiceDetailPage serviceSlug="office-cleaning" onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'service-areas':
      return <ServiceAreasPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'suburb-detail':
      return <SuburbLandingPage suburbSlug={param || 'carpet-cleaning-richmond'} onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'faq':
      return <FaqPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'book-online':
      return <BookingPage onNavigate={noop} />;
    case 'inquiry':
      return <InquiryPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'contact':
      return <ContactPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'privacy-policy':
      return <PrivacyPolicyPage />;
    case 'terms':
      return <TermsPage />;
    case 'google-ads-landing':
      return <GoogleAdsLandingPage onNavigate={noop} onOpenQuoteModal={noop} />;
    case 'not-found':
    default:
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
            <NavLink route="home" onNavigate={noop} className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl transition-colors">
              Go Home
            </NavLink>
            <NavLink route="services" onNavigate={noop} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-colors">
              View All Services
            </NavLink>
            <NavLink route="contact" onNavigate={noop} className="px-6 py-3 bg-white border border-slate-200 hover:border-teal-300 text-slate-700 font-bold rounded-xl transition-colors">
              Contact Us
            </NavLink>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left max-w-2xl w-full">
            <NavLink route="service-carpet" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Carpet Cleaning →</NavLink>
            <NavLink route="service-sofa" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Couch & Sofa Cleaning →</NavLink>
            <NavLink route="service-upholstery" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Upholstery Cleaning →</NavLink>
            <NavLink route="service-mattress" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Mattress Cleaning →</NavLink>
            <NavLink route="service-rug" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Rug Cleaning →</NavLink>
            <NavLink route="service-blind" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Blind Cleaning →</NavLink>
            <NavLink route="service-office" onNavigate={noop} className="text-teal-700 hover:underline font-semibold">Office Cleaning →</NavLink>
          </div>
        </div>
      );
  }
}

export function renderRoute(urlPath: string): RenderRouteResult {
  const { route, param } = mapPathToRoute(urlPath);
  const seo = getPageSeo(route, param);
  const jsonLd = getRouteStructuredData(route, param);
  const isNotFound = route === 'not-found';

  const appTree = (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-teal-500 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      <Navbar currentRoute={route} onNavigate={noop} onOpenQuoteModal={noop} />
      <main className="flex-1">
        <Suspense fallback={null}>{renderPage(route, param)}</Suspense>
      </main>
      <Footer onNavigate={noop} onOpenQuoteModal={noop} onOpenOwnerLeads={noop} />
      <MobileBottomBar onOpenQuoteModal={noop} />
    </div>
  );

  const html = renderToString(appTree);

  return {
    html,
    seo,
    route,
    param,
    jsonLd,
    isNotFound,
  };
}
