import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h1 className="text-[36px] md:text-[50px] font-light leading-[1.1] tracking-[-0.02em] text-ink">
                Say hello
              </h1>
              <p className="mt-4 text-[16px] leading-[1.6] text-muted max-w-md">
                Whether you want daylight photos of a chair, cookware capacity
                advice, or showroom timings, message us directly on WhatsApp.
              </p>
            </div>

            <div className="border-t border-hairline divide-y divide-hairline text-[15px]">
              <div className="py-5">
                <p className="text-[13px] text-subtle mb-1.5">WhatsApp</p>
                <p className="text-ink">{BRAND.whatsappDisplay}</p>
                <p className="text-muted text-[14px] mt-1">{BRAND.hours}</p>
              </div>
              <div className="py-5">
                <p className="text-[13px] text-subtle mb-1.5">Email</p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-ink underline underline-offset-[6px] decoration-1 decoration-ink/40"
                >
                  {BRAND.email}
                </a>
              </div>
              <div className="py-5">
                <p className="text-[13px] text-subtle mb-1.5">Showroom</p>
                <p className="text-ink">{BRAND.showroomAddress}</p>
                <p className="text-muted text-[14px] mt-1">{BRAND.city}</p>
              </div>
            </div>

            <div>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-ink underline underline-offset-[7px] decoration-1 hover:opacity-60"
              >
                Open WhatsApp directly
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
