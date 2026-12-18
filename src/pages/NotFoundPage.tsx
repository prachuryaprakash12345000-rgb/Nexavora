import { SeoMeta } from '../components/global/SeoMeta';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <SeoMeta
        title="404 — Page Not Found"
        description="The page you are looking for could not be found."
        path="/404"
      />

      <section className="py-20 sm:py-28">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <Card className="p-8 sm:p-12 space-y-5">
            <p className="font-heading text-5xl sm:text-6xl font-bold text-gradient">
              404
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F7FA]">
              Page not found
            </h1>
            <p className="text-sm text-[#B4BBD0] leading-relaxed">
              The link you followed may have moved or does not exist. Head back to the
              homepage or open our service calculators.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button to="/" variant="accent">
                Back to Home
              </Button>
              <Button to="/calculators" variant="secondary">
                Open Calculators
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
