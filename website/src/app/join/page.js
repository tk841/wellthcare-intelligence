import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle,
  DollarSign,
  Users,
  BookOpen,
  TrendingUp,
  Phone,
  Clock,
} from 'lucide-react';

export const metadata = {
  title: 'Join Our Team | Appreciation Financial',
  description:
    'Build a rewarding career as a licensed financial professional with Appreciation Financial. Unlimited income potential, world-class training, and real impact.',
};

const benefits = [
  {
    icon: BookOpen,
    title: 'Comprehensive Training',
    desc: 'Our proven system takes you from zero to licensed and writing business — with ongoing mentorship at every level.',
  },
  {
    icon: DollarSign,
    title: 'Unlimited Income',
    desc: 'No salary caps. Your income is determined by your effort. Top agents earn six and seven figures annually.',
  },
  {
    icon: Users,
    title: 'Team Environment',
    desc: "You're in business for yourself, but never by yourself. Our culture of support and collaboration sets us apart.",
  },
  {
    icon: TrendingUp,
    title: 'Career Advancement',
    desc: 'Clear rank progression with increasing overrides and bonuses. Build a team and earn residual income.',
  },
  {
    icon: CheckCircle,
    title: 'Licensing Support',
    desc: "We guide you through the state licensing process and reimburse your exam fees when you hit your first month's goal.",
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    desc: 'Part-time or full-time — you set your own hours. Many agents start while working their current job.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Apply & Connect',
    desc: "Fill out the form below or call us. We'll connect you with a local leader who will walk you through the opportunity.",
  },
  {
    step: '02',
    title: 'Get Licensed',
    desc: 'We guide you through the state licensing exam. Most agents complete the process in 2–4 weeks with our study materials.',
  },
  {
    step: '03',
    title: 'Start Earning',
    desc: "Once licensed, you're ready to write your first policies. Many of our agents write their first policy within their first week.",
  },
];

const ranks = [
  { rank: 'Agent', range: '$30K–$80K', desc: 'Personal production, entry level' },
  { rank: 'Senior Agent', range: '$60K–$120K', desc: 'Building a small team' },
  { rank: 'Associate Director', range: '$80K–$180K', desc: 'Team overrides + personal' },
  { rank: 'Director', range: '$120K–$250K', desc: 'Multiple team overrides' },
  { rank: 'Executive Director', range: '$200K–$500K', desc: 'Large organization overrides' },
  { rank: 'Managing Executive Director', range: '$500K+', desc: 'Full org + bonus pools' },
];

export default function JoinPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="bg-navy pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold opacity-5 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm text-gold font-medium mb-6">
              Career Opportunity
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-[1.1] mb-6">
              Your Financial Career{' '}
              <span className="text-gold">Starts Here.</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl leading-relaxed mb-10">
              Join a team of 2,800+ licensed agents and build a business that creates real impact for
              families — while earning the income you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl text-lg hover:brightness-110 transition-all"
              >
                Apply Now <ArrowRight size={20} />
              </a>
              <a
                href="tel:+18005550100"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-gold/50 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white/5 transition-all"
              >
                <Phone size={20} /> Talk to a Recruiter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Join ────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">Why Appreciation Financial?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Everything you need to build a thriving financial services business.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl border border-gray-100 hover:shadow-md hover:border-gold/20 transition-all"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────── */}
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white mb-4">How to Get Started</h2>
            <p className="text-white/60 text-lg">Three steps to launch your financial career.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((item) => (
              <div key={item.step}>
                <div className="text-7xl font-extrabold text-white/10 mb-3 leading-none">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Income Potential ────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy mb-4">Your Earning Potential</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Income grows as you advance — from Agent all the way to Managing Executive Director.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ranks.map((rank, i) => (
              <div
                key={rank.rank}
                className={`p-6 rounded-2xl border ${
                  i === 5 ? 'bg-navy border-navy-light' : 'bg-white border-gray-100'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-widest mb-2 text-gold">
                  {rank.rank}
                </div>
                <div
                  className={`text-2xl font-extrabold mb-1 ${i === 5 ? 'text-white' : 'text-navy'}`}
                >
                  {rank.range}
                </div>
                <div className={`text-sm ${i === 5 ? 'text-white/60' : 'text-gray-500'}`}>
                  {rank.desc}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-xs mt-6">
            * Income ranges are estimates based on typical production levels. Individual results
            vary based on effort, market conditions, and licensing status.
          </p>
        </div>
      </section>

      {/* ── Application Form ────────────────────────────────── */}
      <section id="apply" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Apply Today</h2>
            <p className="text-gray-600 text-lg">
              Fill out this quick form and a team leader will reach out within 24 hours.
            </p>
          </div>
          <form
            action="https://formspree.io/f/your-form-id"
            method="POST"
            className="space-y-6 bg-gray-50 p-8 rounded-3xl border border-gray-100"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  First Name <span className="text-gold">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm bg-white"
                  placeholder="First Name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Last Name <span className="text-gold">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm bg-white"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Email Address <span className="text-gold">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm bg-white"
                placeholder="you@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Phone Number <span className="text-gold">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm bg-white"
                placeholder="(555) 000-0000"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                State of Residence
              </label>
              <input
                type="text"
                name="state"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm bg-white"
                placeholder="e.g. Nevada"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Are you currently licensed?
              </label>
              <select
                name="licensed"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm bg-white"
              >
                <option value="">Select one...</option>
                <option value="yes">Yes, I hold an active insurance license</option>
                <option value="no">No, but I'm ready to get licensed</option>
                <option value="in_progress">Currently in the licensing process</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">
                Tell us about yourself
              </label>
              <textarea
                name="message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 text-gray-800 text-sm resize-none bg-white"
                placeholder="Brief background, current occupation, and what interests you about this opportunity..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gold text-navy font-bold px-8 py-4 rounded-xl text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              Submit My Application
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
