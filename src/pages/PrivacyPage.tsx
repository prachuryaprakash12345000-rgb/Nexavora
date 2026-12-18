import { SITE } from '../config/site';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';

/**
 * TODO (Owner / Legal): Review and customize this placeholder Privacy Policy
 * with a qualified legal advisor before commercial launch.
 */
export function PrivacyPage() {
  return (
    <>
      <SeoMeta
        title="Privacy Policy"
        description={`Privacy Policy for ${SITE.name} (${SITE.domain}).`}
        path="/privacy"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
          />

          <Card className="space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
                Placeholder Document — Review with Legal Advisor
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F7FA]">
                Privacy Policy
              </h1>
              <p className="text-xs text-[#B4BBD0]">Last updated: 2026</p>
            </div>

            <div className="space-y-4 text-sm text-[#B4BBD0] leading-relaxed">
              <p>
                This website (<strong className="text-[#F5F7FA]">{SITE.domain}</strong>)
                is operated by <strong className="text-[#F5F7FA]">{SITE.name}</strong>.
                We respect your privacy and keep data collection minimal.
              </p>

              <h2 className="font-heading text-lg font-bold text-[#F5F7FA] pt-2">
                1. How Our Calculators &amp; Forms Work
              </h2>
              <p>
                All service estimators and budget calculators on this website run
                locally in your web browser. When you click &ldquo;Submit Enquiry&rdquo;
                or contact us via WhatsApp, Telegram, or Email, your browser opens your
                chosen messaging or email client with a prefilled message containing
                the name, phone number, and service selections you entered. We do not
                silently store your form inputs in a hidden database prior to you
                sending the message.
              </p>

              <h2 className="font-heading text-lg font-bold text-[#F5F7FA] pt-2">
                2. Information You Share With Us
              </h2>
              <p>
                When you send us an enquiry, we use your contact details (such as your
                name, WhatsApp number, email address, and project notes) solely to
                respond to your request, prepare quotations, and deliver agreed digital
                marketing services.
              </p>

              <h2 className="font-heading text-lg font-bold text-[#F5F7FA] pt-2">
                3. Third-Party Services
              </h2>
              <p>
                Communication channels such as WhatsApp, Telegram, or your email
                provider operate under their own respective privacy policies and terms.
              </p>

              <h2 className="font-heading text-lg font-bold text-[#F5F7FA] pt-2">
                4. Contact Us
              </h2>
              <p>
                For any privacy-related questions or requests to delete your contact
                records, email us at{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#FFB35C] hover:underline"
                >
                  {SITE.email}
                </a>{' '}
                or call {SITE.phone}.
              </p>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
