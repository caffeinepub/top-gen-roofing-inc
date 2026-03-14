import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  ChevronRight,
  Clock,
  Clock3,
  Droplets,
  Home,
  MapPin,
  Menu,
  Phone,
  Shield,
  Sparkles,
  Star,
  ThumbsUp,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const WORKIZ_URL =
  "https://online-booking.workiz.com/?ac=792b5ebabe5326721d2460bf3d0fe591d529fd687803ddf975d633033cef1802&fromgls=true&rwg_token=AFd1xnFlyjcGBs0vybGOQBmRQlNJO2hy-PttXnXgVtc3K2TASNpDLJ6JpvvroVXeIb4rOqlYFxBhIy9g6dPQxpuNkaW7jXkAUlPK_S6rwntrsSNExEz1FkY7mmFKoyhvNjyxZLn9w-di";

function openBooking() {
  window.open(WORKIZ_URL, "_blank", "noopener,noreferrer");
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const NAV_LINKS = [
  { label: "Why Us", id: "why-us" },
  { label: "Services", id: "services" },
  { label: "Reviews", id: "reviews" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: count }, (_, n) => n).map((n) => (
        <Star key={n} className="h-4 w-4 fill-current star-gold" />
      ))}
    </span>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy-900 shadow-navy-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="flex items-center"
          data-ocid="nav.link"
        >
          <img
            src="/assets/uploads/image-1-1.png"
            alt="Top Gen Roofing Inc"
            className="h-10 w-auto object-contain"
          />
        </button>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => scrollTo(link.id)}
              data-ocid="nav.link"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={openBooking}
            data-ocid="nav.primary_button"
            className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-5 shadow-gold"
          >
            Get Free Estimate
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-900 border-t border-navy-700 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => {
                    scrollTo(link.id);
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.link"
                  className="text-left text-white/80 hover:text-white py-2 text-base font-medium"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => {
                  openBooking();
                  setMobileOpen(false);
                }}
                data-ocid="nav.primary_button"
                className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold mt-2"
              >
                Get Free Estimate
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-navy-900"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #0f172a 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-32 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-1.5 mb-6">
            <StarRating />
            <span className="text-gold-300 text-sm font-semibold">
              4.9 Stars · 142 Reviews
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Albany&apos;s Most
            <br />
            <span className="text-gold-400">Trusted Roofers</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
            Honest work, fair pricing, and results that last — serving Albany
            &amp; the Hudson Valley since 2017.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Button
              onClick={openBooking}
              data-ocid="hero.primary_button"
              size="lg"
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-base px-8 shadow-gold"
            >
              Get Your Free Estimate
            </Button>
            <Button
              onClick={() => scrollTo("about")}
              data-ocid="hero.secondary_button"
              size="lg"
              variant="outline"
              className="border-white/60 text-white hover:bg-white/10 hover:border-white text-base px-8"
            >
              Learn About Us
            </Button>
          </div>

          <div className="flex flex-wrap gap-4 md:gap-8">
            {[
              {
                icon: <Star className="h-4 w-4 fill-current star-gold" />,
                text: "4.9 Stars (142 Reviews)",
              },
              {
                icon: <Shield className="h-4 w-4 text-gold-400" />,
                text: "Licensed & Insured",
              },
              {
                icon: <CheckCircle className="h-4 w-4 text-gold-400" />,
                text: "10-Year Warranty",
              },
              {
                icon: <Home className="h-4 w-4 text-gold-400" />,
                text: "Family Owned",
              },
            ].map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 text-white/80"
              >
                {badge.icon}
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 2,
            ease: "easeInOut",
          }}
          className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

const WHY_FEATURES = [
  {
    icon: <CheckCircle className="h-7 w-7" />,
    title: "Free Estimates",
    desc: "No obligation, no hidden fees. We give you the full picture upfront.",
  },
  {
    icon: <Clock className="h-7 w-7" />,
    title: "1-Day Installs",
    desc: "Most full replacements completed in a single day. We respect your time.",
  },
  {
    icon: <Shield className="h-7 w-7" />,
    title: "10-Year Warranty",
    desc: "We stand behind every job we do. Our work is built to last.",
  },
  {
    icon: <Sparkles className="h-7 w-7" />,
    title: "Impeccable Cleanup",
    desc: "We leave your property cleaner than we found it — guaranteed.",
  },
  {
    icon: <ThumbsUp className="h-7 w-7" />,
    title: "No Pressure, Ever",
    desc: "Honest assessments, straight answers. You make the call.",
  },
];

function WhyUs() {
  return (
    <section id="why-us" className="section-padding bg-navy-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-3">
            Our Promise
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">
            Why Homeowners Trust Top Gen
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            We built this company on the values we&apos;d want from any
            contractor working on our own home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {WHY_FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-navy-700 rounded-xl p-6 border border-navy-600 hover:border-gold-500/40 transition-colors group"
            >
              <div className="text-gold-400 mb-4 group-hover:scale-110 transition-transform inline-block">
                {feat.icon}
              </div>
              <h3 className="font-display font-bold text-white text-xl mb-2">
                {feat.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    icon: <Home className="h-8 w-8" />,
    title: "Roof Replacement",
    desc: "Full tear-off and new architectural shingle installation. Quality materials, expert craftsmanship, completed in a day.",
  },
  {
    icon: <Droplets className="h-8 w-8" />,
    title: "Leak Repair",
    desc: "Fast, accurate diagnosis and lasting repairs. We find the source — not just the symptom — so it doesn't come back.",
  },
  {
    icon: <Wrench className="h-8 w-8" />,
    title: "Gutter Systems",
    desc: "New gutter installations and replacements to protect your foundation, siding, and landscaping from water damage.",
  },
];

function Services() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-gold-500 font-semibold tracking-widest text-sm uppercase mb-3">
            What We Do
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-navy-800 font-bold mb-4">
            Our Roofing Services
          </h2>
          <p className="text-navy-500 text-lg max-w-xl mx-auto">
            Every service backed by our 10-year workmanship warranty.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white rounded-2xl p-8 shadow-navy border border-navy-100 hover:shadow-navy-lg transition-shadow group"
            >
              <div className="w-14 h-14 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors">
                {svc.icon}
              </div>
              <h3 className="font-display font-bold text-navy-800 text-2xl mb-3">
                {svc.title}
              </h3>
              <p className="text-navy-500 leading-relaxed mb-6">{svc.desc}</p>
              <button
                type="button"
                onClick={openBooking}
                className="inline-flex items-center gap-1 text-gold-600 font-semibold text-sm hover:gap-2 transition-all"
              >
                Get a Free Quote <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    name: "Sarah M.",
    initials: "SM",
    text: "Kyle came out same day, gave us a straight answer, and had our roof done the next morning. No games, no upsells. Highly recommend.",
  },
  {
    name: "Tom R.",
    initials: "TR",
    text: "Best contractor experience I've had. Clean, fast, and the price was exactly what they quoted. Zero surprises.",
  },
  {
    name: "Linda K.",
    initials: "LK",
    text: "We had three other roofers quote us. Top Gen was honest about what we actually needed — and half the price. Incredible.",
  },
  {
    name: "James D.",
    initials: "JD",
    text: "After the storm we were stressed. Kyle walked us through everything, helped with the insurance claim, and fixed it fast.",
  },
  {
    name: "Maria T.",
    initials: "MT",
    text: "They replaced our gutters and roof in one day. Left the yard spotless. You can tell this crew takes pride in their work.",
  },
];

const REVIEW_OCIDS = [
  "reviews.item.1",
  "reviews.item.2",
  "reviews.item.3",
  "reviews.item.4",
  "reviews.item.5",
];

function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-navy-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <p className="text-gold-500 font-semibold tracking-widest text-sm uppercase mb-3">
            Customer Stories
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-navy-800 font-bold mb-4">
            What Our Customers Are Saying
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <StarRating />
          <span className="text-navy-600 font-semibold">
            4.9 average across 142 Google reviews
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              data-ocid={REVIEW_OCIDS[i]}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="review-card bg-white rounded-2xl p-7 border border-navy-100 shadow-xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-navy-800 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {review.initials}
                </div>
                <div>
                  <p className="font-semibold text-navy-800">{review.name}</p>
                  <p className="text-xs text-navy-400 font-medium">
                    Google Review
                  </p>
                </div>
              </div>
              <StarRating />
              <p className="mt-3 text-navy-600 text-sm leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-padding bg-navy-800">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-3">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-6">
              Meet Kyle —{" "}
              <span className="text-gold-400">Owner &amp; Lead Roofer</span>
            </h2>
            <div className="space-y-5 text-white/70 text-lg leading-relaxed mb-8">
              <p>
                Top Gen Roofing was founded on a simple idea: treat every
                homeowner the way you&apos;d want your own family treated.
              </p>
              <p>
                With over 7 years in the business, Kyle brings hands-on
                expertise to every project — and he&apos;s personally on every
                job site.
              </p>
              <p>
                We don&apos;t do high-pressure sales. We give you the facts,
                show you the options, and let you decide. That&apos;s the Top
                Gen way.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {[
                "7+ Years Experience",
                "Owner On Every Job",
                "Locally Owned & Operated",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 bg-navy-700 border border-gold-500/30 text-gold-300 text-sm font-semibold rounded-full px-4 py-1.5"
                >
                  <CheckCircle className="h-3.5 w-3.5" />
                  {badge}
                </span>
              ))}
            </div>
            <Button
              onClick={openBooking}
              data-ocid="about.primary_button"
              size="lg"
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold px-8 shadow-gold"
            >
              Get Your Free Estimate
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-gold-500 font-semibold tracking-widest text-sm uppercase mb-3">
            Free Estimate
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-navy-800 font-bold mb-4">
            Get Your Free Estimate
          </h2>
          <p className="text-navy-500 text-lg">
            No obligation. No pressure. Just honest answers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-navy border border-navy-100 p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <a
              href="tel:+15183193441"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-800 group-hover:bg-gold-500 text-gold-400 group-hover:text-navy-900 flex items-center justify-center transition-colors shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-navy-400 font-medium">
                  Call or Text
                </p>
                <p className="text-navy-800 font-bold text-lg">
                  (518) 319-3441
                </p>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-navy-100 text-navy-600 flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-navy-400 font-medium">
                  Service Area
                </p>
                <p className="text-navy-700 font-medium">
                  Hudson Falls, Glens Falls, Saratoga Springs,
                  <br />
                  Albany, Troy &amp; surrounding areas
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-navy-100 text-navy-600 flex items-center justify-center shrink-0">
                <Clock3 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-navy-400 font-medium">Hours</p>
                <p className="text-navy-700 font-medium">Mon–Sat 7am–6pm</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={openBooking}
              data-ocid="contact.primary_button"
              size="lg"
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-base px-10 shadow-gold"
            >
              Book Your Free Estimate Online
            </Button>
            <p className="mt-3 text-sm text-navy-400">
              Or call us directly at (518) 319-3441
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="mb-4">
              <img
                src="/assets/uploads/image-1-1.png"
                alt="Top Gen Roofing Inc"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed">
              Albany&apos;s Trusted Roofers
            </p>
            <p className="text-sm mt-2">
              Serving Albany, Hudson Falls,
              <br />
              Saratoga Springs &amp; beyond
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+15183193441"
                className="flex items-center gap-2 hover:text-gold-400 transition-colors"
              >
                <Phone className="h-4 w-4" /> (518) 319-3441
              </a>
              <p className="flex items-start gap-2">
                <Clock3 className="h-4 w-4 mt-0.5 shrink-0" /> Mon–Sat 7am–6pm
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-navy-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {year} Top Gen Roofing Inc. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-300 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
