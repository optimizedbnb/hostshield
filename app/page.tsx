import Link from 'next/link';
import {
  Shield, Camera, ClipboardList, AlertTriangle, CheckCircle2,
  Star, ArrowRight, Home, Package, Film, FileText, ChevronRight
} from 'lucide-react';

const FEATURES = [
  {
    icon: ClipboardList,
    title: 'Room-by-Room Inspections',
    desc: 'Walk through each space systematically. Rate conditions, log inventory, and add detailed notes per room.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: AlertTriangle,
    title: 'Damage Documentation',
    desc: 'Record damages with severity levels, cost estimates, and exact locations. Build an evidence trail that holds up.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Camera,
    title: 'Photo & Video Uploads',
    desc: 'Drag and drop photos and videos directly into reports. Visual evidence attached where it matters most.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Package,
    title: 'Inventory Tracking',
    desc: "Keep an itemized record of every towel, remote, and kitchen appliance. Know what's missing instantly.",
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: FileText,
    title: 'Structured Reports',
    desc: 'Every inspection generates a timestamped report with overall condition scores you can reference later.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Shield,
    title: 'Platform Coverage',
    desc: 'Works for Airbnb, VRBO, and Booking.com. Tag each inspection to the right platform for dispute cases.',
    color: 'bg-sky-50 text-sky-600',
  },
];

const STEPS = [
  { num: '01', title: 'Create an Inspection', desc: 'Enter the property, guest details, platform, and type of inspection — check-in, check-out, or mid-stay.' },
  { num: '02', title: 'Document Each Room', desc: 'Add rooms, rate condition 1–5, list inventory items, and attach photos as you walk through.' },
  { num: '03', title: 'Log Any Damages', desc: 'Record damage severity, estimated costs, and upload photo evidence directly to each damage entry.' },
  { num: '04', title: 'Save & Reference', desc: 'Your inspection is stored and searchable. Pull it up instantly if a guest disputes a charge.' },
];

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    platform: 'Airbnb Superhost · Phoenix, AZ',
    text: 'I used to scramble through my camera roll looking for that one photo. Now every damage is documented in context. It paid for itself after the first dispute.',
    stars: 5,
  },
  {
    name: 'James K.',
    platform: 'VRBO Host · Nashville, TN',
    text: "The room-by-room inventory was a game changer. Guests can't claim something was broken before arrival when I have timestamped photos proving otherwise.",
    stars: 5,
  },
  {
    name: 'Priya L.',
    platform: 'Booking.com Host · Miami, FL',
    text: 'Managing 4 properties, I needed something simple. The check-in / check-out flow is exactly what I was missing. Clean, fast, no fluff.',
    stars: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">HostShield</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-slate-900 transition-colors">Reviews</a>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Inspecting <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-semibold text-blue-200 uppercase tracking-wide">For Airbnb · VRBO · Booking.com</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Stop Losing Damage
            <span className="block text-blue-300">Disputes for Lack of Proof</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            HostShield lets you document property inspections, track inventory, record damages,
            and upload photo &amp; video evidence — all in one place, before and after every stay.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-blue-900/30"
            >
              Create Your First Inspection <ChevronRight className="w-5 h-5" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-4 rounded-xl text-lg transition-colors border border-white/20"
            >
              See How It Works
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-slate-400 text-sm">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Free to use</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> No account required</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Photo &amp; video uploads</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Works on mobile</span>
          </div>
        </div>
      </section>

      {/* Platform badges */}
      <section className="bg-slate-50 py-10 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500 uppercase tracking-widest font-semibold mb-6">Built for hosts on every major platform</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Airbnb', 'VRBO', 'Booking.com'].map(p => (
              <span key={p} className="bg-white border border-slate-200 rounded-xl px-6 py-3 font-bold text-slate-700 text-lg shadow-sm">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Everything you need to protect your property</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">No spreadsheets, no scattered photos. One workflow that covers every inspection from start to finish.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-white border border-slate-100 rounded-2xl p-6 card-hover shadow-sm">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-lg text-slate-500">A four-step process that takes under 10 minutes per inspection</p>
          </div>
          <div className="space-y-6">
            {STEPS.map(step => (
              <div key={step.num} className="flex gap-6 items-start bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{step.num}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you can document */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Everything documented in one inspection</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { icon: Home, label: 'Room Conditions', sub: 'Rated 1–5 per room' },
              { icon: Package, label: 'Inventory Items', sub: 'Quantity & condition' },
              { icon: AlertTriangle, label: 'Damages', sub: 'Minor to severe' },
              { icon: Film, label: 'Photo & Video', sub: 'Drag & drop upload' },
            ].map(item => (
              <div key={item.label} className="flex flex-col items-center gap-3 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">{item.label}</div>
                  <div className="text-sm text-slate-500">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Hosts who stopped losing disputes</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.platform}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 gradient-hero">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5">
            Start your first inspection today
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            Free, no account required. Takes 2 minutes to set up.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-10 py-4 rounded-xl text-lg hover:bg-blue-50 transition-colors shadow-xl"
          >
            Open HostShield <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-white/5 py-10 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center">
            <Shield className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-white">HostShield</span>
        </div>
        <p className="text-slate-500 text-sm">Property inspection documentation for short-term rental hosts.</p>
        <p className="text-slate-600 text-xs mt-4">© 2025 HostShield. Built for Airbnb, VRBO &amp; Booking.com hosts.</p>
      </footer>
    </div>
  );
}
