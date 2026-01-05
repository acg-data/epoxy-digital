import { ArrowRight } from 'lucide-react';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Built for Conversion</h2>
            <p className="text-slate-600 text-lg max-w-2xl">
              We don't just make "pretty" websites. We build sales machines designed to convert visitors into booked jobs.
            </p>
          </div>
          <a href="#audit" className="hidden md:flex items-center gap-2 text-brand-600 font-bold hover:text-brand-700 transition-colors">
            Get Started <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <a href="#audit" className="md:hidden mt-8 flex justify-center items-center gap-2 text-brand-600 font-bold hover:text-brand-700 transition-colors">
          Get Started <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
