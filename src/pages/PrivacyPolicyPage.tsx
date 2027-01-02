import { COMPANY_INFO } from '../data/config';

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-slate-700">
      <header className="mb-10 border-b border-slate-200 pb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-teal-600 mb-3">Website information</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">Privacy Policy</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: 2 January 2027</p>
        <p className="mt-5 leading-relaxed">STEAMORA Cleaning Services Pty Ltd (ABN {COMPANY_INFO.abn}) respects your privacy. This policy explains how information may be collected, used and disclosed when you visit {COMPANY_INFO.name} online or contact us about cleaning services in Melbourne, Australia.</p>
      </header>

      <div className="space-y-9 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">1. Information we collect</h2>
          <p>Depending on how you use the website, we may collect information you choose to provide, including your name, email address, phone number, suburb or service address, requested service, preferred booking time and any message or job details you submit through an enquiry, quote or booking form.</p>
          <p className="mt-3">When you visit the website, technical information may also be collected, such as your IP address, browser and device type, pages viewed, referring website and general usage information. Google Analytics is configured on this website to help us understand website traffic and usage.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">2. How we use information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to enquiries and provide quotes for cleaning services.</li>
            <li>To arrange, manage and communicate about bookings.</li>
            <li>To send form submissions to our business email using FormSubmit.</li>
            <li>To open WhatsApp with information you choose to share when using an enquiry feature.</li>
            <li>To understand and improve website performance, content and user experience.</li>
            <li>To protect the website, respond to requests and meet legal obligations.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">3. Forms, browser storage and service providers</h2>
          <p>When you submit a quote, contact or inquiry form, the details you enter may be saved in the browser's local storage on the device being used and transmitted to STEAMORA by FormSubmit so that we can respond. Do not submit payment card details or other sensitive information through these forms.</p>
          <p className="mt-3">If you choose to contact us through WhatsApp, you will use WhatsApp's service and its privacy terms will apply to information you share there. We may also rely on website hosting, analytics, email delivery and other service providers to operate the website and respond to requests. Those providers may process information as needed to provide their services.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">4. Cookies, analytics and advertising</h2>
          <p>Google Analytics may use cookies or similar technologies to collect information about how visitors use this website. You can manage cookies through your browser settings. Blocking some cookies may affect website functionality or analytics measurement.</p>
          <p className="mt-3">If Google AdSense or other third-party advertising services are used to display advertisements on this website, those providers may use cookies or similar technologies to serve, measure and personalise ads, subject to their own privacy policies and your available settings. Google explains its advertising technologies and controls at <a className="text-teal-700 underline break-words" href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Advertising Policies and Technologies</a> and <a className="text-teal-700 underline break-words" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">My Ad Center</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">5. Disclosure and overseas processing</h2>
          <p>We do not sell your personal information. We may disclose information to service providers that help us operate the website or deliver our services, where required or authorised by law, or where necessary to protect our rights and the security of our users. Some providers may process information outside Australia. Their handling of information is subject to their own terms and privacy practices.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">6. Security and retention</h2>
          <p>We take reasonable steps to protect information against misuse, interference, loss and unauthorised access or disclosure. No online transmission or storage method is completely secure. We retain information only for as long as reasonably required for the purpose for which it was collected, business recordkeeping and applicable legal requirements.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">7. Your choices and privacy requests</h2>
          <p>You can choose not to provide requested information, although we may then be unable to provide a quote or arrange a booking. You may contact us to request access to or correction of personal information we hold, or to raise a privacy concern. We may need to verify your identity before responding. You can also clear locally stored website data through your browser settings.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">8. Children's privacy</h2>
          <p>This website and our services are intended for a general audience and are not directed at children. Please contact us if you believe a child has provided personal information through the website.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">9. Changes to this policy</h2>
          <p>We may update this policy when our website, services or legal requirements change. The latest version and its update date will be published on this page.</p>
        </section>

        <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-950 mb-3">10. Contact us</h2>
          <p>For privacy questions or requests, contact:</p>
          <p className="mt-3 font-semibold text-slate-900">{COMPANY_INFO.legalName}</p>
          <p>ABN: {COMPANY_INFO.abn}</p>
          <p>Melbourne, Victoria, Australia</p>
          <p>Email: <a className="text-teal-700 underline" href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></p>
        </section>
      </div>
    </article>
  );
}
