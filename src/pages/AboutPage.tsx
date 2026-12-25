import { PageRoute } from '../types';
import NavLink from '../components/ui/NavLink';
import { ShieldCheck, Award, HeartHandshake } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export default function AboutPage({ onNavigate, onOpenQuoteModal }: AboutPageProps) {
  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-400 bg-teal-500/20 px-3.5 py-1 rounded-full border border-teal-500/30">
            Our Melbourne Story
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            About STEAMORA Cleaning Melbourne
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Delivering careful, reliable steam cleaning for homes, apartments and workplaces across Greater Melbourne.
          </p>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
              The Steamora Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Practical, Thorough Steam Care for Everyday Spaces
            </h2>
            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                Homeowners, tenants and office managers often have to choose between rushed cleaning jobs that leave carpets overly wet and operators with unclear pricing.
              </p>
              <p>
                STEAMORA Cleaning focuses on straightforward communication, clear upfront quoting and thorough hot-water extraction tailored to each carpet, couch, mattress, rug, blind or commercial floor surface.
              </p>
              <p>
                Our team operates 7 days a week across Greater Melbourne, servicing inner-city apartments, family homes and commercial offices from the CBD and Southbank to Richmond, South Yarra, St Kilda, Carlton, Brunswick, Hawthorn, Toorak, Fitzroy and Brighton.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-xl font-extrabold text-teal-600">7 Days</div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Melbourne Availability</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-xl font-extrabold text-teal-600">7 Services</div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Homes & Offices</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 col-span-2 sm:col-span-1">
                <div className="text-xl font-extrabold text-teal-600">Upfront</div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Clear Quoting</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/images/carpet-cleaning.webp"
                alt="STEAMORA Cleaning technician steam cleaning carpet in Melbourne"
                width={1200}
                height={670}
                loading="lazy"
                decoding="async"
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase font-bold tracking-widest text-teal-300">
                  Greater Melbourne Mobile Team
                </span>
                <p className="text-lg font-bold mt-1">
                  Residential, End-of-Lease & Commercial Steam Cleaning
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1 rounded-full">
            Our Approach
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
            What You Can Expect From Steamora
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-lg shadow-slate-900/5 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Transparent Communication</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We explain what is realistic for your stains, confirm pricing upfront before starting, and keep you updated on arrival windows.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-lg shadow-slate-900/5 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Material-First Cleaning</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Different textiles require tailored treatment. We inspect fibres and adjust water temperature, pressure and products to suit wool, synthetic carpets, fabric lounges and office tiles.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-lg shadow-slate-900/5 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Respect for Your Property</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We work carefully around furniture, apartment hallways and shared building access, leaving your living or workspace fresh and tidy.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Request a Free Quote for Your Home or Office
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Get a clear estimate online or speak directly with our Melbourne team today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenQuoteModal()}
              className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-xl shadow-teal-500/20 cursor-pointer"
            >
              GET A FREE QUOTE
            </button>
            <NavLink
              route="book-online"
              onNavigate={onNavigate}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-2xl border border-white/20"
            >
              BOOK NOW
            </NavLink>
            <NavLink
              route="services"
              onNavigate={onNavigate}
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-teal-300 font-bold text-sm rounded-2xl border border-teal-500/30"
            >
              VIEW ALL SERVICES
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
