import { useState } from "react";
import fbvpLogo from "@/assets/fbvp-logo.png";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ContactForm from "@/components/ContactForm";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Our Mission", href: "#mission" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Standards", href: "#standards" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-3">
          <img src={fbvpLogo} alt="FBVP Partners" className="h-12 md:h-14 logo-invert object-contain" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-muted-foreground text-xs font-medium tracking-[0.15em] uppercase transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href="#register" className="btn-outline text-xs py-2 px-5">
            London Event 2026
          </a>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-muted-foreground text-sm tracking-[0.15em] uppercase hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href="#register" onClick={() => setMenuOpen(false)} className="block btn-outline text-xs py-2 px-5 text-center mt-4">
            London Event 2026
          </a>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="min-h-screen flex items-center pt-20">
    <div className="section-container py-24 md:py-32">
      <div className="max-w-3xl">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-8">
          Connecting Capital
          <br />
          to Sustainable Supply.
        </h1>
        <p className="text-muted-foreground text-base md:text-lg leading-[1.8] max-w-2xl mb-12">
          The global economy relies on physical commodities, but the distance between extraction and consumption has never been wider. We help to close this divide. FBVP helps those on the ground navigate institutional capital and intermediaries, align interests and help to ensure that maximising commercial value also ensures protection for the communities and ecosystems that support these global markets.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="btn-primary text-center">Speak to Us</a>
          <a href="#register" className="btn-outline text-center">Register for London (Nov 2026)</a>
        </div>
      </div>
    </div>
  </section>
);

const Mission = () => (
  <section id="mission" className="border-t border-border">
    <div className="section-container py-24 md:py-32 text-center">
      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-8">Our Purpose</p>
      <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.15] max-w-4xl mx-auto mb-8 italic">
        "We exist for the benefit of our vulnerable planet."
      </h2>
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
        Profitable supply chains and ethical extraction are not mutually exclusive. We are dedicated to structuring commodity transactions that maximize commercial value while fiercely protecting local communities and ecosystems.
      </p>
    </div>
  </section>
);

const Ecosystem = () => (
  <section id="ecosystem" className="border-t border-border">
    <div className="section-container py-24 md:py-32">
      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Our Bedrock</p>
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
        Aligned Interests.
      </h2>
      <p className="text-muted-foreground text-base md:text-lg leading-[1.8] max-w-2xl mb-16">
        Our relationships are at the core of our business. We do not operate in silos. We integrate operational and commercial processes that ensure the interests of our clients and our elite network of partners are always aligned.
      </p>

      <div className="grid md:grid-cols-2 gap-px bg-border">
        <div className="bg-background p-8 md:p-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">01</p>
          <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6">Our Clients</h3>
          <p className="text-muted-foreground leading-[1.8]">
            Working with our partners, we act as consultants, advisors, and administrators for our clients' entrepreneurial activities, engineering bespoke structures and capital solutions for their buy and sell-side needs.
          </p>
        </div>
        <div className="bg-background p-8 md:p-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">02</p>
          <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6">Our Partners</h3>
          <p className="text-muted-foreground leading-[1.8]">
            We partner closely with regulated intermediaries, professional advisors, and financial service providers to assemble the right team for the transaction.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Standards = () => {
  const frameworks = [
    {
      title: "UN Sustainable Development Goals (SDGs)",
      description: "Guiding our commitment to community protection and responsible consumption.",
    },
    {
      title: "EU Deforestation Regulation (EUDR)",
      description: "Ensuring transparent, zero-deforestation agricultural supply chains.",
    },
    {
      title: "OECD Due Diligence",
      description: "Enforcing unbroken, ethical chains of custody in hard commodities and minerals.",
    },
  ];

  return (
    <section id="standards" className="border-t border-border">
      <div className="section-container py-24 md:py-32">
        <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Governance</p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
          Uncompromising Standards.
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-16">
          As a forward-looking advisory firm, we hold ourselves and our transaction partners to the highest ethical standards. We are actively structuring our operations and supply-chain oversight to align with the world's most rigorous sustainability frameworks:
        </p>

        <div className="space-y-0 border-t border-border">
          {frameworks.map((fw, i) => (
            <div key={i} className="border-b border-border py-8 md:py-10 flex flex-col md:flex-row md:items-start gap-4 md:gap-16">
              <h3 className="font-serif text-xl md:text-2xl font-medium md:w-1/2 shrink-0">{fw.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{fw.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { error } = await supabase
        .from("event_registrations")
        .insert({ email: email.trim() });
      if (error) throw error;
      toast({ title: "Registered!", description: "We'll be in touch with event details." });
      setEmail("");
    } catch {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-border">
      {/* Registration */}
      <div id="register" className="section-container py-24 md:py-32 text-center">
        <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Upcoming Event</p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
          Join us in London — November 2026.
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Register your interest to hear more about our upcoming physical commodities networking and strategy event.
        </p>
        <form
          onSubmit={handleRegister}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 bg-secondary border border-border px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
            required
          />
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Registering..." : "Register"}
          </button>
        </form>
      </div>

      {/* Partners & Address */}
      <div className="border-t border-border">
        <div className="section-container py-10 text-center">
          <p className="text-muted-foreground text-xs tracking-[0.15em] uppercase">Process. Integrity. Delivery.</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-border">
        <div className="section-container py-8">
          <p className="text-muted-foreground/60 text-[11px] leading-relaxed max-w-4xl">
            <span className="font-medium">Regulatory Disclaimer:</span> FBVP Partners provides commercial advisory and process administration services relating strictly to physical commodities intended for commercial purposes and physical delivery. FBVP Partners does not provide regulated financial advice, nor does it conduct regulated activities under the Financial Conduct Authority (FCA) or equivalent global regulators. All capital markets orchestration is conducted alongside properly regulated intermediaries.
          </p>
          <p className="text-muted-foreground/50 text-[11px] mt-6">Unit 1, 22 Hatton Wall, London, EC1N 8JH</p>
          <p className="text-muted-foreground/40 text-[11px] mt-2">© 2026 FBVP Partners. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const Index = () => (
  <div className="bg-background text-foreground min-h-screen">
    <Header />
    <Hero />
    <Mission />
    <Ecosystem />
    <Standards />
    <ContactForm />
    <Footer />
  </div>
);

export default Index;
