import SEO from '@/components/common/SEO';
import Button from '@/components/common/Button';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page not found" noindex />
      <section className="flex min-h-[80svh] items-center bg-ink pt-24 text-center text-white">
        <div className="container-x">
          <p className="font-heading text-8xl text-accent sm:text-9xl">404</p>
          <h1 className="mt-4 text-3xl !text-white sm:text-4xl">This frame is out of view</h1>
          <p className="mx-auto mt-4 max-w-md text-white/65">
            The page you're looking for doesn't exist or has moved. Let's get you back to the portfolio.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button to="/" size="lg">
              Back to Home
            </Button>
            <Button to="/portfolio" variant="outline" size="lg">
              View Portfolio
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
