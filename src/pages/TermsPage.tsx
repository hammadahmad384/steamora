import { COMPANY_INFO } from '../data/config';

export default function TermsPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-slate-700">
      <header className="mb-10 border-b border-slate-200 pb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-teal-600 mb-3">Website information</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">Terms &amp; Conditions</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: 2 January 2027</p>
        <p className="mt-5 leading-relaxed">These terms apply to your use of the STEAMORA Cleaning website. By accessing or using this website, you agree to these terms. If you do not agree, please do not use the website.</p>
      </header>

      <div className="space-y-9 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">1. About STEAMORA</h2>
          <p>This website is operated by {COMPANY_INFO.legalName} (ABN {COMPANY_INFO.abn}), based in Melbourne, Victoria, Australia. The website provides information about residential and commercial cleaning services offered across Greater Melbourne.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">2. Website information</h2>
          <p>We aim to keep service descriptions, availability, pricing examples and other website information accurate and current. However, information is general and may change. A website description or displayed price is not a confirmed booking or final quote unless we expressly confirm it with you.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">3. Quotes and bookings</h2>
          <p>Submitting an enquiry, quote request or booking form does not by itself guarantee an appointment or acceptance of a job. Any booking is subject to confirmation by STEAMORA. Final pricing may depend on the property, measured areas, material, condition, access, requested treatments and the scope agreed before work begins. We will communicate any material changes to the quote before proceeding.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">4. Your responsibilities</h2>
          <p>You agree to provide accurate contact and service information, use the website lawfully, and not misuse forms, attempt unauthorised access, introduce malicious code or interfere with the website. Before a confirmed service, please provide accurate information about access, parking, surfaces, stains and any relevant site conditions.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">5. Intellectual property</h2>
          <p>Unless otherwise stated, website text, branding, graphics, photographs, design and other content are owned by or used with permission by STEAMORA. You may view and print pages for personal, non-commercial use. You must not reproduce, republish, distribute or commercially exploit website content without prior written permission, except where permitted by law.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">6. Third-party services and links</h2>
          <p>The website may link to or use third-party services, including Google Analytics, FormSubmit and WhatsApp. Those services are operated independently and are subject to their own terms and privacy policies. STEAMORA is not responsible for the content, availability or practices of third-party websites or services.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">7. Website availability and liability</h2>
          <p>We aim to keep the website available and secure but do not guarantee uninterrupted or error-free access. To the extent permitted by law, STEAMORA is not liable for loss arising from use of, or inability to use, this website or reliance on general website information. Nothing in these terms excludes, restricts or modifies a right, guarantee or remedy that cannot lawfully be excluded, including rights under the Australian Consumer Law.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">8. Privacy</h2>
          <p>Your use of the website is also subject to our <a href="/privacy-policy" className="text-teal-700 underline">Privacy Policy</a>, which explains how information is handled.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">9. Changes to these terms</h2>
          <p>We may update these terms from time to time. Changes will be published on this page with an updated date. Your continued use of the website after publication means you accept the updated terms, to the extent permitted by law.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950 mb-3">10. Governing law</h2>
          <p>These terms are governed by the laws applicable in Victoria, Australia. Any dispute is subject to the jurisdiction of the courts of Victoria, subject to any mandatory consumer protections that apply.</p>
        </section>

        <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-950 mb-3">11. Contact</h2>
          <p>{COMPANY_INFO.legalName}</p>
          <p>ABN: {COMPANY_INFO.abn}</p>
          <p>Melbourne, Victoria, Australia</p>
          <p>Email: <a className="text-teal-700 underline" href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></p>
        </section>
      </div>
    </article>
  );
}
