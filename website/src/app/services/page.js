import Link from 'next/link';
import { ArrowRight, Shield, TrendingUp, Heart, DollarSign, CheckCircle, Phone } from 'lucide-react';

export const metadata = {
  title: 'Services | Appreciation Financial',
  description:
    'Life insurance, annuities, Medicare solutions, and financial planning from Appreciation Financial. Find the right product for your family.',
};

const services = [
  {
    id: 'life',
    icon: Shield,
    title: 'Life Insurance',
    subtitle: 'Protect What Matters Most',
    description:
      'Life insurance is the foundation of any solid financial plan. We offer a full range of solutions to fit every budget and goal — from simple term coverage to wealth-building IUL policies.',
    products: [
      {
        name: 'Term Life Insurance',
        desc: 'Affordable coverage for a specific period — ideal for income replacement and mortgage protection.',
      },
      {
        name: 'Whole Life / Final Expense',
        desc: 'Permanent coverage with guaranteed cash value growth and a fixed premium for life.',
      },
      {
        name: 'Indexed Universal Life (IUL)',
        desc: 'Build tax-free wealth linked to market growth with a 0% floor — protection and accumulation in one.',
      },
      {
        name: 'Final Expense Coverage',
        desc: 'Simplified-issue permanent coverage designed to cover end-of-life expenses for seniors.',
      },
    ],
  },
  {
    id: 'annuities',
    icon: TrendingUp,
    title: 'Annuities',
    subtitle: 'Grow & Protect Your Retirement',
    description:
      'Annuities provide guaranteed growth and protected retirement income — ensuring you never outlive your money. Perfect for conservative savers who want market participation without the risk.',
    products: [
      {
        name: 'Fixed Indexed Annuities (FIA)',
        desc: 'Grow savings linked to a market index while protecting your principal from any market losses.',
      },
      {
        name: 'Multi-Year Guaranteed Annuities (MYGA)',
        desc: 'Guaranteed interest rate for a fixed period — a superior, tax-deferred CD alternative.',
      },
    ],
  },
  {
    id: 'medicare',
    icon: Heart,
    title: 'Medicare Solutions',
    subtitle: 'Simplified Medicare Guidance',
    description:
      'Navigating Medicare can be overwhelming. Our licensed Medicare specialists help you understand every option and find the plan that fits your healthcare needs and budget.',
    products: [
      {
        name: 'Medicare Supplement (Medigap)',
        desc: 'Fill the gaps in Original Medicare for predictable, low out-of-pocket costs.',
      },
      {
        name: 'Medicare Advantage (Part C)',
        desc: 'All-in-one plans that often include dental, vision, hearing, and prescription drug coverage.',
      },
    ],
  },
  {
    id: 'planning',
    icon: DollarSign,
    title: 'Financial Planning',
    subtitle: 'A Strategy for Every Stage of Life',
    description:
      'We take a holistic approach — from debt elimination and cash flow management to retirement income planning and wealth transfer strategies.',
    products: [
      {
        name: 'Retirement Income Planning',
        desc: 'Structure your savings to create reliable, tax-efficient income throughout retirement.',
      },
      {
        name: 'Debt-Free Strategy',
        desc: 'Tools and strategies to eliminate debt and redirect cash flow toward wealth-building.',
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="bg-navy pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold opacity-5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm text-gold font-medium mb-6">
              Products & Services
            </div>
            <h1 className="text-5xl font-bold text-white leading-tight mb-6">
              Comprehensive Financial <span className="text-gold">Solutions</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              From protecting your family today to building generational wealth for tomorrow — we
              have the right products for every stage of your financial journey.
            </p>
          </div>
        </div>
      </section>

      {/* ── Service sections ────────────────────────────────── */}
      {services.map((service, i) => (
        <section
          key={service.id}
          className={`py-20 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-14 items-start">
              {/* Left: description */}
              <div>
                <div className="w-14 h-14 bg-navy/5 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-navy" />
                </div>
                <div className="text-gold font-semibold text-xs uppercase tracking-widest mb-2">
                  {service.subtitle}
                </div>
                <h2 className="text-4xl font-bold text-navy mb-4">{service.title}</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link
                  href="/join"
                  className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-xl hover:brightness-110 transition-all text-sm"
                >
                  Speak with an Agent <ArrowRight size={16} />
                </Link>
              </div>

              {/* Right: product cards */}
              <div className="space-y-4">
                {service.products.map((product) => (
                  <div
                    key={product.name}
                    className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-gold/30 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle
                        size={18}
                        className="text-gold mt-0.5 flex-shrink-0"
                      />
                      <div>
                        <div className="font-bold text-navy text-sm mb-1">{product.name}</div>
                        <div className="text-gray-600 text-sm leading-relaxed">{product.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="py-20 bg-gold">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-navy mb-4">Get a Free Consultation</h2>
          <p className="text-navy/70 text-lg mb-8">
            Speak with a licensed Appreciation Financial agent at no cost. No pressure, no
            obligation — just answers.
          </p>
          <a
            href="tel:+18005550100"
            className="inline-flex items-center gap-2 bg-navy text-white font-bold px-8 py-4 rounded-xl text-lg hover:brightness-110 transition-all"
          >
            <Phone size={20} />
            Call 1-800-555-0100
          </a>
        </div>
      </section>
    </>
  );
}
