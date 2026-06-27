import Link from 'next/link';
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  CheckCircle,
  ChevronDown,
  Award,
  BookOpen,
} from 'lucide-react';

export const metadata = {
  title: 'Appreciation Financial | Build Wealth. Protect Families. Create Legacy.',
  description:
    'Appreciation Financial empowers families with life-changing financial solutions and builds careers for agents who want to make a real impact.',
};

const stats = [
  { value: '2,800+', label: 'Licensed Agents' },
  { value: '50K+', label: 'Families Served' },
  { value: '10+', label: 'Years of Excellence' },
  { value: 'A+', label: 'Carrier Rating' },
];

const services = [
  {
    icon: Shield,
    title: 'Life Insurance',
    desc: 'Term, whole life, and indexed universal life policies to protect your family and build tax-free wealth.',
  },
  {
    icon: TrendingUp,
    title: 'Annuities',
    desc: 'Fixed indexed annuities designed to grow your retirement savings with full downside protection.',
  },
  {
    icon: Award,
    title: 'Medicare Solutions',
    desc: 'Navigate Medicare with confidence. Supplement and Advantage plans tailored to your needs.',
  },
];

const whyUs = [
  {
    icon: BookOpen,
    title: 'Education First',
    desc: 'We believe financial literacy is the foundation of lasting wealth for every family.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    desc: 'Built by agents for families, with a culture of support, mentorship, and giving.',
  },
  {
    icon: Award,
    title: 'Top-Rated Carriers',
    desc: 'Access to A-rated carriers with industry-leading products and competitive pricing.',
  },
  {
    icon: TrendingUp,
    title: 'Proven System',
    desc: 'A time-tested training and business system for building a thriving financial practice.',
  },
];

const testimonials = [
  {
    name: 'Marcus J.',
    role: 'Family Client',
    text: 'Appreciation Financial helped me set up an IUL that builds cash value for retirement while protecting my family. My agent explained everything clearly — I finally understand my finances.',
  },
  {
    name: 'Danielle R.',
    role: 'Licensed Agent',
    text: "I joined part-time and within 8 months went full-time. The training, support, and culture here are unlike anything I've experienced. My income has tripled.",
  },
  {
    name: 'Kevin T.',
    role: 'Family Client',
    text: "After losing my father with no coverage in place, I knew I needed a plan. They walked me through everything with patience and gave my family real peace of mind.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-navy flex items-center overflow-hidden pt-16">
        {/* ambient glow */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-gold opacity-5 blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-gold opacity-5 blur-[120px] pointer-events-none" />
        {/* dot grid */}
        <div className="absolute inset-0 bg-dot-pattern bg-dot-lg opacity-30 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm text-gold font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Trusted by 2,800+ Licensed Professionals
            </div>

            <h1 className="text-white font-extrabold text-5xl sm:text-6xl xl:text-7xl leading-[1.1] mb-6">
              Build Wealth.<br />
              Protect Families.<br />
              <span className="text-gold">Create Legacy.</span>
            </h1>

            <p className="text-xl text-white/70 max-w-2xl leading-relaxed mb-10">
              Whether you need to protect your family's financial future or you're ready to build a
              career that creates real impact — Appreciation Financial is your partner.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl text-lg transition-all hover:brightness-110 hover:shadow-2xl hover:shadow-gold/20"
              >
                Get Protected Today
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/join"
                className="group inline-flex items-center justify-center gap-2 border border-white/20 hover:border-gold/50 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:bg-white/5"
              >
                Start My Career
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <ChevronDown className="text-gold/40 w-7 h-7 animate-bounce" />
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────── */}
      <section className="bg-gold py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-navy">{s.value}</div>
              <div className="text-navy/70 font-medium mt-1 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Dual audience ───────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">How Can We Help You?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We serve two groups: families who need protection and professionals who want to build a
              business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* For Families */}
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="text-gold w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-3">For Families</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Life insurance and financial products designed to protect your income, build
                tax-advantaged wealth, and ensure your family's security for generations.
              </p>
              <ul className="space-y-2.5 mb-8">
                {[
                  'Term & Permanent Life Insurance',
                  'Indexed Universal Life (IUL)',
                  'Annuities & Retirement Income',
                  'Medicare Solutions',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-gray-600 text-sm">
                    <CheckCircle size={15} className="text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-navy font-semibold hover:text-gold transition-colors text-sm"
              >
                Explore Products <ArrowRight size={15} />
              </Link>
            </div>

            {/* For Agents */}
            <div className="bg-navy rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-56 h-56 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gold/20 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="text-gold w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">For Agents</h3>
                <p className="text-white/70 leading-relaxed mb-6">
                  Build a business with unlimited income potential. We provide licensing support,
                  training, and top-tier products you need to succeed.
                </p>
                <ul className="space-y-2.5 mb-8">
                  {[
                    'Licensing Assistance Provided',
                    'World-Class Training Program',
                    'Multiple Carrier Options',
                    'Uncapped Commission Structure',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-white/80 text-sm">
                      <CheckCircle size={15} className="text-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/join"
                  className="inline-flex items-center gap-1.5 text-gold font-semibold text-sm hover:brightness-110 transition-all"
                >
                  Start Your Journey <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">Our Core Services</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive financial solutions to protect, grow, and transfer wealth across
              generations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="p-8 rounded-2xl border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-navy/5 group-hover:bg-gold/10 rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <s.icon className="w-6 h-6 text-navy group-hover:text-gold transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-5 text-sm">{s.desc}</p>
                <Link
                  href="/services"
                  className="text-gold font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose ──────────────────────────────────────── */}
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose <span className="text-gold">Appreciation Financial</span>?
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              We're not just another insurance company — we're a movement dedicated to financial
              literacy and family protection.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-all"
              >
                <item.icon className="w-7 h-7 text-gold mb-4" />
                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">What People Are Saying</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex gap-0.5 mb-4 text-gold text-base">★★★★★</div>
                <p className="text-gray-700 leading-relaxed mb-6 italic text-sm">"{t.text}"</p>
                <div>
                  <div className="font-bold text-navy text-sm">{t.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────────── */}
      <section className="py-20 bg-gold">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-navy mb-4">Ready to Take the First Step?</h2>
          <p className="text-navy/70 text-lg mb-8 max-w-2xl mx-auto">
            Whether you're protecting your family or building your career — your journey starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-navy text-white font-bold px-8 py-4 rounded-xl text-lg hover:brightness-110 transition-all"
            >
              View Our Products <ArrowRight size={20} />
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center gap-2 bg-white text-navy font-bold px-8 py-4 rounded-xl text-lg hover:shadow-md transition-all"
            >
              Join Our Team <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
