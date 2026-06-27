import Link from 'next/link';
import { ArrowRight, Users, Award, Heart, Target } from 'lucide-react';

export const metadata = {
  title: 'About Us | Appreciation Financial',
  description:
    'Learn about Appreciation Financial — our mission, values, leadership, and commitment to helping families achieve financial independence.',
};

const values = [
  {
    icon: Target,
    title: 'Clear Mission',
    desc: 'To provide every American family with access to life-changing financial education and protection.',
  },
  {
    icon: Heart,
    title: 'Family First',
    desc: 'Families are at the center of everything we do — every policy, every plan, every recommendation.',
  },
  {
    icon: Award,
    title: 'Integrity Always',
    desc: 'We do the right thing even when no one is watching. Our reputation is our most valuable asset.',
  },
  {
    icon: Users,
    title: 'Community Impact',
    desc: 'We invest in the communities we serve through financial literacy events and pro-bono consultations.',
  },
];

const companyStats = [
  { value: '2,800+', label: 'Active Agents' },
  { value: '50,000+', label: 'Families Protected' },
  { value: '10+', label: 'Years in Business' },
  { value: '$1B+', label: 'Coverage in Force' },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="bg-navy pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-gold opacity-5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm text-gold font-medium mb-6">
              Our Story
            </div>
            <h1 className="text-5xl font-bold text-white leading-tight mb-6">
              On a Mission to Transform{' '}
              <span className="text-gold">Financial Lives</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Appreciation Financial was built on a simple belief: every family deserves access to
              quality financial protection and education — regardless of income or background.
            </p>
          </div>
        </div>
      </section>

      {/* ── Our Story ───────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-navy mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Appreciation Financial was born from a calling — not just a career. Our founder
                  saw firsthand the financial vulnerability that plagues working families: no life
                  insurance, no savings, no plan. He decided to do something about it.
                </p>
                <p>
                  Starting with a small team of dedicated agents, we built a training system that
                  combined financial literacy with the best insurance products available. Today, our
                  network spans thousands of licensed professionals serving families across the
                  country.
                </p>
                <p>
                  What sets us apart is our "education-first" philosophy. We don't just sell
                  policies — we teach families how money works and empower them to make informed
                  decisions about their financial futures.
                </p>
              </div>
              <Link
                href="/join"
                className="inline-flex items-center gap-2 mt-8 bg-gold text-navy font-bold px-6 py-3 rounded-xl hover:brightness-110 transition-all"
              >
                Join Our Mission <ArrowRight size={18} />
              </Link>
            </div>

            {/* Stats panel */}
            <div className="bg-navy rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="relative z-10 space-y-8">
                {companyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-b border-white/10 pb-8 last:border-0 last:pb-0"
                  >
                    <div className="text-4xl font-extrabold text-gold">{stat.value}</div>
                    <div className="text-white/60 mt-1 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Values ────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">Our Mission & Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide every decision we make.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ──────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">Our Leadership</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-50 rounded-3xl p-10 flex flex-col sm:flex-row gap-8 items-start sm:items-center border border-gray-100">
              <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-gold text-xl font-extrabold">TK</span>
              </div>
              <div>
                <div className="text-xs text-gold font-bold uppercase tracking-widest mb-1">
                  Founder & CEO
                </div>
                <h3 className="text-2xl font-bold text-navy mb-3">Terry Kennedy</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Terry Kennedy built Appreciation Financial from the ground up with a vision to
                  bring financial independence to every household. With a team of over 2,800 agents,
                  his leadership and proven training system have helped tens of thousands of families
                  get protected while creating life-changing income opportunities for agents
                  nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="py-20 bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Be Part of Something <span className="text-gold">Bigger</span>
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Join the Appreciation Financial family — as a client or as a team member.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl text-lg hover:brightness-110 transition-all"
            >
              Get Protected <ArrowRight size={20} />
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-gold/50 text-white font-bold px-8 py-4 rounded-xl text-lg hover:bg-white/5 transition-all"
            >
              Join Our Team <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
